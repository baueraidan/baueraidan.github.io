import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Coin } from '../game';
import { clamp, lerp, smooth } from './kit';

const MANY = 72;
const RINGS = 14;
const R = 0.62;
/** Seconds for one to be taken in. */
const TAKEN = 0.42;

type Taken = { x: number; up: number; s: number; age: number };

/** A gold coin: a raised rim, and a maple leaf on each face. */
function shape() {
  const rim = new THREE.LatheGeometry([[0.47, -0.05], [0.49, -0.085], [0.59, -0.085], [R, -0.055], [R, 0.055], [0.59, 0.085], [0.49, 0.085], [0.47, 0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 30).rotateX(Math.PI / 2);
  const face = new THREE.CylinderGeometry(0.48, 0.48, 0.09, 30).rotateX(Math.PI / 2);
  // Tips and notches of the right half, from the top round to the stalk
  const half = [[0, 0.38], [0.07, 0.2], [0.17, 0.25], [0.16, 0.12], [0.36, 0.13], [0.25, 0], [0.29, -0.09], [0.1, -0.12], [0.03, -0.14], [0.03, -0.33]] as const;
  const leaf = new THREE.Shape([...half, ...[...half].reverse().slice(0, -1).map(([x, y]) => [-x, y] as const)].map(([x, y]) => new THREE.Vector2(x, y)));
  const raised = new THREE.ExtrudeGeometry(leaf, { depth: 0.15, bevelEnabled: false }).translate(0, 0, -0.075);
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
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private spin = new THREE.Quaternion();
  private p = new THREE.Vector3();
  private size = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);

  constructor() {
    this.gold = new THREE.InstancedMesh(shape(), new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.35, roughness: 0.3, emissive: '#b86a00', emissiveIntensity: 0.45, envMapIntensity: 1.1 }), MANY);
    const flat = (fragment: string, more: THREE.ShaderMaterialParameters, count: number) => new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, ...more,
      vertexShader: 'varying vec2 q; varying float k; void main(){ q=position.xy; k=instanceColor.r; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
      fragmentShader: `varying vec2 q; varying float k; void main(){ float r=length(q); ${fragment}\n#include <colorspace_fragment>\n}`,
    }), count);
    this.dark = flat('gl_FragColor=vec4(.01,.013,.05,smoothstep(1.,.15,r)*.55*k);', { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, MANY);
    this.rings = flat('float a=smoothstep(.62,.86,r)*smoothstep(1.,.88,r)+smoothstep(.9,0.,r)*.35; gl_FragColor=vec4(mix(vec3(1.,.62,.12),vec3(1.,.93,.62),a)*a*k,1.);', { blending: THREE.AdditiveBlending }, RINGS);
    const white = new THREE.Color('#fff');
    for (const o of [this.dark, this.rings]) for (let i = 0; i < o.count; i++) o.setColorAt(i, white);
    for (const o of [this.dark, this.gold, this.rings]) {
      o.frustumCulled = false;
      this.root.add(o);
    }
  }

  take({ s, x, y }: Coin) {
    this.taken.unshift({ s, x, up: y, age: 0 });
    this.taken.length = Math.min(this.taken.length, RINGS);
  }

  clear() {
    this.taken = [];
  }

  /** `place` puts a point on the road, `clear` says how high something there is, and `car` is where the car is. */
  step(dt: number, time: number, s: number, coins: readonly Coin[], place: (s: number, d: number, y: number, out: THREE.Vector3) => THREE.Vector3, heading: (s: number) => number, over: (c: Coin) => number, car: THREE.Vector3, eye: THREE.Quaternion) {
    const { m, q, spin, p, size, up, gold, dark, rings } = this;
    const shade = new THREE.Color();
    const flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
    let [n, k] = [0, 0];
    for (const c of coins) {
      if (n >= MANY - RINGS) break;
      if (c.s < s - 14 || c.s > s + 230) continue;
      // Growing out of the distance, one after another in a wave
      const near = smooth(s + 230 - c.s, 0, 60);
      const wave = time * 3.6 - c.s * 0.11;
      const high = c.y + 0.98 + Math.sin(wave * 0.8) * 0.07 + over(c);
      q.setFromAxisAngle(up, -heading(c.s)).multiply(spin.setFromAxisAngle(up, wave));
      gold.setMatrixAt(n, m.compose(place(c.s, c.x, high, p), q, size.setScalar(near + 0.001)));
      n++;
      if (c.y > 0.3) continue;
      // Thinner as it turns its edge
      q.setFromAxisAngle(up, -heading(c.s)).multiply(spin).multiply(flat);
      dark.setMatrixAt(k, m.compose(place(c.s, c.x, 0.05, p), q, size.set(0.68 * near, 0.26 * near, 1)));
      dark.setColorAt(k++, shade.setScalar(near));
    }
    let r = 0;
    for (const t of this.taken) {
      t.age += dt;
      const f = t.age / TAKEN;
      if (f >= 1) continue;
      // Up over the roof with the car, whirling, then gone into it
      const lift = Math.sin(clamp(f * 1.15, 0, 1) * Math.PI * 0.62) * 1.7;
      p.copy(car);
      p.y += 0.75 + lift;
      const big = f < 0.3 ? lerp(0.9, 1.05, smooth(f, 0, 0.3)) : lerp(1.05, 0, smooth(f, 0.45, 1));
      gold.setMatrixAt(n++, m.compose(p, q.setFromAxisAngle(up, t.age * 26), size.setScalar(big)));
      p.y -= lift * 0.55;
      rings.setMatrixAt(r, m.compose(p, eye, size.setScalar(0.4 + 1.25 * (1 - (1 - f) ** 3))));
      rings.setColorAt(r++, shade.setScalar((1 - f) ** 2 * 0.6));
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
