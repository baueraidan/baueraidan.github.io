import * as THREE from 'three';
import { OTHER, ROAD_HALF } from '../game';
import type { Region } from '../journey';
import { glowing, hue, blend, weave } from './baked';
import { every, setter, shaped, stone, type Extra } from './halls';
import { clamp, fbm, Kit, lerp, noise, seeded, smooth } from './kit';
import { MAPLES, type Plant } from './plants';
import { drum, edges, rod, trim, type Place } from './streets';
import { RIVER } from './vista';

/** Open country: fields of flowers, a palm beach, a desert, a road of stars and islands in the sky. */
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const nothing = (): Extra => ({ near: [], far: [], bush: [] });
const tree = (v: THREE.Vector3, size: number, turn: number): Plant => ({ x: v.x, y: v.y, z: v.z, size, turn, tones: MAPLES[0]! });

// ---- Fields of flowers

type Crop = 'lavender' | 'pink' | 'gold' | 'sun' | 'meadow';
const CROPS: Crop[] = ['lavender', 'sun', 'pink', 'lavender', 'gold', 'pink', 'sun', 'lavender', 'meadow'];
const BLOOM: Record<Crop, readonly [string, string]> = { lavender: ['#6238bc', '#b890ff'], pink: ['#cc4494', '#ffb4e0'], gold: ['#d89420', '#ffe66c'], sun: ['#c88a14', '#ffce2e'], meadow: ['#7cb04c', '#c6da74'] };
/** What's grown at a place: field by field, their edges not quite straight. */
export function crop(x: number, z: number): Crop {
  const [u, v] = [(x + 9 * noise(z * 0.03, 4)) / 74 + 50, (z + 12 * noise(x * 0.03, 8)) / 96 + 50];
  const k = noise(Math.floor(u) * 3.7 + 0.5, Math.floor(v) * 5.3 + 0.5) + noise(Math.floor(u) * 1.9 + 7.5, Math.floor(v) * 2.3 + 3.5);
  return CROPS[Math.floor(k * 97) % CROPS.length]!;
}
/** The colour of a field from afar. */
export const field = (x: number, z: number, out: THREE.Color) => { const [a, b] = BLOOM[crop(x, z)]; return out.set(a).lerp(new THREE.Color(b), 0.25 + 0.5 * noise(x * 0.4, z * 0.4)); };
let sunflower: THREE.BufferGeometry | null = null;
/** A sunflower. */
export function bloom() {
  if (sunflower) return sunflower;
  const kit = new Kit(), face = new THREE.Matrix4().makeRotationX(-0.25).setPosition(0, 1.62, 0.06);
  kit.add(drum(0.035, 0.05, 1.6, 4, true), '#4c8a34', new THREE.Matrix4().makeTranslation(0, 0.8, 0));
  for (const s of [-1, 1]) kit.add(new THREE.CircleGeometry(0.3, 5).scale(1.3, 0.6, 1), s < 0 ? '#5fa03c' : '#6fb244', new THREE.Matrix4().makeRotationZ(s * 0.4).setPosition(s * 0.3, 0.75 + s * 0.12, 0.05));
  const petals = new THREE.CircleGeometry(0.46, 20), p = petals.attributes.position!;
  for (let i = 1; i < p.count; i++) if (i % 2) p.setXYZ(i, p.getX(i) * 0.7, p.getY(i) * 0.7, 0.03);
  kit.add(petals, (x, y) => blend('#f09a10', '#ffd83c', smooth(Math.hypot(x, y), 0.1, 0.42)), face).add(new THREE.CircleGeometry(0.21, 9), (x, y) => blend('#3a2010', '#7a4a1c', smooth(Math.hypot(x, y), 0.05, 0.2)), face.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.05)));
  return (sunflower = kit.merge());
}
const flowers: Place = (g, site, w, _k, here) => {
  const { from, to, group } = site, r = seeded(from * 3 + 2), kit = new Kit(), at = setter(g), more = nothing(), v = V(), c = new THREE.Color();
  const land = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  const heads: THREE.Matrix4[] = [];
  for (const side of [-1, 1]) {
    const edge = (s: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
    // Rows of it, each a soft round hedge, following the lie of the land
    for (let row = 0; row < 11; row++) {
      const off = 4.6 + row * 2.3, near = row < 5, step = near ? 2 : 4, rows = 48 / step, up = [-0.25, 0.75, 1.08, 0.75, -0.25];
      group.add(new THREE.Mesh(weave(g.place.bind(g), {
        rows, cols: 4, at: (i, j) => {
          const s = from + i * step, d = edge(s) + side * off + (j - 2) * 0.52;
          g.place(s, d, 0, v);
          const kind = crop(v.x, -v.z), full = here.much(s) * (g.road.apart(s, d, 3) ? 0 : kind === 'meadow' ? 0 : kind === 'sun' && row < 4 ? 0.45 : 1) * smooth(-land(s, d) / off, -0.5, -0.28);
          return [s, d, land(s, d) + (full < 0.3 ? -0.9 - 9 * smooth(land(s, d) / off, 0.28, 0.6) : up[j]! * full * (0.85 + 0.5 * noise(s * 0.9, d * 2)))];
        },
        tone: (s, d, _y, _n, i, j) => { g.place(s, d, 0, v); const kind = crop(v.x, -v.z), [a, b] = BLOOM[kind]; c.set(a).lerp(new THREE.Color(b), smooth(up[j]!, 0, 1.05) * (0.5 + 0.7 * noise(s * 1.4, d * 3 + i))); return (kind === 'sun' && row < 4) || j % 4 === 0 ? c.lerp(hue('#4c8a34'), 0.6).clone() : c.clone(); },
      }), w.solid));
    }
    for (let row = 0; row < 4; row++) for (let s = from + r(); s < to; s += 1 + r() * 0.35) {
      const d = edge(s) + side * (4.2 + row * 1.9 + r() * 0.7);
      g.place(s, d, 0, v);
      if (crop(v.x, -v.z) !== 'sun' || here.much(s) < 0.6 || g.road.apart(s, d, 3)) continue;
      heads.push(at(s, d, land(s, d) - 0.05, (r() - 0.5) * 0.7, 0.95 + r() * 0.45));
    }
    // Wild flowers along the verge
    for (let i = 0; i < 9; i++) { const s = from + r() * 48, d = edge(s) + side * (1.9 + r() * 1.6); if (here.much(s) > 0.5 && !g.road.apart(s, d, 1)) { g.place(s, d, land(s, d) - 0.05, v); more.bush.push(tree(v, 0.22 + r() * 0.2, r() * 7)); } }
  }
  if (heads.length) { const many = new THREE.InstancedMesh(bloom(), g.grow.wood, heads.length); heads.forEach((m, i) => many.setMatrixAt(i, m)); group.add(many); }
  // A windmill, or a barn
  for (const [s, i] of every(70, 210, site)) {
    const side = i % 2 ? 1 : -1, d = (side < 0 ? here.left(s) : ROAD_HALF) + side * (40 + r() * 26);
    if (here.much(s) < 0.9 || g.road.apart(s, d, 14)) continue;
    const m = at(s, d, land(s, d) - 0.5, side * -0.35, 1.25), on = (x: number, y: number, z: number) => m.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z));
    kit.add(drum(1.9, 3.1, 11, 12), '#fbf0dc', on(0, 5.5, 0)).add(drum(0.1, 2.5, 2.4, 12), ['#c8483a', '#3a6ab0', '#8a5a3c'][((i % 3) + 3) % 3]!, on(0, 12.1, 0)).add(drum(3.25, 3.3, 0.8, 12), '#a89c8c', on(0, 0.4, 0));
    for (const y of [3.4, 7]) kit.add(new THREE.BoxGeometry(0.9, 1.3, 0.3), '#5a4a48', on(0, y, 2.55 - y * 0.07));
    kit.add(new THREE.BoxGeometry(1.4, 2.3, 0.4), '#7a4a34', on(0, 1.1, 3));
    for (let q = 0; q < 4; q++) {
      const arm = on(0, 10.4, 2.7).multiply(new THREE.Matrix4().makeRotationZ(0.4 + (q * Math.PI) / 2));
      kit.add(new THREE.BoxGeometry(0.2, 7.4, 0.16), '#8a5a3c', arm.clone().multiply(new THREE.Matrix4().makeTranslation(0, 3.7, 0))).add(new THREE.BoxGeometry(1.35, 5.6, 0.07), '#fff8e8', arm.clone().multiply(new THREE.Matrix4().makeTranslation(0.72, 4.4, 0)));
    }
  }
  if (kit.any) group.add(kit.mesh(w.solid));
  return more;
};

