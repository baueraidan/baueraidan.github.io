import * as THREE from 'three';
import { OTHER, PAINT, ROAD_HALF, SEEN, type Meet } from '../game';
import type { Region } from '../journey';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { bake, blend, FLOW, flowing, glowing, hue, weave, type Bakeds, type Lamp } from './baked';
import type { Ground, Site, Works } from './built';
import { every, setter, type Extra } from './halls';
import { clamp, Kit, lerp, noise, seeded, smooth } from './kit';
import { MAPLES, type Plant } from './plants';

/** Places that are more what's been put there than the land: an avenue of torii, a festival at night, a road through a
 * city's lights. */

/** What a place knows of the road through it: how much of the place there is, the left edge of whatever's driven on, and the other road. */
export type Here = { much: (s: number) => number; /** how much of an edge the road has, where there's nothing by it */ rim: (s: number) => number; left: (s: number) => number; /** how much of a cliff the ice comes to on the left */ wall: (s: number) => number; meet: Meet | null; both: boolean };
export type Place = (g: Ground, site: Site, w: Works, k: Bakeds, here: Here) => Extra;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
/** Round and round a list, from before its start too. */
const round = (i: number, n: number) => ((i % n) + n) % n;
const nothing = (): Extra => ({ near: [], far: [], bush: [] });
export const drum = (a: number, b: number, h: number, n = 8, open = false) => new THREE.CylinderGeometry(a, b, h, n, 1, open);
/** A rod from one place to another. */
export const rod = (p: THREE.Vector3, q: THREE.Vector3) => new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(UP, q.clone().sub(p).normalize()), V(1, p.distanceTo(q), 1));

/** Every edge there is to the road here, and the other road's while it's on its own. `side` is which way is out, and
 * `nose` how far what stands on it has risen from where the two roads part. */
type Edge = { side: number; from: number; to: number; at: (s: number) => number; up: (s: number) => number; nose?: (s: number) => number };
export function edges(g: Ground, { from, to }: Site, here: Here): Edge[] {
  const flat = () => 0, m = here.meet, nose = (s: number) => (m && !here.both ? smooth(Math.max(m.from - s, s - m.to) - PAINT, 0, 14) : 1);
  const list: Edge[] = [{ side: 1, from, to, at: (s) => g.road.edges(s)[1], up: flat }, { side: -1, from, to, at: here.left, up: flat, nose }];
  if (m && !here.both) {
    const [a, b] = [Math.max(from, m.from - SEEN), Math.min(to, m.to + SEEN)], up = (s: number) => g.road.rise(m, s);
    if (b - a > 1) list.push({ side: 1, from: a, to: b, at: (s) => g.road.other(m, s), up, nose }, { side: -1, from: a, to: b, at: (s) => g.road.other(m, s) - OTHER, up });
  }
  return list;
}
/** Something the same all along an edge. `line` is how far out and how high each corner is. */
export function trim(g: Ground, e: Edge, line: readonly (readonly [number, number])[], tone: (s: number, i: number) => THREE.Color, step = 2, tall: (s: number) => number = () => 1) {
  const rows = Math.max(1, Math.round((e.to - e.from) / step));
  return weave(g.place.bind(g), {
    rows, cols: line.length - 1, to: (s) => g.place(s, e.at(s) - e.side * 3, e.up(s) + 7),
    at: (i, j) => { const s = lerp(e.from, e.to, i / rows); return [s, e.at(s) + e.side * line[j]![0], e.up(s) + line[j]![1] * (line[j]![1] > 0 ? tall(s) : 1) - (1 - tall(s)) * 0.12]; }, tone: (s, _d, _y, _n, _i, j) => tone(s, j),
  });
}
/** Whether what's jumped is near enough for something over the road to be in the way. */
const jumped = (g: Ground, s: number) => [...g.road.ramps, ...g.road.hauls].some((r) => s > r.s - 8 && s < r.s + 150);

// ---- An avenue of torii

