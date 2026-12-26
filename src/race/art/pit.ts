import * as THREE from 'three';
import type { Block } from '../game';
import { clamp, Kit, lerp, noise, seeded, smooth } from './kit';

/** What it needs to know of the land it's in. */
type Ground = {
  place(s: number, d: number, y?: number, out?: THREE.Vector3): THREE.Vector3;
  height(s: number, d: number, x: number, z: number): number;
  road: { edges(s: number): readonly [number, number]; y(s: number): number };
};
/** How deep it goes. */
export const DEEP = 3.9;
const AROUND = 132;
/** Noise with corners to it, as things break. */
const jag = (x: number, y: number) => Math.abs(noise(x, y) * 2 - 1);

/** Where the road has fallen in. By the drop, the bank's gone with it. */
export class Pit {
  readonly s: number;
  readonly long: number;
  readonly mid: number;
  readonly wide: number;
  private left: number;
  private right: number;
  /** How far the bank below has slid, 0 to 1. */
  readonly slid: number;

  constructor(readonly block: Block, [lo, hi]: readonly [number, number], town: number) {
    this.s = block.s;
    this.long = block.length / 2;
    [this.left, this.right] = [lo, hi];
    const [wall, drop] = [block.from < lo + 0.3, block.to > hi - 0.3];
    this.slid = drop ? 1 - town : 0;
    const a = wall ? lo - 1.6 : block.from + 0.4;
    const z = drop ? hi + lerp(1.2, 3.4, this.slid) : block.to - 0.4;
    [this.mid, this.wide] = [(a + z) / 2, (z - a) / 2];
  }

  /** How far out its edge is that way, against a plain rounded shape. */
  private ragged(x: number, y: number) {
    const n = Math.hypot(x, y) || 1;
    [x, y] = [x / n, y / n];
    const k = this.s * 0.37;
    return 1.02 + 0.26 * (noise(x * 1.7 + k, y * 1.7 + 20) - 0.5) - 0.2 * (jag(x * 4.2 + k, y * 4.2 + 50) - 0.35) + 0.09 * (jag(x * 11 + k, y * 11) - 0.5);
  }

  /** Metres outside it, near enough; less than nothing inside. */
  edge(s: number, d: number) {
    const [x, y] = [(d - this.mid) / this.wide, (s - this.s) / this.long];
    if (Math.abs(x) > 3 || Math.abs(y) > 3) return 9;
    const r = (Math.abs(x) ** 3 + Math.abs(y) ** 3) ** (1 / 3);
    const n = Math.hypot(x, y) || 1;
    return (r / this.ragged(x, y) - 1) * Math.hypot((x / n) * this.wide, (y / n) * this.long);
  }

  /** A point a share of the way from its middle to its edge. */
  spot(turn: number, k: number) {
    const [x, y] = [Math.cos(turn), Math.sin(turn)];
    const r = (k * this.ragged(x, y)) / (Math.abs(x) ** 3 + Math.abs(y) ** 3) ** (1 / 3);
    // Straight down under the wall
    return { s: this.s + y * r * this.long, d: Math.max(this.mid + x * r * this.wide, this.left - 1.13) };
  }

  /** How far the land beside the road has dropped with it. */
  slump(s: number, out: number) {
    if (!this.slid || out < -1.5 || out > 26) return 0;
    const along = Math.abs(s - this.s - noise(out * 0.2, this.s) * 2 + 1) / (this.long + 1.5 + out * 0.12);
    return this.slid * (1 - smooth(along, 0.45, 1.15)) * smooth(out, -1.2, 1.6) * lerp(3.1, 0, smooth(out, 9, 25));
  }