// ---- A palm beach

type Palm = { tall: number; lean: number; bend: number; fronds: number; long: number; droop: number; green: readonly [string, string]; nuts: boolean };
const PALMS: Palm[] = [
  { tall: 11, lean: 2.6, bend: 1.4, fronds: 11, long: 4.6, droop: 0.9, green: ['#2c7a34', '#a4d250'], nuts: true }, { tall: 15.5, lean: 4.6, bend: 2.2, fronds: 10, long: 4.2, droop: 1.15, green: ['#2a6e3a', '#8cc850'], nuts: false },
  { tall: 8, lean: 4.8, bend: 0.5, fronds: 12, long: 4.9, droop: 0.75, green: ['#3a8a34', '#c0dc58'], nuts: true }, { tall: 13, lean: 0.9, bend: 2, fronds: 9, long: 5.2, droop: 1.3, green: ['#24683c', '#98c84c'], nuts: false },
  { tall: 5, lean: 1, bend: 0.7, fronds: 13, long: 3.9, droop: 0.55, green: ['#4a9a38', '#d2e464'], nuts: false }, { tall: 10, lean: -3.4, bend: 1.6, fronds: 10, long: 4.4, droop: 1, green: ['#348038', '#d8c45c'], nuts: true }, { tall: 2.2, lean: 0.4, bend: 0, fronds: 14, long: 3.6, droop: 0.4, green: ['#2f8a40', '#b4e060'], nuts: false },
];
const palms: THREE.BufferGeometry[] = [];
export function palm(kind: number) {
  if (palms[kind]) return palms[kind]!;
  const { tall, lean, bend, fronds, long, droop, green, nuts } = PALMS[kind]!, kit = new Kit(), r = seeded(kind * 31 + 7);
  const spine = (t: number) => V(lean * t ** 1.6 - bend * Math.sin(t * Math.PI) * 0.6, tall * t, bend * 0.3 * Math.sin(t * 2.4));
  const rows = Math.round(tall * 0.9) + 2;
  kit.add(shaped(new THREE.CylinderGeometry(1, 1, 1, 7, rows, true), (v) => { const t = v.y + 0.5, q = spine(t), wide = lerp(0.36, 0.17, t) + 0.22 * Math.exp(-t * tall * 0.9); v.set(q.x + v.x * wide, q.y, q.z + v.z * wide); }), (_x, y) => blend('#8a5f42', '#c99a6c', 0.5 + 0.5 * Math.sin(y * 7)));
  const top = spine(1);
  for (let i = 0; i < fronds; i++) {
    const a = (i / fronds) * 6.283 + r() * 0.4, up = 0.95 - (i % 3) * 0.42 + r() * 0.2, l = long * (0.85 + r() * 0.3), pos: number[] = [], idx: number[] = [], n = 7;
    const [ca, sa] = [Math.cos(a), Math.sin(a)];
    for (let j = 0; j <= n; j++) {
      const t = j / n, out = l * Math.sin(t * 1.5) / 1, y = l * (up * t * 0.75 - droop * t * t * 0.95), wide = l * 0.19 * Math.sin(Math.min(t * 3.4 + 0.25, 1.571)) * (1 - t ** 3) * (j % 2 ? 1.18 : 0.8) + 0.02;
      // A fold down the middle, and its sides hang
      for (const s of [-1, 0, 1]) pos.push(top.x + ca * out - sa * s * wide, top.y + y - Math.abs(s) * wide * 0.55, top.z + sa * out + ca * s * wide);
      if (j) for (const s of [0, 1]) { const k = (j - 1) * 3 + s; idx.push(k, k + 1, k + 3, k + 1, k + 4, k + 3); }
    }
    const leaf = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    leaf.setIndex(idx);
    leaf.computeVertexNormals();
    const up1 = leaf.attributes.normal!;
    for (let j = 0; j < up1.count; j++) if (up1.getY(j) < 0) up1.setXYZ(j, -up1.getX(j), -up1.getY(j), -up1.getZ(j));
    const [dark, lit] = green;
    kit.add(leaf, (x, y, z) => blend(dark, lit, smooth(Math.hypot(x - top.x, z - top.z) / l, 0.1, 1) * 0.55 + smooth(y - top.y, -1.4, 1.2) * 0.4));
  }
  if (nuts) for (let i = 0; i < 4; i++) kit.add(new THREE.SphereGeometry(0.23, 6, 4), i % 2 ? '#7a5a34' : '#94a844', new THREE.Matrix4().makeTranslation(top.x + Math.cos(i * 1.7) * 0.32, top.y - 0.28, top.z + Math.sin(i * 1.7) * 0.32));
  return (palms[kind] = kit.merge());
}
/** Whatever's been put together already, in its own colours, a little changed. */
export const again = (kit: Kit, shape: THREE.BufferGeometry, m: THREE.Matrix4, tint = 1) => { const c = shape.attributes.color as THREE.BufferAttribute, one = new THREE.Color(); kit.add(shape, (_x, _y, _z, i) => one.fromBufferAttribute(c, i).multiplyScalar(tint), m); };
const SHADES = [['#e8483c', '#fff6e4'], ['#2a86c8', '#fff6e4'], ['#ffc02e', '#fff6e4'], ['#28a89a', '#ffe9a8'], ['#ff8ab0', '#fff6e4'], ['#ff7a30', '#ffe08a'], ['#8a5ac8', '#ffe4f4'], ['#ffffff', '#ffffff']] as const;
const palmy: Place = (g, site, w, _k, here) => {
  const { from, to, group } = site, r = seeded(from * 7 + 4), kit = new Kit(), at = setter(g), v = V(), more = nothing();
  const land = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  const free = (s: number, d: number, by = 1) => here.much(s) > 0.55 && !g.road.apart(s, d, by);
  const grow = (s: number, d: number, kinds: number[]) => { if (free(s, d, 1.5)) again(kit, palm(kinds[Math.floor(r() * kinds.length)]!), at(s, d, land(s, d) - 0.2, r() * 6.3, 0.8 + r() * 0.5), 0.86 + r() * 0.26); };
  // In clumps and then none for a while; tall ones and short ones, leaning every way
  const L = (s: number) => here.left(s), R = (s: number) => g.road.edges(s)[1];
  for (let q = 0; q < 3; q++) { const s = from + r() * 48, d = L(s) - 4 - r() ** 1.4 * 24, n = [1, 2, 4, 3, 1][Math.floor(r() * 5)]!; for (let i = 0; i < n; i++) grow(s + (r() - 0.5) * 9, d - r() * 6, [0, 1, 2, 3, 4, 5]); }
  for (let q = 0; q < 2; q++) if (r() < 0.62) { const s = from + r() * 48, d = R(s) + 3 + r() ** 1.6 * 8, n = r() < 0.35 ? 2 + Math.floor(r() * 2) : 1; for (let i = 0; i < n; i++) grow(s + i * 2.4 + r() * 2, d + (r() - 0.3) * 2.5, [0, 1, 2, 3, 5, 5]); }
  for (let i = 0; i < 3; i++) grow(from + r() * 48, L(from) - 3 - r() * 22, [6, 6, 4]);
  for (let i = 0; i < 7; i++) { const s = from + r() * 48, d = L(s) - 3.4 - r() * 20; if (free(s, d)) { g.place(s, d, land(s, d) - 0.1, v); more.bush.push(tree(v, 0.4 + r() * 0.7, r() * 7)); } }
  // What people have brought: no two spots alike
  const spots = Math.floor(r() * 4);
  for (let i = 0; i < spots; i++) {
    const s = from + r() * 48, d = R(s) + 4.5 + r() * 8.5, m = at(s, d, land(s, d), r() * 6.3), on = (x: number, y: number, z: number, turn = 0, tip = 0, lean = 0) => m.clone().multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tip, turn, lean, 'YXZ')).setPosition(x, y, z));
    if (!free(s, d, 2) || g.road.edges(s)[1] < ROAD_HALF - 0.1) continue;
    const [a, b] = SHADES[Math.floor(r() * 8)]!, kind = Math.floor(r() * 6);
    const towel = (x: number, z: number, turn: number) => { const [c, e] = SHADES[Math.floor(r() * 7)]!; for (let q = 0; q < 5; q++) kit.add(new THREE.BoxGeometry(0.95, 0.05, 0.4), q % 2 ? c : e, on(x, 0.08, z, turn).multiply(new THREE.Matrix4().makeTranslation(0, 0, (q - 2) * 0.4))); };
    const shade = (wide: number, high: number, n: number, tip: number, lean: number, deep: number) => {
      const top = on(0, 0, 0, 0, tip, lean);
      kit.add(drum(0.05, 0.05, high + 0.5, 5, true), '#f4ead8', top.clone().multiply(new THREE.Matrix4().makeTranslation(0, high / 2, 0)));
      for (let q = 0; q < n; q++) kit.add(new THREE.ConeGeometry(wide, deep, 2, 1, true, (q / n) * 6.283, 6.283 / n), q % 2 ? a : b, top.clone().multiply(new THREE.Matrix4().makeTranslation(0, high, 0)));
    };
    if (kind === 0) { shade(1.9, 2.5, 8, 0.18, 0.12, 0.75); towel(1.4, 0.3, 0.3); if (r() < 0.6) towel(-1.3, 0.5, -0.2); }
    // Wide and low, wide awake; tall and narrow; shut
    else if (kind === 1) { shade(2.6, 2.3, 12, 0, 0, 0.6); for (const x of [-1.2, 1.2]) kit.add(new THREE.BoxGeometry(0.7, 0.1, 1.5), '#fff6e4', on(x, 0.42, 0.4)).add(new THREE.BoxGeometry(0.7, 0.1, 0.9), a, on(x, 0.7, -0.62, 0, 0.8)).add(new THREE.BoxGeometry(0.6, 0.38, 0.1), '#c89a64', on(x, 0.2, 0.9)); }
    else if (kind === 2) { kit.add(drum(0.05, 0.05, 3, 5, true), '#f4ead8', on(0, 1.5, 0)).add(new THREE.ConeGeometry(0.24, 1.9, 7), a, on(0, 2, 0, 0, Math.PI)); towel(1, 0, r()); kit.add(new THREE.BoxGeometry(0.75, 0.5, 0.5), b === a ? '#3aa0d8' : a, on(-0.9, 0.28, 0.2, 0.4)).add(new THREE.BoxGeometry(0.8, 0.1, 0.55), '#fff', on(-0.9, 0.56, 0.2, 0.4)); }
    // Thatch
    else if (kind === 3) { kit.add(drum(0.09, 0.12, 2.9, 6, true), '#9a6a44', on(0, 1.4, 0)).add(new THREE.ConeGeometry(2.3, 1.15, 11, 1, true), (_x, y, z) => blend('#a87a3c', '#ecc878', noise(z * 3, y * 3 + i)), on(0, 2.9, 0)).add(new THREE.ConeGeometry(1.3, 0.9, 9, 1, true), '#e4bc68', on(0, 3.45, 0)); towel(1.5, 0.6, 1); }
    // A tent of cloth
    else if (kind === 4) { for (const x of [-1.3, 1.3]) for (const z of [-1.1, 1.1]) kit.add(drum(0.05, 0.05, 2.2, 4, true), '#fff', on(x, 1.1, z)); for (let q = 0; q < 6; q++) kit.add(new THREE.BoxGeometry(0.48, 0.06, 2.6), q % 2 ? a : '#fff6e4', on(-1.2 + q * 0.48, 2.2 + (q % 2) * 0.01, 0)); kit.add(new THREE.BoxGeometry(2.7, 1.9, 0.05), a, on(0, 1.15, -1.1)); towel(0, 0.2, 0.1); }
    // Boards, stood in the sand
    else for (let q = 0; q < 2 + Math.floor(r() * 3); q++) { const [c, e] = SHADES[(i * 3 + q * 2 + Math.floor(r() * 3)) % 7]!, tall = 2.2 + r() * 0.8; kit.add(new THREE.SphereGeometry(0.5, 8, 7).scale(0.62, tall, 0.1), (_x, y) => (Math.abs(y) < 0.24 || y > tall * 0.36 ? hue(e) : hue(c)), on(q * 0.95, tall * 0.42, 0, 0.15 * q, -0.12, (r() - 0.5) * 0.25)); }
    if (r() < 0.4) for (let q = 0; q < 6; q++) kit.add(new THREE.SphereGeometry(0.33, 2, 6, (q / 6) * 6.283, 1.05), ['#fff', '#f04a3c', '#fff', '#2a90d8', '#fff', '#ffc62e'][q]!, on(2.4, 0.32, 1.6));
  }
  // A boat drawn up, a lookout, or a hut selling something cold
  for (const [s, i] of every(30, 86, site)) {
    const k = ((i % 5) + 5) % 5, side = k === 0 || k === 3 ? -1 : 1, d = side < 0 ? L(s) - 7.5 - r() * 3 : R(s) + 7 + r() * 4;
    if (!free(s, d, 5) || here.much(s) < 0.9) continue;
    const m = at(s, d, land(s, d), side < 0 ? Math.PI / 2 + (r() - 0.5) * 0.3 : r() * 1.2 - 0.6), on = (x: number, y: number, z: number, tip = 0) => m.clone().multiply(new THREE.Matrix4().makeRotationX(tip).setPosition(x, y, z));
    const [a, b] = SHADES[(i * 3 + 1 + 70) % 7]!;
    if (side < 0) {
      // Planks, a counter, and a roof: of thatch, or of tin
      const wide = 2.4 + r() * 1.2;
      kit.add(new THREE.BoxGeometry(wide * 2, 0.35, 4), '#a87448', on(0, 0.2, 0)).add(new THREE.BoxGeometry(wide * 2 - 0.4, 2.7, 0.12), k ? a : '#c8965c', on(0, 1.7, -1.7)).add(new THREE.BoxGeometry(wide * 2 - 0.2, 1.1, 0.5), k ? b : '#8a5a38', on(0, 0.9, 1.4)).add(new THREE.BoxGeometry(wide * 2 + 0.2, 0.1, 0.9), '#e4bc84', on(0, 1.5, 1.5));
      for (const x of [-1, 1]) { kit.add(new THREE.BoxGeometry(0.12, 2.6, 3.2), k ? a : '#b88450', on(x * (wide - 0.2), 1.7, -0.1)); for (const z of [-1.7, 1.8]) kit.add(drum(0.09, 0.09, 3.2, 5, true), '#7a4e30', on(x * wide, 1.7, z)); }
      if (k) for (let q = 0; q < 9; q++) kit.add(new THREE.BoxGeometry((wide * 2 + 1.4) / 9, 0.08, 5), q % 2 ? b : a, on((q - 4) * ((wide * 2 + 1.4) / 9), 3.3, 0.2, 0.12));
      else kit.add(new THREE.ConeGeometry(wide * 1.75, 2, 9, 1, true), (x, y) => blend('#a87a3c', '#f0cc7c', noise(x * 2, y * 4)), on(0, 4, 0)).add(new THREE.ConeGeometry(wide, 1.3, 8, 1, true), '#e8c070', on(0, 4.9, 0));
      for (let q = 0; q < 3; q++) kit.add(drum(0.24, 0.24, 0.12, 8), SHADES[(q * 2 + i + 70) % 7]![0], on(-1.3 + q * 1.3, 0.95, 2.6)).add(drum(0.05, 0.05, 0.9, 5, true), '#f4ead8', on(-1.3 + q * 1.3, 0.45, 2.6));
    } else if (k === 1 || k === 4) {
      const hull = shaped(new THREE.SphereGeometry(1, 12, 6, 0, 6.283, Math.PI / 2, Math.PI / 2), (v) => { const t = v.z; v.set(v.x * 0.95, v.y * 0.9 + 0.35 * t * t, t * 2.9); });
      kit.add(hull, (_x, y) => hue(y > -0.12 ? '#fff6e4' : y > -0.32 ? b : a), on(0, 0.75, 0)).add(new THREE.BoxGeometry(1.6, 0.1, 0.4), '#b07a4a', on(0, 0.68, 0.5)).add(new THREE.BoxGeometry(1.4, 0.1, 0.4), '#b07a4a', on(0, 0.72, -1.1));
      if (k === 4) kit.add(drum(0.06, 0.08, 5.4, 5, true), '#c89a64', on(0, 3.2, 0.3)).add(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, -2.6, 0, 4.4, 0], 3)), a, on(0, 1.3, 0.2));
    } else {
      for (const x of [-1, 1]) for (const z of [-1, 1]) kit.add(drum(0.09, 0.12, 3, 5, true), '#fff6e4', on(x * 1.1, 1.5, z * 1.1));
      kit.add(new THREE.BoxGeometry(3.2, 0.2, 3.2), '#e8c890', on(0, 2.9, 0)).add(new THREE.BoxGeometry(2.3, 1.7, 2.1), a, on(0, 3.8, -0.2)).add(new THREE.BoxGeometry(1.5, 0.8, 2.2), '#4a7a94', on(0, 4, -0.1)).add(new THREE.ConeGeometry(2.3, 0.9, 4).rotateY(Math.PI / 4), '#fff6e4', on(0, 5.1, -0.2)).add(new THREE.BoxGeometry(0.9, 0.08, 4), '#e8c890', on(0, 1.4, 2.9, 0.75));
    }
  }
  // Surf
  const white = hue('#fff'), foam = (o: number, wide: number) => g.strip(from, to, 3, (s) => {
    const e = g.road.edges(s)[1] + o + noise(s * 0.05, o) * 4 + noise(s * 0.3, 2) * 1.2, k = wide * (0.4 + noise(s * 0.12, o + 4)) * smooth(here.much(s), 0.7, 1), y = RIVER + 0.12 - g.road.y(s);
    return [[e, y], [e + k, y]];
  }, w.foam, { tint: () => white });
  group.add(foam(15.5, 2.6), foam(21, 1.6), foam(28, 1));
  if (kit.any) group.add(kit.mesh(w.solid));
  return more;
};