const [RED, INK] = ['#e8432a', '#2a2228'];
let gate: THREE.BufferGeometry | null = null;
/** One of them: posts that lean in, black feet, and a lintel that lifts at its ends. */
function torii1() {
  if (gate) return gate;
  const k = new Kit(), half = ROAD_HALF + 2.3, high = 16.6;
  for (const s of [-1, 1]) k.add(drum(0.44, 0.54, high, 12, true), RED, new THREE.Matrix4().makeRotationZ(s * 0.03).setPosition(s * half, high / 2 - 0.2, 0)).add(drum(0.6, 0.64, 1.7, 12), INK, new THREE.Matrix4().makeTranslation(s * (half + 0.18), 0.5, 0)).add(drum(0.8, 0.95, 0.5, 12), '#b3a99c', new THREE.Matrix4().makeTranslation(s * (half + 0.2), -0.05, 0));
  const bar = (w: number, h: number, d: number, y: number, c: string, lift = 0) => {
    const g = new THREE.BoxGeometry(w, h, d, 12, 1, 1), p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + lift * Math.abs((p.getX(i) * 2) / w) ** 2.6);
    g.computeVertexNormals();
    k.add(g, c, new THREE.Matrix4().makeTranslation(0, y, 0));
  };
  bar(19.8, 0.9, 0.6, 13.9, RED);
  bar(21, 0.85, 1, 16.6, RED, 1);
  bar(22.4, 0.55, 1.35, 17.3, INK, 1.2);
  bar(0.85, 1.9, 0.45, 15.2, RED);
  for (const s of [-1, 1]) k.box(0.32, 0.55, 0.95, s * 7.5, 13.9, 0, INK);
  return (gate = k.merge());
}
const torii: Place = (g, site, w, _k, here) => {
  const { from, group, glow } = site, at = setter(g), kit = new Kit(), r = seeded(from + 3), more = nothing();
  const m = here.meet;
  for (const [s, i] of every(0, 16, site)) {
    if (here.much(s) < 0.4 + 0.3 * noise(i * 7.7, 2)) continue;
    // None where one of its feet would be on the other road
    if (m && !here.both && -ROAD_HALF - g.road.other(m, s) < 5) continue;
    const [lo, hi] = [here.both ? here.left(s) : -ROAD_HALF, ROAD_HALF];
    const p = at(s, (lo + hi) / 2, 0, 0, V((hi - lo + 4.6) / (ROAD_HALF * 2 + 4.6), 1, 1)), one = torii1(), c = one.attributes.color as THREE.BufferAttribute, tone = new THREE.Color(), pale = 0.92 + 0.14 * noise(i, 9);
    kit.add(one, (_x, _y, _z, j) => tone.fromBufferAttribute(c, j).multiplyScalar(pale), p);
  }
  for (const [s] of every(8, 16, site)) for (const side of [-1, 1]) {
    if (here.much(s) < 0.5) continue;
    // Bushes and a lantern between the feet, and sun through the leaves
    const e = side < 0 ? here.left(s) : g.road.edges(s)[1];
    for (let q = 0; q < 5; q++) {
      const [t, d] = [s + (r() - 0.5) * 15, e + side * (2.6 + r() * 2.6)];
      if (g.road.apart(t, d, 1.5)) continue;
      const v = g.place(t, d);
      more.bush.push({ x: v.x, y: g.height(t, d, v.x, -v.z) - 0.1, z: v.z, size: 0.55 + r() * 0.6, turn: r() * 7, tones: MAPLES[0]! });
    }
    if (side < 0 && r() < 0.8) {
      const d = lerp(-5, 5, r()), wide = 1.2 + r() * 1.4;
      glow.pool((x, y) => g.place(s + 4 + y * 5 + x * wide * 0.4, d + (y + 1) * 5.5 + x * wide, (y + 1) * 9), '#ffeaa0', 0.2);
      glow.pool((x, y) => g.place(s + y * 3 - 1, d + x * 2.2, 0.08), '#ffe89a', 0.42);
    }
  }
  if (kit.any) group.add(kit.mesh(w.solid));
  return more;
};

// ---- A festival at night