  /** Its sides, its floor, and what fell in. `earth` and `rock` are what the land's made of here. */
  build(ground: Ground, paint: { earth: THREE.Material; stone: THREE.Material }, earth: THREE.Color, rock: THREE.Color, snow: number) {
    const { road } = ground;
    const random = seeded(Math.floor(this.s * 13));
    const base = road.y(this.s);
    const v = new THREE.Vector3(), c = new THREE.Color();
    const floor = (s: number, d: number) => road.y(s) - DEEP + (noise(s * 0.7, d * 0.7 + this.s) - 0.5) * 1.3 - 0.5 * this.slid * smooth(d, this.mid, this.right + 3);
    const top = (s: number, d: number) => {
      if (d < this.right + 1.25) return road.y(s) - 0.05;
      ground.place(s, d, 0, v);
      const y = ground.height(s, d, v.x, -v.z) - 0.04;
      // Where nothing's slid there's no going up the bank, which may be a cutting's
      return this.slid ? y : Math.min(y, ground.road.y(s) + 0.1);
    };
    // The road, what it was laid on, then earth
    // Each kind starts afresh, so that where they meet is an edge
    const rings = [[1.05, 0, 0], [1, 0.004, 0], [1, 0.004, 1], [0.985, 0.08, 1], [0.985, 0.08, 2], [0.95, 0.15, 2], [0.965, 0.16, 3], [0.94, 0.3, 3], [0.9, 0.44, 3], [0.8, 0.66, 3], [0.64, 0.84, 3], [0.42, 0.95, 3], [0.2, 1, 3]] as const;
    const [road0, road1, bed] = ['#8f8f9b', '#4c4d5a', '#a3927d'].map((k) => new THREE.Color(k)) as [THREE.Color, THREE.Color, THREE.Color];
    const position: number[] = [], color: number[] = [], index: number[] = [];
    const layer = (k: number, kind: number, s: number, d: number, y: number, i: number) => {
      const onRoad = d < this.right + 1.2;
      const bands = noise(y * 2.6 + noise(i * 0.16, this.s) * 1.6, this.s);
      c.copy(earth).lerp(rock, 0.2 + bands * 0.6).multiplyScalar(0.72 + bands * 0.4);
      if (onRoad && kind < 3) c.copy(kind === 0 ? road0 : kind === 1 ? road1 : bed).lerp(earth, kind === 0 ? 0.3 : kind === 2 ? 0.25 : 0.05);
      if (snow && k > 8) c.lerp(new THREE.Color('#e4edf8'), snow * 0.55 * noise(s * 0.8, d * 0.8));
      // Less light gets to the bottom
      return c.multiplyScalar((0.9 + noise(i * 0.9, k * 3.1) * 0.22) * lerp(1.08, 0.26, smooth(road.y(s) - y, 0.5, DEEP + 0.2)));
    };
    rings.forEach(([k, f, kind], r) => {
      for (let i = 0; i < AROUND; i++) {
        const turn = (i / AROUND) * Math.PI * 2;
        const { s, d } = this.spot(turn, k + (r > 6 ? (noise(i * 0.19, r * 1.7 + this.s) - 0.5) * 0.1 + (jag(i * 0.6, r + this.s) - 0.5) * 0.03 : r > 2 ? -0.02 * noise(i * 0.8, this.s) : 0));
        const edge = this.spot(turn, 1);
        const y = lerp(top(edge.s, edge.d), floor(s, d), f * (r > 2 && r < 7 ? 0.8 + 0.45 * noise(i * 0.45, this.s) : 1));
        ground.place(s, d, y - road.y(s), v).toArray(position, position.length);
        layer(r, kind, s, d, y, i).toArray(color, color.length);
      }
    });
    for (let r = 0; r < rings.length - 1; r++) if (rings[r]![2] === rings[r + 1]![2] || r === 5) for (let i = 0; i < AROUND; i++) {
      const [a, b] = [r * AROUND + i, r * AROUND + ((i + 1) % AROUND)];
      index.push(a, b, a + AROUND, b, b + AROUND, a + AROUND);
    }
    const last = (rings.length - 1) * AROUND;
    ground.place(this.s, this.mid, floor(this.s, this.mid) - base, v).toArray(position, position.length);
    layer(12, 3, this.s, this.mid, base - DEEP, 0).toArray(color, color.length);
    for (let i = 0; i < AROUND; i++) index.push(last + i, last + ((i + 1) % AROUND), last + AROUND);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    if (g.attributes.normal!.getY(last + AROUND) < 0) {
      index.reverse();
      g.setIndex(index);
      g.computeVertexNormals();
    }

    // Slabs of road that came down with it, and stones
    const kit = new Kit();
    const lay = (shape: THREE.BufferGeometry, paint: Parameters<Kit['add']>[1], s: number, d: number, up: number, lean: THREE.Euler) => kit.add(shape, paint, new THREE.Matrix4().makeRotationFromEuler(lean).setPosition(ground.place(s, d, up)));
    const slabs = Math.round(9 + this.wide * 1.6);
    for (let i = 0; i < slabs; i++) {
      const turn = random() * 7, k = i % 2 === 0 ? 0.9 + random() * 0.07 : 0.4 + random() * 0.45;
      const { s, d } = this.spot(turn, k);
      if (d < this.left - 0.2 || d > this.right + 0.6) continue;
      const size = 0.4 + random() ** 1.5 * 0.85;
      const dark = random() < 0.3;
      const shape = new THREE.CylinderGeometry(size, size * 0.94, 0.2, 5 + Math.floor(random() * 3));
      const p = shape.attributes.position!;
      for (let j = 0; j < p.count; j++) {
        const f = 0.72 + 0.5 * noise(Math.atan2(p.getZ(j), p.getX(j)) * 1.7 + i * 9, i);
        p.setX(j, p.getX(j) * f * 1.25);
        p.setZ(j, p.getZ(j) * f);
      }
      shape.computeVertexNormals();
      const fall = lerp(0, 1, smooth(1 - k, 0.03, 0.4));
      const shade = lerp(1, 0.6, fall);
      // Leaning in from the edge, or lying where they landed
      const lean = new THREE.Euler(-Math.sin(turn) * (0.35 + random() * 0.5) * (1 - fall * 0.5) + (random() - 0.5) * 0.4, random() * 7, -Math.cos(turn) * (0.35 + random() * 0.5) * (1 - fall * 0.5) + (random() - 0.5) * 0.4, 'YXZ');
      lay(shape, (_x, y) => new THREE.Color(y > 0.05 ? (dark ? '#74788c' : '#85889a') : '#4c4d5a').multiplyScalar(shade), s, d, lerp(-0.35, floor(s, d) - road.y(s) + 0.4, fall), lean);
    }
    const stone = (s: number, d: number, up: number, size: number, shade: number) => {
      const shape = new THREE.IcosahedronGeometry(size, size > 0.2 ? 1 : 0);
      const p = shape.attributes.position!;
      for (let j = 0; j < p.count; j++) {
        const f = 0.75 + 0.5 * noise(p.getX(j) * 2.3 / size + s, p.getY(j) * 2.3 / size + p.getZ(j) * 1.7 / size);
        p.setXYZ(j, p.getX(j) * f * 1.2, p.getY(j) * f * 0.8, p.getZ(j) * f);
      }
      shape.computeVertexNormals();
      const tone = rock.clone().lerp(earth, random() * 0.7).lerp(road1, random() * 0.3).multiplyScalar(shade);
      lay(shape, () => tone, s, d, up, new THREE.Euler(0, random() * 7, 0));
    };
    // Some still stuck in its sides
    for (let i = 0; i < 16; i++) {
      const { s, d } = this.spot(random() * 7, 0.86 + random() * 0.09);
      const size = 0.15 + random() ** 2 * 0.4;
      if (d < this.right) stone(s, d, -0.9 - random() * 1.2, size, 0.85);
    }
    for (let i = 0; i < 16; i++) {
      const { s, d } = this.spot(random() * 7, 0.1 + random() * 0.65);
      stone(s, d, floor(s, d) - road.y(s) + 0.15, 0.22 + random() ** 2 * 0.6, 0.62);
    }
    // Crumbs about the edge
    for (let i = 0; i < 70; i++) {
      const out = random() ** 2 * 2.2;
      const { s, d } = this.spot(random() * 7, 1 + (0.15 + out) / Math.max(this.long, this.wide));
      if (d < this.left - 0.8 || d > this.right + 0.9) continue;
      stone(s, d, 0.05, 0.05 + random() ** 3 * 0.24 * (1 - out / 3), 1);
    }
    return [new THREE.Mesh(g, paint.earth), kit.mesh(paint.stone), new THREE.Mesh(this.cracks(ground, random), paint.earth)];
  }