// ---- A desert

const BANDS = ['#a83c24', '#d8603a', '#f08c54', '#c84c2c', '#ffb47c', '#e07444', '#b04428', '#f49c64'];
/** The colour of the rock at a height: the same layers right across the country. */
const layer = (y: number, a: number) => { const q = y / 3.4 + 0.5 * noise(a * 0.7, y * 0.05) + 40, i = Math.floor(q); return blend(BANDS[i % 8]!, BANDS[(i + 1) % 8]!, smooth(q - i, 0.55, 1)).multiplyScalar(0.92 + 0.16 * noise(a * 2.4, y * 0.8)); };
/** A mesa, or a tower: a flat top, sheer sides in layers, and what's fallen at its foot. */
export function mesa(wide: number, high: number, seed: number, cols = 26, rows = 11) {
  const kit = new Kit(), shape = new THREE.CylinderGeometry(1, 1, 1, cols, rows, false);
  const g = shaped(shape, (v) => {
    const t = v.y + 0.5, a = Math.atan2(v.x, v.z), middle = Math.hypot(v.x, v.z) < 0.01, y = t * high;
    if (middle) return void v.set(0, t < 0.5 ? 0 : high + 0.5, 0);
    const [ca, sa] = [Math.cos(a), Math.sin(a)], big = 0.72 + 0.55 * fbm(ca * 1.5 + seed, sa * 1.5 + seed * 2, 3) + 0.13 * Math.abs(Math.sin(a * 5 + seed + noise(a, seed) * 3)), ledge = 0.1 * noise(Math.floor(y / 3.4) * 1.7 + seed, 3);
    const k = wide * big * (1 + 0.55 * (1 - t) ** 3.2 + ledge - 0.06 * smooth(t, 0.94, 1));
    v.set(sa * k, y + (t > 0.98 ? noise(a * 2, seed) * 1.6 : 0), ca * k);
  });
  kit.add(g, (x, y, z) => (y > high * 0.985 ? hue('#e88a54') : layer(y, Math.atan2(x, z) * 3 + seed)));
  return kit.merge();
}
const cacti: THREE.BufferGeometry[] = [];
function cactus(kind: number) {
  if (cacti[kind]) return cacti[kind]!;
  const kit = new Kit(), green = (x: number, y: number, z: number) => blend('#2f6b3c', '#7cb85c', 0.5 + 0.5 * Math.sin(Math.atan2(x, z) * 9) * 0.7 + noise(y, 2) * 0.2);
  const limb = (pts: [number, number][], a: number) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x, y))), end = pts.at(-1)!; kit.add(new THREE.TubeGeometry(c, 7, a, 8), green).add(new THREE.SphereGeometry(a, 8, 4, 0, 6.283, 0, 1.571), '#7cb85c', new THREE.Matrix4().makeTranslation(end[0], end[1], 0)); };
  if (kind === 3) { for (const [x, z, a] of [[0, 0, 0.75], [0.95, 0.3, 0.5], [-0.7, 0.55, 0.42]] as const) kit.add(new THREE.SphereGeometry(a, 10, 7).scale(1, 0.95, 1), green, new THREE.Matrix4().makeTranslation(x, a * 0.75, z)).add(new THREE.SphereGeometry(a * 0.22, 5, 4), '#ff6a9a', new THREE.Matrix4().makeTranslation(x, a * 1.68, z)); return (cacti[kind] = kit.merge()); }
  const tall = [6.2, 4.4, 7.4][kind]!;
  limb([[0, -0.3], [0.05, tall * 0.5], [0, tall]], 0.42);
  if (kind !== 1) limb([[0.2, tall * 0.38], [1.2, tall * 0.4], [1.45, tall * 0.52], [1.45, tall * 0.8]], 0.27);
  limb([[-0.2, tall * 0.5], [-1.05, tall * 0.52], [-1.3, tall * 0.62], [-1.3, tall * (kind === 2 ? 0.95 : 0.82)]], 0.25);
  if (kind === 2) limb([[0, tall * 0.62], [0, tall * 0.64], [0.7, tall * 0.7], [0.7, tall * 0.9]], 0.2);
  return (cacti[kind] = kit.merge());
}
const desert: Place = (g, site, w, _k, here) => {
  const { from, group } = site, r = seeded(from * 11 + 8), kit = new Kit(), at = setter(g), v = V();
  const land = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  const free = (s: number, d: number, by = 1) => here.much(s) > 0.6 && !g.road.apart(s, d, by);
  const edge = (s: number, side: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
  // Mesas by the road, and slim towers
  for (const [s0, i] of every(20, 40, site)) for (const side of [-1, 1]) {
    if (r() < 0.3) continue;
    const slim = r() < 0.32, wide = slim ? 5 + r() * 4 : 13 + r() * 17, high = slim ? 24 + r() * 20 : 18 + r() * 30, s = s0 + r() * 12, d = edge(s, side) + side * (wide * 1.75 + 9 + r() ** 1.5 * 60);
    if (!free(s, d, wide * 1.8 + 3) || here.much(s) < 0.8) continue;
    again(kit, mesa(wide, high, (i * 2 + side) * 1.37 + 90, slim ? 16 : 24, slim ? 9 : 10), at(s, d, land(s, d) - 2.5, r() * 6));
  }
  // An arch over the road, well clear of whatever's jumped
  for (const [s, i] of every(120, 330, site)) {
    if (here.much(s) < 0.95 || (here.meet && !here.both)) continue;
    const [lo, hi] = [edge(s, -1), edge(s, 1)], mid = (lo + hi) / 2, half = (hi - lo) / 2, seed = i * 3.1 + 50, heavy = i % 2 ? 1 : -1;
    // The opening's round, and as high as it has to be right across the lanes; the rock's worn thinnest off to one side
    const wide = half + 11, high = 15 / Math.sqrt(1 - ((half + 2.5) / wide) ** 2);
    const g1 = shaped(new THREE.CylinderGeometry(1, 1, 1, 22, 56, true), (q) => {
      const t = q.y + 0.5, a = Math.atan2(q.x, q.z), u = lerp(-0.24, Math.PI + 0.24, t), [cu, su] = [Math.cos(u), Math.sin(u)];
      const nl = Math.hypot(cu / wide, su / high), [nx, ny] = [cu / wide / nl, su / high / nl], foot = smooth(Math.abs(cu), 0.35, 1.02), side = cu * heavy;
      const thick = 2.3 + 1.1 * fbm(t * 4 + seed, 2, 2) + foot * (2.6 + (side > 0 ? 3.4 : 0.6)) + 0.9 * smooth(side, -0.2, 0.7), deep = thick * (1.25 + 0.5 * fbm(t * 3 + seed, 9, 2)) + foot * 1.6;
      // Round, a little squarer than a circle, and worn back in soft bands where the layers are weaker
      const [ca, sa] = [Math.cos(a), Math.sin(a)], soft = (v: number) => Math.sign(v) * Math.abs(v) ** 0.86, out = soft(ca), y0 = su * high + ny * thick;
      const worn = 1 - 0.09 * (0.5 + 0.5 * Math.sin((y0 + ny * out * thick) * 1.15 + 2.4 * noise(t * 5, seed))) - 0.16 * fbm(t * 9 + seed, ca * 1.1 + 4, 3) - 0.1 * fbm(sa * 1.6 + seed, t * 16, 2);
      const over = out * thick * (out > 0 ? worn * 1.16 : Math.min(worn, 1));
      q.set(cu * wide + nx * (thick + over), su * high + ny * (thick + over), soft(sa) * deep * worn + 3 * (fbm(t * 2.2 + seed, 5, 2) - 0.5));
    });
    kit.add(g1, (x, y, z) => layer(y + 1.6 * fbm(x * 0.07 + seed, z * 0.09, 2), x * 0.12 + seed), at(s, mid));
    // What's come off it, heaped about its feet
    for (let q = 0; q < 22; q++) {
      const f = q % 2 ? 1 : -1, big = 0.7 + r() ** 2 * (f === heavy ? 3.6 : 2.6), d = mid + f * (wide + 1 + big + r() * 11), t = s + (r() - 0.5) * 20;
      if (Math.abs(d - mid) - big > half + 3) kit.add(stone(big, q + i * 30, 0.45, 2), (_x, y) => blend('#a8432a', '#f0905c', smooth(y / big, -0.6, 0.8)), at(t, d, land(t, d) + big * 0.15, r() * 6));
    }
  }
  for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, s = from + r() * 48, d = edge(s, side) + side * (4 + r() ** 1.5 * 34); if (free(s, d, 2)) again(kit, cactus([0, 1, 2, 3, 0, 1, 3][Math.floor(r() * 7)]!), at(s, d, land(s, d) - 0.1, r() * 6.3, 0.75 + r() * 0.65), 0.85 + r() * 0.3); }
  for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, s = from + r() * 48, d = edge(s, side) + side * (2.8 + r() ** 1.4 * 26), z = 0.3 + r() ** 3 * 2.2; if (free(s, d, 2 + z)) kit.add(stone(z, i + from, 0.5, 1), (_x, y) => blend('#a8432a', '#f0905c', smooth(y / z, -0.6, 0.8)), at(s, d, land(s, d) + z * 0.2, r() * 6)); }
  // Scrub, all twigs
  for (let i = 0; i < 6; i++) { const side = i % 2 ? 1 : -1, s = from + r() * 48, d = edge(s, side) + side * (2.4 + r() * 12), z = 0.35 + r() * 0.45; if (free(s, d, 2)) { const m = at(s, d, land(s, d) + z * 0.1); for (let q = 0; q < 9; q++) { const a = r() * 6.3, u = r() * 1.2; kit.add(new THREE.ConeGeometry(0.07, 1, 3, 1, true), q % 3 ? '#c8a850' : '#8a8a44', m.clone().multiply(rod(V(), V(Math.cos(a) * Math.cos(u) * z * 1.6, Math.sin(u) * z * 1.8 + 0.1, Math.sin(a) * Math.cos(u) * z * 1.6)))); } } }
  if (kit.any) group.add(kit.mesh(w.solid));
  return nothing();
};