const CLOTHS = [['#d8402f', '#fff2dc'], ['#2a6fb0', '#fff2dc'], ['#e08a24', '#fff2dc'], ['#3a8a5c', '#fff2dc'], ['#a8386c', '#fff2dc'], ['#6a4aa8', '#ffe6b8']] as const;
const GOODS = [['#ff6a4a', '#ffd05a', '#ff9ab0'], ['#7ad0f0', '#fff0c0', '#ff7a5a'], ['#ffc24a', '#e8502c', '#8ad06a'], ['#ffffff', '#f04a4a', '#ffb0c8']] as const;
const festival: Place = (g, site, w, k, here) => {
  const { from, to, group, glow } = site, at = setter(g), r = seeded(from * 5 + 11);
  const kit = new Kit(), bright = new Kit(), more = nothing();
  const edge = (s: number, side: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
  const lamps: Lamp[] = [];
  for (const [s] of every(0, 8, { from: from - 16, to: to + 16 })) for (const side of [-1, 1]) lamps.push({ p: g.place(s + 2, (side < 0 ? -1 : 1) * (Math.abs(edge(clamp(s, from, to), side)) + 3.8), 2.7), c: hue('#ffb45a').multiplyScalar(1.7), r: 3.6 });
  for (const [s] of every(0, 12, { from: from - 12, to: to + 12 })) lamps.push({ p: g.place(s, 0, 9), c: hue('#ff8a48').multiplyScalar(0.7), r: 9 });
  const ball = new THREE.SphereGeometry(1, 8, 5).scale(1, 1.2, 1), tiny = new THREE.SphereGeometry(1, 6, 4).scale(1, 1.2, 1), cap = drum(0.45, 0.45, 0.25, 5);
  const lampion = (p: THREE.Vector3, size: number, c: string, much = 0.42) => {
    const m = new THREE.Matrix4().makeScale(size, size, size).setPosition(p);
    bright.add(size > 0.3 ? ball : tiny, (_x, y) => blend(c, '#fff0b8', 0.6 * (1 - Math.min(Math.abs(y), 1) ** 1.4)), m);
    if (size > 0.3) for (const y of [-1.2, 1.2]) kit.add(cap, '#241820', new THREE.Matrix4().makeScale(size, size, size).setPosition(p.x, p.y + y * size, p.z));
    glow.disc(p, size * 8, c, much);
  };
  // Stalls: a lit counter under a striped cloth, with goods heaped on it. Someone's in front of most, clear of the cloth
  for (const [s, i] of every(4, 8, site)) for (const side of [-1, 1]) {
    const d = edge(s, side) + side * 4.9;
    if (here.much(s) < 0.75 || g.road.apart(s, d, 5) || Math.abs(edge(s + 4, side) - edge(s - 4, side)) > 0.8) continue;
    const n = i * 2 + (side > 0 ? 1 : 0), [a, b] = CLOTHS[round(n * 5 + 1, 6)]!, on = (x: number, y: number, z: number) => at(s + x, d + side * z, y);
    kit.add(new THREE.BoxGeometry(1.2, 1.1, 5.4), '#8a5a3c', on(0, 0.55, -0.6)).add(new THREE.BoxGeometry(1.5, 0.12, 5.7), '#c89058', on(0, 1.15, -0.6)).add(new THREE.BoxGeometry(0.1, 3.2, 5.6), '#a86a44', on(0, 1.6, 2));
    for (const x of [-2.7, 2.7]) for (const z of [-1.3, 1.9]) kit.add(drum(0.09, 0.09, 3.7, 5, true), '#5a3526', on(x, 1.75, z));
    const tall = 3.1 + (n % 3) * 0.25;
    for (let q = 0; q < 10; q++) {
      const pos: number[] = [], idx: number[] = [], x = -2.95 + q * 0.59;
      for (let j = 0; j <= 5; j++) {
        const f = Math.max(j - 1, 0) / 4, z = lerp(-2.4, 2.1, f), y = tall + smooth(f, 0, 1) - (j ? 0 : 0.5);
        for (const e of [0, 1]) g.place(s + x + e * 0.59, d + side * z, y - (j || (q + e) % 2 ? 0 : 0.12)).toArray(pos, pos.length);
        if (j) idx.push(j * 2 - 2, j * 2 - 1, j * 2, j * 2 - 1, j * 2 + 1, j * 2);
      }
      const strip = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      strip.setIndex(idx);
      strip.computeVertexNormals();
      const up = strip.attributes.normal!;
      for (let j = 0; j < up.count; j++) if (up.getY(j) < 0) up.setXYZ(j, -up.getX(j), -up.getY(j), -up.getZ(j));
      kit.add(strip, q % 2 ? a : b);
    }
    for (let q = 0; q < 12; q++) kit.add(new THREE.SphereGeometry(0.26 + (q % 3) * 0.04, 6, 4), GOODS[round(n, 4)]![q % 3]!, on(-2.3 + (q % 7) * 0.76, 1.42, q < 7 ? -1 : -0.5));
    if (n % 3 === 0) for (let q = 0; q < 5; q++) kit.add(new THREE.SphereGeometry(0.32, 7, 5).scale(0.9, 1.15, 0.4), ['#fff', '#ffd0d8', '#f04a3c'][q % 3]!, on(-2 + q, 2.45, 1.8));
    else for (let q = 0; q < 4; q++) lampion(g.place(s - 2.2 + q * 1.45, d - side * 2.55, tall - 0.75), 0.23, q % 2 ? '#ff8a3a' : '#ff5a3a', 0.3);
    glow.disc(g.place(s, d - side * 0.4, 2.5), 6.5, '#ffb050', 0.55);
    glow.pool((u, v) => g.place(s + v * 4.4, edge(s, side) - side * 0.4 + u * 4.2, 0.06), '#ff9a48', 0.4);
    for (let q = 0; q < 2; q++) if (r() < 0.62) {
      const x = -2 + q * 2.4 + r() * 1.4, z = -3.15 - r() * 0.65, tall1 = 0.85 + r() * 0.25, robe = ['#3a5ab0', '#c8485a', '#f0e0c8', '#5a8a7a', '#8a5ab0', '#e0a03c'][Math.floor(r() * 6)]!;
      kit.add(drum(0.17, 0.33, 1.25, 6, true), robe, on(x, 0.62 * tall1, z)).add(drum(0.29, 0.29, 0.2, 6, true), '#fff0d0', on(x, 0.85 * tall1, z)).add(new THREE.SphereGeometry(0.2, 6, 4), '#ffd8b8', on(x, 1.42 * tall1, z)).add(new THREE.SphereGeometry(0.23, 6, 4).translate(0, 0.05, 0), '#241a20', at(s + x - 0.04, d + side * (z - 0.05), 1.44 * tall1));
    }
  }
  // Lanterns strung from side to side, high over whatever's jumped
  for (const [s, i] of every(0, 12, site)) {
    if (here.much(s) < 0.7) continue;
    const skew = i % 2 ? 4 : -3, [a, b] = [edge(s, -1) - 1.25, edge(s, 1) + 1.25];
    if (g.road.apart(s, a, 0.8)) continue;
    for (const d of [a, b]) kit.add(drum(0.1, 0.16, 13.4, 6, true), '#5a3224', at(s, d, 6.5));
    if (jumped(g, s)) continue;
    const [p, q] = [g.place(s, a, 13), g.place(s + (Math.abs(edge(s + skew, 1) - edge(s, 1)) < 0.1 ? skew : 0), b, 13)], n = Math.round((b - a) / 1.9);
    let was = p;
    for (let j = 1; j <= n * 2; j++) {
      const f = j / (n * 2), v = p.clone().lerp(q, f);
      v.y -= 7.2 * f * (1 - f);
      kit.add(drum(0.03, 0.03, 1, 3, true), '#1c1626', rod(was, v));
      if (j % 2) lampion(v.clone().setY(v.y - 0.8), 0.54, ['#ff5a32', '#ff8a3a', '#ffc04a'][round(j + i, 3)]!);
      was = v;
    }
  }
  // Houses behind, their windows lit, and trees between
  for (const [s, i] of every(8, 16, site)) for (const side of [-1, 1]) {
    const d = edge(s, side) + side * 12.6;
    if (here.much(s) < 0.85 || g.road.apart(s, d, 8)) continue;
    const { body, warm } = w.houses[round(i * 2 + (side > 0 ? 1 : 0) + Math.floor(i / 3), 6)]!;
    for (const [shape, material] of [[body, w.solid], [warm, w.bright]] as const) {
      const one = new THREE.Mesh(shape, material);
      one.applyMatrix4(at(s, d, 0, (side * Math.PI) / 2, V(1.55, 1.3, 1.25)));
      group.add(one);
    }
    if (i % 2 === 0) { const [t, o] = [s + 8, edge(s, side) + side * (21 + r() * 5)], v = g.place(t, o); more.near.push({ x: v.x, y: g.height(t, o, v.x, -v.z) - 0.3, z: v.z, size: 1.3 + r() * 0.5, turn: r() * 7, tones: MAPLES[0]! } as Plant); }
  }
  for (let i = 0; i < 9; i++) glow.disc(g.place(from + r() * (to - from), (r() - 0.5) * 20, 1 + r() * 12), 0.14 + r() * 0.16, '#ffd08a', 0.9);
  const dim = (n: THREE.Vector3) => blend('#34388c', '#7480dc', n.y * 0.5 + 0.5).multiplyScalar(0.85);
  if (kit.any) group.add(new THREE.Mesh(bake(kit.merge(), lamps, dim, 0.5), k.solid));
  if (bright.any) group.add(new THREE.Mesh(glowing(bright.merge(), 1.2), k.solid));
  return more;
};

// ---- A road through a city's lights

const [PINK, CYAN, AMBER, VIOLET, MINT] = ['#ff4ab8', '#38d8ff', '#ffb02a', '#a86aff', '#4affb8'];
type Stroke = { c: string; p: (readonly [number, number])[]; shut?: boolean; wide?: number };
const curl = (n: number, f: (t: number) => readonly [number, number]) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
const ring = (x: number, y: number, a: number, b = a, n = 14) => curl(n, (t) => [x + Math.cos(t * 6.283) * a, y + Math.sin(t * 6.283) * b]);
/** Pictures drawn in light, each about two across. */
const PICTURES: { rim: string; strokes: Stroke[] }[] = [
  // A carp, leaping
  { rim: CYAN, strokes: [
    { c: '#ff7a3a', shut: true, p: [[-0.72, 0.22], [-0.5, 0.46], [-0.1, 0.5], [0.26, 0.28], [0.46, -0.06], [0.3, -0.1], [0.02, 0.02], [-0.34, 0.02]] },
    { c: '#ff7a3a', p: [[0.46, -0.06], [0.72, -0.12], [0.84, -0.42], [0.6, -0.34], [0.44, -0.56], [0.36, -0.24], [0.3, -0.1]] }, { c: '#ffd6b0', p: [[-0.3, 0.5], [-0.12, 0.76], [0.16, 0.6], [0.1, 0.42]] }, { c: '#ffd6b0', p: [[-0.24, 0.03], [-0.3, -0.24], [-0.04, -0.12], [-0.04, 0.02]] },
    { c: '#ffffff', p: ring(-0.52, 0.27, 0.05, 0.05, 6) }, ...[-0.26, -0.06, 0.12].map((x, i): Stroke => ({ c: '#ffffff', wide: 0.7, p: [[x, 0.4 - i * 0.07], [x + 0.08, 0.26 - i * 0.08], [x, 0.12 - i * 0.03]] })),
    ...[-0.6, -0.8].map((y, i): Stroke => ({ c: CYAN, p: curl(14, (t) => [lerp(-0.78 + i * 0.16, 0.72 - i * 0.2, t), y + Math.sin(t * 12.6 + i * 2) * 0.06]) })),
  ] },
  // Noodles, steaming
  { rim: AMBER, strokes: [
    { c: PINK, p: [[-0.72, -0.06], [-0.62, -0.42], [-0.32, -0.66], [0, -0.7], [0.32, -0.66], [0.62, -0.42], [0.72, -0.06]] }, { c: PINK, shut: true, p: ring(0, -0.06, 0.74, 0.13, 16).slice(0, -1) }, { c: PINK, p: [[-0.24, -0.72], [-0.2, -0.84], [0.2, -0.84], [0.24, -0.72]] },
    ...[0, 1, 2].map((i): Stroke => ({ c: AMBER, wide: 0.8, p: curl(12, (t) => [lerp(-0.5, 0.36, t), -0.02 + i * 0.06 + Math.sin(t * 15 + i) * 0.05]) })), { c: '#ffffff', shut: true, p: ring(0.36, 0.06, 0.14, 0.09, 8).slice(0, -1) },
    { c: '#ff6a4a', p: [[0.1, 0.02], [0.78, 0.66]] }, { c: '#ff6a4a', p: [[0.2, 0], [0.9, 0.54]] }, ...[-0.42, -0.12, 0.16].map((x, i): Stroke => ({ c: CYAN, wide: 0.7, p: curl(10, (t) => [x + Math.sin(t * 6.3 + i) * 0.08, 0.26 + t * 0.5]) })),
  ] },
  // A lucky cat
  { rim: PINK, strokes: [
    { c: '#fff4e0', p: [[-0.42, 0.02], [-0.5, 0.36], [-0.5, 0.74], [-0.24, 0.56], [0.08, 0.56], [0.32, 0.72], [0.32, 0.36], [0.24, 0.02]] }, { c: '#fff4e0', p: [[-0.42, 0.02], [-0.56, -0.4], [-0.44, -0.78], [0.3, -0.78], [0.42, -0.4], [0.24, 0.02]] },
    { c: '#fff4e0', p: [[0.36, -0.2], [0.6, 0.1], [0.56, 0.5], [0.68, 0.66], [0.84, 0.54], [0.82, 0.14], [0.44, -0.44]] }, ...[-0.3, 0.1].map((x): Stroke => ({ c: CYAN, p: [[x - 0.09, 0.3], [x, 0.38], [x + 0.09, 0.3]] })), { c: PINK, wide: 0.8, p: [[-0.2, 0.14], [-0.14, 0.09], [-0.09, 0.16], [-0.04, 0.09], [0.02, 0.14]] },
    ...[-1, 1].flatMap((s) => [0.16, 0.24].map((y): Stroke => ({ c: '#fff4e0', wide: 0.6, p: [[-0.09 + s * 0.28, y], [-0.09 + s * 0.52, y + (y - 0.2) * 0.8]] }))), { c: '#ff4a4a', p: [[-0.4, 0], [-0.1, -0.08], [0.24, 0]] }, { c: AMBER, p: ring(-0.09, -0.36, 0.19, 0.24, 12) }, { c: AMBER, p: ring(-0.09, -0.36, 0.05, 0.1, 8) },
  ] },
  // A great wave, and the moon
  { rim: VIOLET, strokes: [
    { c: CYAN, p: [[-0.9, -0.5], [-0.5, -0.36], [-0.3, 0.1], [0, 0.44], [0.38, 0.42], [0.54, 0.16], [0.38, -0.04], [0.2, 0.04], [0.22, 0.2]] }, { c: '#8af0ff', p: [[-0.6, -0.58], [-0.24, -0.34], [-0.06, 0.02], [0.12, 0.24], [0.32, 0.26]] }, { c: '#ffffff', p: [[0.54, 0.16], [0.66, 0.02], [0.56, -0.02], [0.62, -0.14], [0.48, -0.12], [0.46, -0.24]] },
    { c: CYAN, p: [[-0.3, -0.62], [0.1, -0.28], [0.34, -0.36], [0.6, -0.3], [0.86, -0.5]] }, { c: '#5a8aff', p: curl(16, (t) => [lerp(-0.74, 0.76, t), -0.76 + Math.sin(t * 15) * 0.05]) }, { c: '#ffe08a', p: ring(-0.5, 0.52, 0.22) },
  ] },
  // A crane
  { rim: MINT, strokes: [
    { c: '#ffffff', p: [[-0.82, 0.5], [-0.66, 0.6], [-0.5, 0.48], [-0.44, 0.24], [-0.22, 0.06], [0.1, -0.02], [0.5, -0.12]] }, { c: '#ffffff', p: [[-0.22, 0.06], [-0.16, -0.14], [0.12, -0.2], [0.5, -0.12]] }, { c: '#ff4a4a', p: [[-0.72, 0.62], [-0.62, 0.68], [-0.54, 0.6]] },
    { c: CYAN, p: [[-0.14, 0.06], [-0.1, 0.5], [0.12, 0.84], [0.3, 0.6], [0.46, 0.62], [0.42, 0.36], [0.54, 0.28], [0.1, -0.02]] }, { c: PINK, p: [[0.0, -0.18], [0.22, -0.5], [0.44, -0.74], [0.5, -0.46], [0.66, -0.44], [0.56, -0.26], [0.36, -0.15]] }, { c: AMBER, wide: 0.7, p: [[0.46, -0.13], [0.9, -0.24]] }, { c: AMBER, wide: 0.7, p: [[0.44, -0.17], [0.86, -0.34]] },
  ] },
  // Blossom
  { rim: '#ff9ad8', strokes: [
    ...[0, 1, 2, 3, 4].map((i): Stroke => { const a = (i / 5) * 6.283 + 1.571, at = (r: number, b: number) => [Math.cos(a + b) * r, Math.sin(a + b) * r] as const; return { c: PINK, shut: true, p: [at(0.14, 0), at(0.46, 0.46), at(0.76, 0.3), at(0.7, 0.04), at(0.66, 0), at(0.7, -0.04), at(0.76, -0.3), at(0.46, -0.46)] }; }),
    ...[0, 1, 2, 3, 4].map((i): Stroke => { const a = (i / 5) * 6.283 + 1.571; return { c: AMBER, wide: 0.7, p: [[Math.cos(a) * 0.08, Math.sin(a) * 0.08], [Math.cos(a) * 0.34, Math.sin(a) * 0.34]] }; }), { c: '#ffe08a', p: ring(0, 0, 0.09, 0.09, 8) },
  ] },
];
const drawn: { light: THREE.BufferGeometry; back: THREE.BufferGeometry }[] = [];
/** One of the pictures, five or so metres each way from its middle, on a dark board with a line of light round it. */
function picture(i: number) {
  if (drawn[i]) return drawn[i]!;
  const { rim, strokes } = PICTURES[i]!, light = new Kit(), back = new Kit(), SIZE = 4.4;
  for (const { c, p, shut, wide = 1 } of strokes) {
    const curve = new THREE.CatmullRomCurve3(p.map(([x, y]) => V(x * SIZE, y * SIZE, 0.3)), !!shut, 'catmullrom', 0.5), n = Math.max(6, Math.round(curve.getLength() * 1.6));
    light.add(new THREE.TubeGeometry(curve, n, 0.19 * wide, 5, !!shut), blend(c, '#fff', 0.06).getStyle());
  }
  for (const [x, y, w, h] of [[0, 4.75, 10.2, 0.26], [0, -4.75, 10.2, 0.26], [-5, 0, 0.26, 9.7], [5, 0, 0.26, 9.7]] as const) light.add(new THREE.BoxGeometry(w, h, 0.26).translate(x, y, 0.3), rim);
  back.add(new THREE.BoxGeometry(10.9, 10.2, 0.5), '#1a1444');
  return (drawn[i] = { light: glowing(light.merge(), 1.5), back: back.merge() });
}

const neon: Place = (g, site, _w, k, here) => {
  const { from, to, group, glow } = site, at = setter(g), r = seeded(from * 13 + 5);
  const [a, b] = [here.much(from), here.much(to)];
  const put = (shape: THREE.BufferGeometry, material: THREE.Material) => group.add(new THREE.Mesh(shape, material));
  // Low walls, with a line of light in each
  if (Math.max(a, b) > 0.02) {
    // They rise out of the edge of the road as the city begins
    const lamps: Lamp[] = [];
    for (const [s, i] of every(0, 10, { from: from - 20, to: to + 20 })) lamps.push({ p: g.place(s, i % 2 ? here.left(clamp(s, from, to)) - 2 : ROAD_HALF + 2, 3), c: hue(i % 4 < 2 ? PINK : CYAN).multiplyScalar(1.6), r: 7 });
    const dim = hue('#5a50b8');
    for (const e of edges(g, site, here)) {
      const tall = (s: number) => here.rim(s) * smooth(here.much(s), 0.15, 0.65) * (e.nose?.(s) ?? 1);
      put(bake(trim(g, e, [[0.6, -0.1], [0.75, 0.5], [0.95, 1.1], [1.2, 1.16], [1.4, 1.04], [1.6, -1.7], [-1.2, -2.7]], () => hue('#8a86c8'), 2, tall), lamps, dim, 0.9), k.solid);
      const c = e.side < 0 ? PINK : CYAN;
      put(glowing(trim(g, e, [[0.76, 0.62], [0.84, 0.82]], (s) => blend(c, '#fff', 0.2).multiplyScalar(tall(s)), 2, tall), 1.4), k.solid);
      for (let s = e.from + 3; s < e.to; s += 6) glow.pool((u, v) => g.place(s + v * 6, e.at(s) - e.side * (0.6 + u * 2.4), e.up(s) + 0.07), c, 0.16 * tall(s));
    }
  }
  // Towers out of the water on either side, near and far
  const shapes: THREE.BufferGeometry[] = [], ribs: THREE.BufferGeometry[] = [], screens: THREE.BufferGeometry[] = [], trimmed = new Kit(), bands = new Kit();
  const tower = (s: number, d: number, wide: number, high: number, kind: number, turn: number) => {
    const v = g.place(s, d), foot = -22, base = g.road.y(s), round = kind % 5 === 1, seed = (kind * 0.137) % 1;
    const wall = ['#1e1c62', '#161f66', '#2e1a6c', '#241c5a'][kind % 4]!;
    const road = V().subVectors(g.place(s, 0), v).setY(0).normalize(), near = V().subVectors(g.place(s - 10, d), v).setY(0).normalize();
    // Each side its own shade: the one over the street glows with it, the one that's met first is dim, and roofs have the moon
    const c = [PINK, CYAN, AMBER, VIOLET][kind % 4]!, glowed = hue(c), way = V();
    const paint = (shape: THREE.BufferGeometry, m: THREE.Matrix4, pale: number) => {
      const g1 = shape.applyMatrix4(m), p = g1.attributes.position!, n = g1.attributes.normal!, color = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        way.fromBufferAttribute(n, i);
        const [side, front, low] = [way.dot(road), way.dot(near), smooth(-p.getY(i) + base, -34, 6)];
        blend('#6a2a9a', wall, smooth(p.getY(i), -22, 30)).multiplyScalar(pale * (0.62 + 0.75 * Math.max(side, 0) + 0.12 * Math.max(front, 0) + 0.5 * Math.max(way.y, 0) - 0.2 * Math.max(-side, 0)))
          .add(glowed.clone().multiplyScalar(0.2 * low * Math.max(side * 0.8 + 0.2, 0))).toArray(color, i * 3);
      }
      return g1.setAttribute('color', new THREE.BufferAttribute(color, 3));
    };
    const rib = (x: number, y: number, z: number, w: number, h: number, l: number, m: THREE.Matrix4, pale = 1.7) => ribs.push(paint(new THREE.BoxGeometry(w, h, l).toNonIndexed().deleteAttribute('uv'), m.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)), pale));
    const body = (x: number, z: number, y0: number, ww: number, ll: number, hh: number, plain: boolean) => {
      const shape = (round ? new THREE.CylinderGeometry(ww / 2, ww / 2, hh, 24) : new THREE.BoxGeometry(ww, hh, ll)).toNonIndexed(), storeys = Math.max(2, Math.round(hh / 3.5)), bays = Math.max(3, Math.round((ww * (round ? 3.1 : 1)) / 2.8));
      const uv = shape.attributes.uv!, n = shape.attributes.normal!, flow = new Float32Array(uv.count * 4);
      for (let i = 0; i < uv.count; i++) flow.set([uv.getX(i) * (Math.abs(n.getX(i)) > 0.9 && !round ? Math.max(2, Math.round(ll / 2.8)) : bays), Math.abs(n.getY(i)) > 0.5 ? -5 : uv.getY(i) * storeys, seed, FLOW.windows], i * 4);
      shape.deleteAttribute('uv');
      const m = at(s, d, 0, turn).setPosition(v.x, y0 + hh / 2, v.z).multiply(new THREE.Matrix4().makeTranslation(x, 0, z));
      shapes.push(paint(shape, m, 1).setAttribute('flow', new THREE.BufferAttribute(flow, 4)));
      const floor = hh / storeys, from1 = Math.max(1, Math.ceil((base - 4 - y0) / floor));
      if (round) {
        for (let q = from1; q < storeys; q += 2) ribs.push(paint(new THREE.CylinderGeometry(ww / 2 + 0.55, ww / 2 + 0.4, 0.5, 24).toNonIndexed().deleteAttribute('uv'), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, q * floor - hh / 2, 0)), 1.5));
      } else {
        // Piers all the way up, heavy at the corners, and a ledge every few floors
        const step = plain ? bays : kind % 2 ? 2 : 1;
        for (const side of [-1, 1]) {
          for (let q = 0; q <= bays; q += step) { const edge = q === 0 || q === bays, w = edge ? 1.5 : 0.5; rib((q / bays - 0.5) * ww, 0.4, side * ll / 2, w, hh + 0.8, edge ? 1.5 : 1.3, m, edge ? 1.5 : 1.9); }
          const deep = Math.max(2, Math.round(ll / 2.8));
          for (let q = step; q < deep; q += step) rib(side * ww / 2, 0, (q / deep - 0.5) * ll, 1.3, hh, 0.5, m, 1.9);
        }
        for (let q = from1; q < storeys; q += plain ? 1 : 5) rib(0, q * floor - hh / 2, 0, ww + (plain ? 2 : 1.7), plain ? 0.42 : 0.7, ll + (plain ? 2 : 1.7), m, plain ? 1.35 : 1.6);
      }
      // A wall round the roof, with whatever's kept up there, and a line of light under it
      const top = hh / 2;
      if (round) ribs.push(paint(new THREE.CylinderGeometry(ww / 2 + 0.7, ww / 2 + 0.7, 1.6, 24).toNonIndexed().deleteAttribute('uv'), m.clone().multiply(new THREE.Matrix4().makeTranslation(0, top + 0.5, 0)), 1.7));
      else rib(0, top + 0.5, 0, ww + 1.9, 1.6, ll + 1.9, m, 1.7);
      rib(ww * 0.16, top + 2.4, -ll * 0.12, ww * 0.34, 2.6, ll * 0.4, m, 1.5);
      ribs.push(paint(new THREE.CylinderGeometry(1.3, 1.3, 2.6, 10).toNonIndexed().deleteAttribute('uv'), m.clone().multiply(new THREE.Matrix4().makeTranslation(-ww * 0.24, top + 2.6, ll * 0.18)), 1.8));
      bands.add(round ? new THREE.TorusGeometry(ww / 2 + 0.75, 0.16, 4, 28).rotateX(Math.PI / 2) : new THREE.BoxGeometry(ww + 2, 0.3, ll + 2), c, m.clone().multiply(new THREE.Matrix4().makeTranslation(0, top - 0.45, 0)));
      return y0 + hh;
    };
    // Billboards up the sides that are seen from the road: some of them screens, some drawn in light
    const boards = (x: number, z: number, ww: number, ll: number, top: number) => {
      const out = -Math.sign(d), here1 = at(s, d, 0, turn).setPosition(v.x, 0, v.z).multiply(new THREE.Matrix4().makeTranslation(x, 0, z));
      for (const front of [true, false]) {
        const across = (front ? ww : ll) * 0.84;
        let up = base + 3.5 + r() * 3;
        for (let q = 0; q < 3; q++) {
          const lit1 = r() < 0.34, h = lit1 ? Math.min(across * 0.94, 10.2) : Math.min(across * (0.42 + r() ** 1.5 * 1.1), 17), w1 = lit1 ? h / 0.94 : across;
          if (up + h > top - 1.5) break;
          const place = here1.clone().multiply(front ? new THREE.Matrix4().makeTranslation(0, up + h / 2, ll / 2 + 1.25) : new THREE.Matrix4().makeRotationY((out * Math.PI) / 2).setPosition(out * (ww / 2 + 1.25), up + h / 2, 0));
          const which = Math.floor(r() * 6), tone = [AMBER, PINK, CYAN, VIOLET, '#ff9ad8', '#ff5aa0'][which]!;
          if (lit1) {
            const { light, back } = picture(which), size = place.clone().multiply(new THREE.Matrix4().makeScale(w1 / 10.9, w1 / 10.9, 1));
            put(light.clone().applyMatrix4(size), k.solid);
            trimmed.add(back, '#251a58', size);
          } else {
            const face = new THREE.PlaneGeometry(w1, h), uv = face.attributes.uv!, seed1 = 0.1 + r() * 0.8;
            face.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(12).fill(1), 3));
            face.deleteAttribute('uv');
            screens.push(flowing(face, (i) => [(uv.getX(i) * 2 - 1) * (w1 / h), uv.getY(i) * 2 - 1, which + seed1, FLOW.screen]).applyMatrix4(place.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.32))));
            trimmed.add(new THREE.BoxGeometry(w1 + 0.7, h + 0.7, 0.5), '#3a2f80', place);
          }
          glow.disc(V(0, 0, 1.2).applyMatrix4(place), Math.max(w1, h) * 1.5, tone, 0.2);
          up += h + 1.6 + r() * 7;
        }
      }
    };
    const total = base + high - foot, long = wide * 0.9, close = Math.abs(d) < 62 && !round;
    let y = body(0, 0, foot, wide, long, total, kind % 4 === 3);
    if (!round && kind % 3 === 1) {
      // Another against it, lower, further out to the street and nearer
      body(-Math.sign(d) * wide * 0.42, long * 0.38, foot, wide * 0.62, long * 0.7, total * (0.56 + 0.16 * seed), false);
      if (close) boards(-Math.sign(d) * wide * 0.42, long * 0.38, wide * 0.62, long * 0.7, foot + total * (0.56 + 0.16 * seed));
    } else {
      if (close) boards(0, 0, wide, long, base + high);
      if (kind % 3) y = body(0, 0, y, wide * 0.72, long * 0.72, total * 0.17, false);
      if (kind % 3 > 1) y = body(0, 0, y, wide * 0.44, long * 0.44, total * 0.11, false);
    }
    trimmed.add(drum(0.12, 0.3, 11, 4), '#6a5ab0', new THREE.Matrix4().makeTranslation(v.x, y + 5, v.z));
    glow.disc(V(v.x, y + 10.5, v.z), 6, '#ff4a5a', 0.9);
  };
  for (const [s, i] of every(8, 24, site)) for (const side of [-1, 1]) {
    if (here.much(s) < 0.6) continue;
    const wide = 14 + r() * 8, clear = here.meet && side < 0 && !here.both ? Math.max(0, -ROAD_HALF - g.road.other(here.meet, clamp(s, here.meet.from - SEEN, here.meet.to + SEEN)) + OTHER) : side < 0 ? Math.max(-ROAD_HALF - here.left(s), 0) : 0;
    // Low by the road, so there's sky, and higher behind
    tower(s + r() * 7, side * (27 + clear + r() * 8 + wide / 2), wide, 12 + r() ** 1.5 * 46, i * 2 + (side > 0 ? 1 : 0) + 400, r() * 0.3);
    if (r() < 0.75) tower(s + 12, side * (72 + clear + r() * 34), 20 + r() * 9, 48 + r() * 64, i * 2 + (side > 0 ? 3 : 0) + 401, r() * 0.5);
  }
  if (screens.length) put(bake(mergeGeometries(screens)!, [], hue('#ffffff')), k.flow);
  if (shapes.length) {
    put(bake(mergeGeometries(shapes)!, [], hue('#ffffff')), k.flow);
    put(bake(mergeGeometries(ribs)!, [], hue('#ffffff')), k.solid);
  }
  // A hoop of light over the road, less often, and a road that crosses overhead
  for (const [s, i] of every(92, 156, site)) {
    if (here.much(s) < 0.95 || (here.meet && !here.both)) continue;
    const [lo, hi] = [here.left(s) - 1.5, ROAD_HALF + 1.5], hoop = (s: number) => Array.from({ length: 30 }, (_, j) => { const u = Math.PI * (j / 29); return g.place(s, lerp(lo, hi, 0.5 - Math.cos(u) / 2), Math.sin(u) ** 0.55 * 14.2); }), points = hoop(s);
    trimmed.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 40, 0.3, 5), '#4a4498');
    // The light's on the side that's driven towards, whichever way the road goes
    bands.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hoop(s - 0.3)), 40, 0.13, 5), i % 2 ? CYAN : PINK);
    for (let j = 0; j < 30; j += 3) glow.disc(points[j]!, 2.6, i % 2 ? CYAN : PINK, 0.36);
  }
  for (const [s, i] of every(170, 432, site)) {
    if (here.much(s - 60) < 0.95 || here.much(s + 60) < 0.95) continue;
    const turn = i % 2 ? 0.35 : -0.4, m = at(s, 0, 24, turn);
    trimmed.add(new THREE.BoxGeometry(230, 1.8, 10, 20), '#7a70c8', m);
    for (const x of [-34, 34]) trimmed.add(drum(1.5, 1.9, 46, 10, true), '#5a50a8', m.clone().multiply(new THREE.Matrix4().makeTranslation(x, -23.5, 0)));
    for (let q = 0; q < 44; q++) glow.disc(V(-110 + r() * 220, 1.7, r() < 0.5 ? 3 : 5).applyMatrix4(m), 3.4, q % 2 ? '#ff4a4a' : '#fff0c0', 0.85);
  }
  if (trimmed.any) put(bake(trimmed.merge(), [], hue('#a49ae8')), k.solid);
  if (bands.any) put(glowing(bands.merge(), 1.25), k.solid);
  // Light hanging in the air between
  for (let i = 0; i < 3; i++) { const s = from + r() * 48; if (here.much(s) > 0.8) glow.disc(g.place(s, (r() < 0.5 ? -1 : 1) * (30 + r() * 50), -6 + r() * 26), 34 + r() * 26, [PINK, '#6a5aff', CYAN][i]!, 0.1); }
  return nothing();
};

export const STREETS: Partial<Record<Region, Place>> = { torii, festival, neon };