  /** Cracks running out from it, and round it where more is about to go. */
  private cracks(ground: Ground, random: () => number) {
    const position: number[] = [], color: number[] = [], index: number[] = [];
    const v = new THREE.Vector3();
    const run = (points: { s: number; d: number }[], wide: number) => {
      points.forEach(({ s, d }, i) => {
        const [a, b] = [points[Math.max(i - 1, 0)]!, points[Math.min(i + 1, points.length - 1)]!];
        const [x, y] = [b.d - a.d, b.s - a.s];
        const n = Math.hypot(x, y) || 1;
        const half = (wide / 2) * (1 - i / (points.length - 1)) * (0.6 + random() * 0.7);
        const on = clamp(d, this.left - 0.9, this.right + 0.9) === d && this.edge(s, d) > -0.12;
        for (const k of [-1, 1]) {
          ground.place(s + (k * half * x) / n, d - (k * half * y) / n, on ? 0.052 : -0.4, v).toArray(position, position.length);
          color.push(0.026, 0.026, 0.042);
        }
        if (!i) return;
        const o = position.length / 3 - 4;
        index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      });
    };
    const n = Math.round(7 + this.wide * 1.3);
    for (let i = 0; i < n; i++) {
      let turn = ((i + random() * 0.8) / n) * Math.PI * 2;
      const long = 0.7 + random() ** 1.6 * 2.6;
      const steps = Math.ceil(long / 0.32);
      const points = Array.from({ length: steps + 1 }, (_, j) => {
        turn += (random() - 0.5) * 0.09;
        return this.spot(turn, 1 + ((j / steps) * long - 0.05) / Math.max(this.long, this.wide * 0.8));
      });
      run(points, 0.1 + random() * 0.12);
      if (long > 1.6) {
        const from = points[Math.floor(steps * 0.45)]!;
        const [x, y] = [(random() - 0.5) * 1.6, (random() - 0.5) * 1.6];
        run(Array.from({ length: 5 }, (_, j) => ({ s: from.s + y * j * 0.3 + (random() - 0.5) * 0.12, d: from.d + x * j * 0.3 + (random() - 0.5) * 0.12 })), 0.06);
      }
    }
    for (let i = 0; i < 6; i++) {
      const [start, long] = [random() * 7, 0.35 + random() * 0.6];
      const out = 0.35 + random() * 0.9;
      const steps = Math.ceil((long * Math.max(this.long, this.wide)) / 0.35);
      const points = Array.from({ length: steps + 1 }, (_, j) => this.spot(start + (j / steps) * long, 1 + (out + (random() - 0.5) * 0.16) / Math.max(this.long, this.wide)));
      run(points, 0.09);
      run([...points].reverse().slice(-Math.ceil(steps / 2)).reverse(), 0.07);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(position.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    // Seen from above, whichever way each runs
    for (let i = 0; i < index.length; i += 3) {
      const [a, b, c] = [index[i]! * 3, index[i + 1]! * 3, index[i + 2]! * 3];
      const up = (position[b + 2]! - position[a + 2]!) * (position[c]! - position[a]!) - (position[b]! - position[a]!) * (position[c + 2]! - position[a + 2]!);
      if (up < 0) [index[i + 1], index[i + 2]] = [index[i + 2]!, index[i + 1]!];
    }
    g.setIndex(index);
    return g;
  }
}

/** Cuts away whatever of a shape is inside, to a clean line. `out` says how far outside each corner is. */
export function carve(g: THREE.BufferGeometry, out: ArrayLike<number>) {
  const was = g.index!.array;
  let any = false;
  for (let i = 0; i < out.length && !any; i++) any = out[i]! < 0;
  if (!any) return g;
  const lists = Object.entries(g.attributes).map(([name, a]) => ({ name, size: a.itemSize, list: Array.from(a.array) }));
  const index: number[] = [];
  const cuts = new Map<string, number>();
  let n = out.length;
  const cut = (a: number, b: number) => {
    const key = a < b ? `${a},${b}` : `${b},${a}`;
    const had = cuts.get(key);
    if (had !== undefined) return had;
    const t = out[a]! / (out[a]! - out[b]!);
    for (const { size, list } of lists) for (let k = 0; k < size; k++) list.push(lerp(list[a * size + k]!, list[b * size + k]!, t));
    cuts.set(key, n);
    return n++;
  };
  for (let i = 0; i < was.length; i += 3) {
    const three = [was[i]!, was[i + 1]!, was[i + 2]!];
    const left: number[] = [];
    three.forEach((a, k) => {
      const b = three[(k + 1) % 3]!;
      if (out[a]! >= 0) left.push(a);
      if (out[a]! >= 0 !== out[b]! >= 0) left.push(cut(a, b));
    });
    for (let k = 2; k < left.length; k++) index.push(left[0]!, left[k - 1]!, left[k]!);
  }
  for (const { name, size, list } of lists) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  g.setIndex(index);
  return g;
}