// ---- A road of stars

const starry: Place = (g, site, _w, k, here) => {
  const { from, to, group, glow } = site, r = seeded(from * 17 + 9), at = setter(g), lit = new Kit();
  const tall = (s: number) => here.rim(s) * smooth(here.much(s), 0.15, 0.65);
  if (Math.max(here.much(from), here.much(to)) > 0.02) for (const e of edges(g, site, here)) {
    // Bright along its edges, and nothing under it
    group.add(new THREE.Mesh(glowing(trim(g, e, [[0.5, 0], [0.62, 0.22], [0.86, 0.26], [1.02, 0.1], [1, -0.4], [0.2, -0.75], [-2, -0.95]], (s, i) => blend(i < 4 ? '#eef4ff' : '#8a7af0', '#ffc0ea', 0.5 + 0.5 * Math.sin(s * 0.03)).multiplyScalar(0.12 + 0.88 * tall(s)), 2, tall), 1.35), k.solid));
    for (let s = e.from + 3; s < e.to; s += 6) glow.pool((u, v) => g.place(s + v * 6, e.at(s) + e.side * (0.7 - u * 2.2), e.up(s) + 0.1), '#b8ccff', 0.26 * tall(s));
  }
  // Paper lanterns, let go into the sky
  for (let i = 0; i < 13; i++) {
    const s = from + r() * 48, side = i % 2 ? 1 : -1, d = side * (ROAD_HALF + 6 + r() ** 1.5 * 62) - (side < 0 ? Math.max(-ROAD_HALF - here.left(s), 0) : 0), y = -5 + r() ** 1.3 * 34, size = 0.8 + r() * 0.9;
    if (here.much(s) < 0.4 + r() * 0.5 || g.road.apart(s, d, 4)) continue;
    const m = at(s, d, y, r() * 3, size, (r() - 0.5) * 0.2, (r() - 0.5) * 0.2);
    lit.add(drum(0.95, 0.62, 2, 8, true), (_x, h) => blend('#ffe9a0', '#ff8a2c', smooth(h, -0.9, 0.7)), m).add(new THREE.SphereGeometry(0.95, 8, 3, 0, 6.283, 0, 1.571).scale(1, 0.35, 1), '#f07a24', m.clone().multiply(new THREE.Matrix4().makeTranslation(0, 1, 0)));
    glow.disc(g.place(s, d, y), 7.5 * size, '#ff9a3c', 0.4);
  }
  if (lit.any) group.add(new THREE.Mesh(glowing(lit.merge(), 1.2), k.solid));
  for (let i = 0; i < 34; i++) { const s = from + r() * 48; if (here.much(s) > r()) glow.disc(g.place(s, (r() - 0.5) * 70, -7 + r() * 34), 0.25 + r() ** 3 * 0.9, ['#ffffff', '#bfe0ff', '#ffd0f0'][i % 3]!, 0.9); }
  return nothing();
};

