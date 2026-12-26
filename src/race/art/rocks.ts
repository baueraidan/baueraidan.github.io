import * as THREE from 'three';
import { baseSpeed, tumble, TUNING, type Rock } from '../game';
import { clamp, lerp, noise, seeded, smooth, surface } from './kit';

const MANY = 10;
/** Bits that come down with each. */
const BITS = 9;
/** Which way they turn: on along the road, and off across it. */
const over = new THREE.Vector3(-0.85, 0, -0.5).normalize(), up = new THREE.Vector3(0, 1, 0);

/** A ball with its sides knocked off, moss on some of its top. */
function boulder(random: () => number, detail: number) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position!, v = new THREE.Vector3();
  const cuts = Array.from({ length: 15 }, () => ({ n: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(), d: 0.72 + random() * 0.18 }));
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    for (const c of cuts) v.addScaledVector(c.n, -Math.max(v.dot(c.n) - c.d, 0));
    p.setXYZ(i, v.x * 1.06, v.y, v.z);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal!;
  const color = new Float32Array(p.count * 3), c = new THREE.Color();
  const [dark, pale, moss] = ['#8f8074', '#cbb9a1', '#8a9a4c'].map((c) => new THREE.Color(c)) as [THREE.Color, THREE.Color, THREE.Color];
  for (let i = 0; i < p.count; i++) {
    // A face at a time
    const f = i - (i % 3);
    c.copy(dark).lerp(pale, clamp(n.getY(f) * 0.5 + 0.5, 0, 1)).multiplyScalar(0.92 + 0.16 * noise(p.getX(f) * 4, p.getY(f) * 4));
    if (n.getY(f) > 0.5 && noise(p.getX(f) * 3 + 5, p.getZ(f) * 3) > 0.5) c.lerp(moss, 0.7);
    c.toArray(color, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  g.deleteAttribute('uv');
  return g;
}

/** Boulders coming down off the hill, the bits that come with them, and the dark on the road that says where. */
export class Rocks {
  readonly root = new THREE.Group();
  /** Lit a little from within after dark, or nobody would see them in time. */
  private stone = surface({ brush: 0.2, many: true }) as THREE.MeshToonMaterial;
  private big: THREE.InstancedMesh;
  private bits: THREE.InstancedMesh;
  private dark: THREE.InstancedMesh;
  /** How long each had been down when last drawn. */
  private since = new Map<Rock, number>();
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private roll = new THREE.Quaternion();
  private own = new THREE.Quaternion();
  private e = new THREE.Euler();
  private faint = 1; // the dark under them, where there's a light instead
  private p = new THREE.Vector3();
  private size = new THREE.Vector3();

  constructor() {
    const random = seeded(23);
    const { stone } = this;
    this.big = new THREE.InstancedMesh(boulder(random, 3), stone, MANY);
    this.bits = new THREE.InstancedMesh(boulder(random, 1), stone, MANY * BITS);
    this.dark = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'varying vec2 q; varying vec2 k; void main(){ q=position.xz; k=instanceColor.rg; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
      // Softer the higher up it is
      fragmentShader: 'varying vec2 q; varying vec2 k; void main(){ float r=length(q); gl_FragColor=vec4(.008,.011,.05,smoothstep(1.,mix(.72,.1,k.g),r)*k.r);\n#include <colorspace_fragment>\n}',
    }), MANY);
    this.dark.setColorAt(0, new THREE.Color());
    for (const o of [this.dark, this.big, this.bits]) {
      o.frustumCulled = false;
      o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.root.add(o);
    }
  }

  set night(by: number) {
    this.stone.emissive.setRGB(0.1, 0.056, 0.03).multiplyScalar(by);
    this.faint = 1 - 0.75 * by;
  }

  clear() {
    this.since.clear();
  }

  /** `more` is how long it's been since the car stopped, for them to fall on by. `place` puts a point on the road, and
   * `dust` hears of each as it breaks loose, and as it lands. */
  step(rocks: readonly Rock[], s: number, more: number, place: (s: number, d: number, y: number, out: THREE.Vector3) => THREE.Vector3, heading: (s: number) => number, dust: (s: number, x: number, size: number, landed: boolean) => void) {
    const { m, q, roll, own, e, p, size, big, bits, dark, since } = this;
    const c = new THREE.Color();
    const { fall, high } = TUNING.rocks;
    let [n, k] = [0, 0];
    for (const r of rocks) {
      if (r.flat) continue;
      if (n >= MANY) break;
      const away = (r.s - s) / baseSpeed(r.s) - more;
      const at = tumble(r, away);
      if (!at || at.s < s - 20 || at.s > s + 300) continue;
      const before = since.get(r);
      if (before === undefined) dust(at.s, at.x, r.size, false);
      if ((before ?? 0) < 0 && at.since >= 0) dust(at.s, at.x, r.size, true);
      since.set(r, at.since);
      q.setFromAxisAngle(up, -heading(at.s));
      // It grows out of the trees it comes from
      const near = smooth(at.since + fall, 0, 0.3);
      const seed = (r.s * 7.13) % 6.28;
      own.setFromEuler(e.set(seed, seed * 2.3, seed * 1.7));
      big.setMatrixAt(n, m.compose(place(at.s, at.x, at.y + r.size * 0.84, p), roll.setFromAxisAngle(over, at.turn).premultiply(q).multiply(own), size.setScalar(r.size * near + 0.001)));

      // Where it'll come down, then under it: closing in and darkening as it falls
      const up1 = clamp(at.y / high, 0, 1);
      const wide = r.size * lerp(1.12, 1.75, up1);
      dark.setMatrixAt(n, m.compose(place(at.s, at.since < 0 ? r.land : at.x, 0.06, p), q, size.set(wide, 1, wide * 1.1)));
      dark.setColorAt(n++, c.setRGB(lerp(0.88, 0.42, up1) * near * this.faint, up1, 0));

      for (let i = 0; i < BITS; i++) {
        const f = (j: number) => { const v = Math.sin(seed * 91.7 + i * 12.99 + j * 78.23) * 43758.5; return v - Math.floor(v); };
        const aside = (f(0) - 0.5) * 6;
        const bit = tumble({ s: r.s + (f(4) - 0.5) * 7, land: r.land + aside, x: r.land + aside + 1.5 * f(1) }, away + 0.04 + f(2) * 0.32);
        if (!bit) continue;
        const small = 0.13 + 0.3 * f(3) ** 2;
        bits.setMatrixAt(k++, m.compose(place(bit.s, bit.x, bit.y + small * 0.7, p), roll.setFromAxisAngle(over, bit.turn * 1.6).multiply(own), size.setScalar(small * smooth(bit.since + fall, 0, 0.3) + 0.001)));
      }
    }
    for (const r of since.keys()) if (!rocks.includes(r)) since.delete(r);
    [big.count, dark.count, bits.count] = [n, n, k];
    for (const o of [big, dark, bits]) {
      o.visible = !!o.count;
      o.instanceMatrix.needsUpdate = true;
    }
    dark.instanceColor!.needsUpdate = true;
  }

  /** One of each out of sight, so they're ready before there are any. */
  warm() {
    this.m.makeTranslation(0, -500, 0);
    for (const o of [this.big, this.bits, this.dark]) {
      if (o.count) continue;
      o.count = 1;
      o.visible = true;
      o.setMatrixAt(0, this.m);
    }
  }
}
