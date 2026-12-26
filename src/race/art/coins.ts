import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Coin } from '../game';
import { lerp, smooth } from './kit';

const MANY = 72;
const RINGS = 14;
const R = 0.62;
/** Seconds for one to be taken in. */
const TAKEN = 0.34;
/** How much bigger one is for being worth more. */
const SIZE = [1, 1.12, 1.26];
/** Seconds for one to turn into a better kind, or back to a worse, and how far through that its colour goes. */
const [BETTER, WORSE, SWAP] = [0.36, 0.24, 0.3];
/** How fast the change runs up the road ahead of the car. */
const SPREAD = 420;

type Taken = { x: number; up: number; s: number; age: number; kind: number };
/** 0 for gold, 1 for orange, 2 for blue: one less than it's worth. */
type Kind = { now: number; was: number; since: number };
export type Boost = { worth: number; /** seconds of it */ left: number };

// Gold, orange or blue, from its dark parts to its light
const TINT = `vec3 kindTint(float k,float t){
  vec3 g=mix(vec3(.72,.24,.005),vec3(1.,.66,.1),t), o=mix(vec3(.74,.1,.012),vec3(1.,.31,.07),t), b=mix(vec3(.04,.29,.66),vec3(.24,.66,.95),t);
  return k<.5?mix(g,o,k*2.):mix(o,b,k*2.-1.);
}`;