// ---- Islands in the sky

/** Metres from the start of one island to the next, and of nothing between them. */
const [AGAIN, GAP] = [144, 17];
const rocky: THREE.BufferGeometry[] = [];
/** A small one, about ten across: grass on a rock that tapers away under it. */
export function isle(kind: number, cols = 18) {
  if (rocky[kind]) return rocky[kind]!;
  const seed = kind * 4.3 + 2, kit = new Kit(), g = shaped(new THREE.CylinderGeometry(1, 1, 1, cols, 9, false), (v) => {
    const t = 0.5 - v.y, a = Math.atan2(v.x, v.z), middle = Math.hypot(v.x, v.z) < 0.01, [ca, sa] = [Math.cos(a), Math.sin(a)];
    if (middle) return void v.set(0, t > 0.5 ? -11 : 0.5, 0);
    const rim = 5 * (0.8 + 0.45 * fbm(ca * 1.4 + seed, sa * 1.4 + seed, 3)), k = t < 0.01 ? rim : rim * ((1 - t) ** 0.95 * 0.96 + 0.05) * (0.86 + 0.3 * noise(a * 2.4 + seed, t * 5));
    v.set(sa * k, t < 0.01 ? 0.1 : t < 0.12 ? -0.5 : -11 * t ** 1.05, ca * k);
  });
  kit.add(g, (x, y, z) => (y > -0.3 ? blend('#66b040', '#bce060', noise(x * 0.6, z * 0.6 + seed)) : blend('#7a5a64', '#d0a48c', noise(y * 0.9 + seed, Math.atan2(x, z) * 2.2)).lerp(hue('#8a86c0'), smooth(-y, 3, 11) * 0.5)));
  return (rocky[kind] = kit.merge());
}
const islands: Place = (g, site, w, _k, here) => {
  const { from, to, group } = site, r = seeded(from * 19 + 10), at = setter(g), kit = new Kit(), more = nothing(), v = V();
  const alone = here.meet && !here.both;
  if (Math.max(here.much(from), here.much(to)) > 0.45) {
    // It comes up as a bridge from the land before, and the first of them out of that
    const up = (s: number) => -1.6 * (1 - smooth(here.much(s), 0.42, 0.75));
    // How far into an island this is, and how big it is here
    const into = (s: number) => { const q = ((s % AGAIN) + AGAIN) % AGAIN; return Math.min(Math.min(q, AGAIN - q) - GAP / 2, (here.much(s) - 0.78) * 150); };
    const full = (s: number) => Math.sqrt(clamp(into(s) / 26, 0, 1) * (2 - clamp(into(s) / 26, 0, 1)));
    const bay = (s: number) => clamp((Math.round(s / 6) % 2 ? 1 : 0.86) * 1, 0, 1);
    const wide = (s: number, side: number) => 1.15 + full(s) * ((side < 0 && alone ? 2.4 : 4.6 + 6.5 * fbm(s * 0.045 + side * 9, 3, 3)) + 0.4 * bay(s)), deep = (s: number) => 0.5 + full(s) * (9 + 9 * fbm(s * 0.03, 7, 3));
    const E = (s: number, side: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
    const lines = 24, top = (s: number, side: number, t: number) => 0.02 + (into(s) > 0 ? 0.55 * smooth(t, 0, 0.5) * full(s) * (0.5 + noise(s * 0.2, side * 4 + t * 3)) : -0.1) - 0.35 * smooth(t, 0.86, 1) + up(s);
    for (const side of [-1, 1]) group.add(new THREE.Mesh(weave(g.place.bind(g), {
      rows: lines, cols: 5, at: (i, j) => { const s = from + i * 2, t = j / 5; return [s, E(s, side) + side * lerp(0.9, wide(s, side), t), top(s, side, t)]; },
      tone: (s, d) => blend('#62ae3e', '#c0e264', fbm(s * 0.16, d * 0.16, 3) * 1.5 - 0.25).lerp(hue('#e8c4a0'), into(s) < 1 ? 0.6 : 0),
    }), w.solid));
    group.add(new THREE.Mesh(weave(g.place.bind(g), {
      rows: lines, cols: 16, to: (s) => g.place(s, 0, -400),
      at: (i, j) => {
        const s = from + i * 2, u = (j / 16) * 2 - 1, side = u < 0 ? -1 : 1, a = Math.abs(u), rim = E(s, side) + side * wide(s, side), mid = (E(s, -1) + E(s, 1)) / 2, k = a ** 0.75;
        const rough = 0.8 + 0.4 * noise(s * 0.21, j * 0.7);
        return [s, lerp(mid, rim, k), a > 0.99 ? top(s, side, 1) : up(s) - 0.6 - deep(s) * (1 - a ** 2.2) * rough];
      },
      tone: (s, d, y) => blend('#80606a', '#d8ac92', noise(s * 0.18 + y * 0.35, d * 0.3)).lerp(hue('#8c88c4'), smooth(-y, 4, 16) * 0.55),
    }), w.solid));
    // Rails where it's a bridge, and stones along the rest
    for (const side of [-1, 1]) for (let s = from; s < to; s += 2) {
      const d = E(s, side) + side * 0.95;
      if (into(s + 1) < 0) {
        if (here.much(s + 1) < 0.42) continue;
        kit.add(new THREE.BoxGeometry(0.22, 1.3, 0.22), '#b0683c', at(s + 1, d, 0.55 + up(s + 1)));
        for (const y of [0.6, 1.08]) kit.add(new THREE.BoxGeometry(0.14, 0.14, 2.06), '#d08a50', at(s + 1, d, y + up(s + 1)));
      } else if (r() < 0.62) { const z = 0.28 + r() ** 2 * 0.55; kit.add(stone(z, s, 0.4, 1), (_x, y) => blend('#a49aa0', '#f4ece0', smooth(y / z, -0.5, 0.7)), at(s + r(), d + side * (0.5 + r() * 0.6), top(s, side, 0.2) + z * 0.25, r() * 6)); }
    }
    if (into(from) < 1 || into(to) < 1) for (const d of [-4, 0, 4]) for (let s = from; s < to; s += 4) if (into(s + 2) < 3) kit.add(new THREE.BoxGeometry(0.6, 0.7, 4.1), '#a86a40', at(s + 2, d, -0.55 + up(s + 2)));
    // Blossom over the edge
    for (const side of [-1, 1]) for (let i = 0; i < 9; i++) {
      const s = from + r() * 48, room = wide(s, side);
      if (room < 5.5) continue;
      const t = 0.45 + r() * 0.42, y = top(s, side, t);
      g.place(s, E(s, side) + side * room * t, y - 0.2, v);
      if (i < 4) more.near.push(tree(v, 0.6 + r() * 0.5, r() * 7));
      else more.bush.push(tree(v, 0.35 + r() * 0.4, r() * 7));
    }
    // The other road's a ledge of its own
    if (alone) for (const e of edges(g, site, here).slice(2)) group.add(new THREE.Mesh(trim(g, e, [[0.9, -0.02], [1.6, 0.3], [2.1, 0.05], [1.7, -1], [-1.4, -2.6], [-4.2, -3.2]], (_s, i) => hue(i < 3 ? '#86c04c' : '#a8848a'), 2, (s) => 1 + up(s) / 1.6), w.solid));
  }
  // Others off to the sides, some with water falling from them
  for (const [s0, i] of every(12, 31, site)) for (const side of [-1, 1]) {
    const s = s0 + r() * 16, big = 1 + r() ** 1.5 * 2.6, d = side * (24 + big * 6 + r() ** 1.3 * 70) - (side < 0 ? OTHER + (here.meet ? 12 : 0) : 0), y = -9 + r() * 34 + big, turn = r() * 6.3;
    if (r() < 0.4 || here.much(s) < 0.75 || g.road.apart(s, d, big * 7 + 4)) continue;
    again(kit, isle(Math.floor(r() * 4)), at(s, d, y, turn, V(big, big * (0.75 + r() * 0.5), big)));
    for (let q = 0; q < 2 + big * 1.6; q++) { const [a, o] = [r() * 6.3, r() * 3 * big]; g.place(s + Math.cos(a) * o, d + Math.sin(a) * o, y + 0.1, v); more.far.push(tree(v, (0.5 + r() * 0.4) * Math.min(big, 1.8), r() * 7)); }
    if (i % 2 === 0) {
      // Over the edge nearest the road, thinning to nothing on the way down
      const long = 26 + r() * 22, wide1 = 0.8 + big * 0.5, rows = 12, pos: number[] = [], flow: number[] = [], idx: number[] = [], e = d - side * big * 3.9;
      for (let a = 0; a <= rows; a++) for (const u of [0, 0.5, 1]) { const t = a / rows; g.place(s + (u - 0.5) * wide1 * 2 * (1 + t * 0.7), e - side * (1.6 * Math.sqrt(t) + 0.4), y + 0.15 - t * long, v).toArray(pos, pos.length); flow.push(u, u * wide1 * 2 + i * 7, t * long, Math.max(0.05, t * 0.8)); }
      for (let a = 0; a < rows; a++) for (const u of [0, 1]) { const q = a * 3 + u; idx.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); }
      const water = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setAttribute('flow', new THREE.Float32BufferAttribute(flow, 4));
      water.setIndex(idx);
      group.add(new THREE.Mesh(water, w.water));
    }
  }
  if (kit.any) group.add(kit.mesh(w.solid));
  return more;
};

export const OPEN: Partial<Record<Region, Place>> = { flowers, palm: palmy, desert, star: starry, islands };