/** A gold coin: a raised rim, and a star on each face. */
function shape() {
  const rim = new THREE.LatheGeometry([[0.47, -0.05], [0.49, -0.085], [0.59, -0.085], [R, -0.055], [R, 0.055], [0.59, 0.085], [0.49, 0.085], [0.47, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 30).rotateX(Math.PI / 2);
  const face = new THREE.CylinderGeometry(0.48, 0.48, 0.09, 30).rotateX(Math.PI / 2);
  // Five points and the notches between, plump and a little rounded so it reads small and at speed
  const corners = Array.from({ length: 10 }, (_, i) => new THREE.Vector2(0, i % 2 ? 0.2 : 0.4).rotateAround(new THREE.Vector2(), (i / 10) * Math.PI * 2));
  const star = new THREE.Shape();
  corners.forEach((c, i) => {
    const near = (o: THREE.Vector2) => c.clone().lerp(o, i % 2 ? 0 : 0.16);
    const [a, b] = [near(corners[(i + 9) % 10]!), near(corners[(i + 1) % 10]!)];
    if (i) star.lineTo(a.x, a.y);
    else star.moveTo(a.x, a.y);
    if (!(i % 2)) star.quadraticCurveTo(c.x, c.y, b.x, b.y);
  });
  star.closePath();
  const raised = new THREE.ExtrudeGeometry(star, { depth: 0.15, bevelEnabled: false, curveSegments: 3 }).translate(0, 0, -0.075);
  const parts = [rim, face, raised].map((g) => (g.index ? g.toNonIndexed() : g));
  const tones = [new THREE.Color('#ffc02e'), new THREE.Color('#e08a12'), new THREE.Color('#ffd65c')];
  parts.forEach((g, i) => {
    g.deleteAttribute('uv');
    g.setAttribute('color', new THREE.Float32BufferAttribute(Array.from({ length: g.attributes.position!.count }, () => tones[i]!.toArray()).flat(), 3));
  });
  return mergeGeometries(parts)!;
}

/** The coins on the road ahead, those just taken, and the rings of light they leave. */
export class Coins {
  readonly root = new THREE.Group();
  private gold: THREE.InstancedMesh;
  private dark: THREE.InstancedMesh;
  private rings: THREE.InstancedMesh;
  private taken: Taken[] = [];
  private kinds = new WeakMap<Coin, Kind>();
  /** What they're all turning into, and where the car was when that began. */
  private turning = { to: 0, s: 0, time: -Infinity };
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private spin = new THREE.Quaternion();
  private p = new THREE.Vector3();
  private size = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);

  constructor() {
    const metal = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.3, emissive: '#b86a00', emissiveIntensity: 0.45, envMapIntensity: 1.1 });
    // Each one's own colour isn't a colour but its kind, and how pale it's flashing. Gold is left just as it's modelled.
    metal.onBeforeCompile = (made) => {
      made.vertexShader = made.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vKind;').replace('#include <color_vertex>', 'vColor.rgb=color.rgb; vKind=vec3(instanceColor.rg,smoothstep(.25,.67,color.g));');
      made.fragmentShader = made.fragmentShader
        .replace('#include <common>', `#include <common>\nvarying vec3 vKind;\n${TINT}`)
        .replace('#include <color_fragment>', 'float kinder=min(vKind.x*2.,1.); vec3 tint=mix(vColor.rgb,kindTint(vKind.x,vKind.z),kinder); diffuseColor.rgb=mix(tint,vec3(1.),vKind.y*.55);')
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=mix(totalEmissiveRadiance,tint*.3,kinder)+vKind.y*.28;');
    };
    this.gold = new THREE.InstancedMesh(shape(), metal, MANY);
    const flat = (fragment: string, more: THREE.ShaderMaterialParameters, count: number) => new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, ...more,
      vertexShader: 'varying vec2 q; varying vec3 k; void main(){ q=position.xy; k=instanceColor; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; varying vec3 k; ${TINT} void main(){ float r=length(q); ${fragment}\n#include <colorspace_fragment>\n}`,
    }), count);
    this.dark = flat('gl_FragColor=vec4(.01,.013,.05,smoothstep(1.,.15,r)*.55*k.r);', { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, MANY);
    this.rings = flat(`float a=mix(smoothstep(.62,.86,r)*smoothstep(1.,.88,r)+smoothstep(.9,0.,r)*.35,pow(max(1.-r,0.),1.6)*1.5,k.b);
      vec3 c=k.g<.01?mix(vec3(1.,.62,.12),vec3(1.,.93,.62),a):mix(kindTint(k.g,.8),mix(kindTint(k.g,1.),vec3(1.),.4),a); gl_FragColor=vec4(c*a*k.r,1.);`, { blending: THREE.AdditiveBlending }, MANY);
    const none = new THREE.Color(0, 0, 0);
    for (const o of [this.dark, this.gold, this.rings]) {
      for (let i = 0; i < o.count; i++) o.setColorAt(i, none);
      o.instanceColor!.setUsage(THREE.DynamicDrawUsage);
      o.frustumCulled = false;
      o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.root.add(o);
    }
  }

  take({ s, x, y }: Coin, worth: number) {
    this.taken.unshift({ s, x, up: y, age: 0, kind: worth - 1 });
    this.taken.length = Math.min(this.taken.length, RINGS);
  }

  clear() {
    this.taken = [];
    this.turning = { to: 0, s: 0, time: -Infinity };
  }

  /** What one is just now. They change one after another from the car on. */
  private kind(c: Coin, time: number) {
    const { to, s, time: began } = this.turning, due = time >= began + Math.max(c.s - s, 0) / SPREAD;
    let k = this.kinds.get(c);
    // One that's only now come into sight is already as it should be
    if (!k) this.kinds.set(c, (k = { now: to, was: to, since: -Infinity }));
    const next = due ? to : k.now;
    if (next !== k.now) [k.was, k.now, k.since] = [k.now, next, time];
    return k;
  }

  /** `place` puts a point on the road, `room` how big there's room for one to be, 0 to 1, `car` is where the car is, and `calm` for no flashing. */
  step(dt: number, time: number, s: number, coins: readonly Coin[], place: (s: number, d: number, y: number, out: THREE.Vector3) => THREE.Vector3, heading: (s: number) => number, room: (c: Coin) => number, car: THREE.Vector3, eye: THREE.Quaternion, boost: Boost, calm: boolean) {
    const { m, q, spin, p, size, up, gold, dark, rings } = this;
    const shade = new THREE.Color();
    const flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
    // Back to gold a moment early: one's never worth less than it looks
    const to = boost.left > WORSE * SWAP ? boost.worth - 1 : 0;
    if (to !== this.turning.to) this.turning = { to, s, time };
    let [n, k, r] = [0, 0, 0];
    for (const c of coins) {
      if (n >= MANY - RINGS) break;
      if (c.s < s - 14 || c.s > s + 230) continue;
      // Even one that's hidden just now has to keep up
      const kind = this.kind(c, time), better = kind.now > kind.was;
      // Growing out of the distance, one after another in a wave
      const near = smooth(s + 230 - c.s, 0, 60) * room(c);
      if (near < 0.01) continue;
      const f = Math.min((time - kind.since) / (better ? BETTER : WORSE), 1);
      // Better: a whole turn more, a flash and a swell. Worse: half a turn, and it only shrinks.
      const swell = lerp(SIZE[kind.was]!, SIZE[kind.now]!, smooth(f, 0, 0.6)) * (1 + (better ? 0.38 : -0.12) * Math.sin(Math.PI * f));
      const flash = better && !calm ? Math.max(1 - Math.abs(f - SWAP) / SWAP, 0) : 0, shows = f < SWAP ? kind.was : kind.now;
      const wave = time * 3.6 - c.s * 0.11 + (1 - (1 - f) ** 3) * Math.PI * (better ? 2 : 1);
      const high = c.y + 0.98 + Math.sin(wave * 0.8) * 0.07;
      q.setFromAxisAngle(up, -heading(c.s)).multiply(spin.setFromAxisAngle(up, wave));
      gold.setMatrixAt(n, m.compose(place(c.s, c.x, high, p), q, size.setScalar(near * swell + 0.001)));
      gold.setColorAt(n++, shade.setRGB(shows / 2, flash, 0));
      if (shows || flash) {
        // A soft glow round it, small enough to clear the road
        rings.setMatrixAt(r, m.compose(p, eye, size.setScalar(near * 0.97)));
        rings.setColorAt(r++, shade.setRGB((0.3 + 0.15 * shows + flash * 0.4) * near, shows / 2, 1));
      }
      if (c.y > 0.3) continue;
      // Thinner as it turns its edge
      q.setFromAxisAngle(up, -heading(c.s)).multiply(spin).multiply(flat);
      dark.setMatrixAt(k, m.compose(place(c.s, c.x, 0.05, p), q, size.set(0.68 * near, 0.26 * near, 1)));
      dark.setColorAt(k++, shade.setScalar(near));
    }
    for (const t of this.taken) {
      t.age += dt;
      const f = t.age / TAKEN;
      if (f >= 1) continue;
      // A quick hop, just clear of the roof, and gone before it hides any road
      const hop = Math.sin(Math.min(f * 1.2, 1) * Math.PI) * 0.75;
      p.copy(car);
      p.y += 0.2 + hop;
      gold.setColorAt(n, shade.setRGB(t.kind / 2, 0, 0));
      gold.setMatrixAt(n++, m.compose(p, q.setFromAxisAngle(up, t.age * 25), size.setScalar(SIZE[t.kind]! * lerp(0.8, 0, smooth(f, 0.35, 0.95)))));
      p.y = car.y + 0.1;
      rings.setMatrixAt(r, m.compose(p, eye, size.setScalar(0.5 + 1.05 * (1 - (1 - f) ** 3))));
      rings.setColorAt(r++, shade.setRGB((1 - f) ** 2 * 0.45, t.kind / 2, 0));
    }
    this.taken = this.taken.filter((t) => t.age < TAKEN);
    [gold.count, dark.count, rings.count] = [n, k, r];
    for (const o of [gold, dark, rings]) {
      o.instanceMatrix.needsUpdate = true;
      if (o.instanceColor) o.instanceColor.needsUpdate = true;
    }
  }

  /** One of each out of sight, so they're ready before there are any. */
  warm() {
    this.m.makeTranslation(0, -500, 0);
    for (const o of [this.gold, this.dark, this.rings]) {
      if (!o.count) o.count = 1, o.setMatrixAt(0, this.m);
    }
  }
}
