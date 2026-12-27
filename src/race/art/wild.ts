import * as THREE from 'three';
import { ROAD_HALF } from '../game';
import type { Region } from '../journey';
import { daylight } from './air';
import { bake, blend, FLOW, glowing, hue, weave } from './baked';
import { every, setter, shaped, type Extra } from './halls';
import { clamp, fbm, Kit, lerp, noise, seeded, smooth } from './kit';
import { again, palm } from './open';
import { MAPLES, type Plant } from './plants';
import { drum, rod, type Place } from './streets';
import { RIVER } from './vista';
import type { Lay } from './world';

/** Wild country: a road of ice between a glacier and a frozen sea, and one through a jungle. */

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const nothing = (): Extra => ({ near: [], far: [], bush: [] });
const plant = (v: THREE.Vector3, size: number, turn: number): Plant => ({ x: v.x, y: v.y, z: v.z, size, turn, tones: MAPLES[0]! });
const tree = (kit: Kit, pts: THREE.Vector3[], a: number, b: number, color: Parameters<Kit['add']>[1], n = 8, rows = 16, m?: THREE.Matrix4) => {
  // A limb: a tube that thins along its length
  const c = new THREE.CatmullRomCurve3(pts), g = new THREE.TubeGeometry(c, rows, 1, n), p = g.attributes.position!, v = V(), mid = V();
  for (let i = 0; i < p.count; i++) { const t = Math.floor(i / (n + 1)) / rows; c.getPointAt(t, mid); v.fromBufferAttribute(p, i).sub(mid); const k = lerp(a, b, t) * (0.85 + 0.3 * noise(i % (n + 1) * 1.7, t * 7 + a * 9)); v.multiplyScalar(k).add(mid); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  kit.add(g, color, m);
};

/** Birds in their hundreds, each a copy: see `fish` in baked.ts. Ones that fly go round so far out from where they're put,
 * starting from the way they face, and ones that don't stand there. */
const flock = (shape: THREE.BufferGeometry, material: THREE.Material, list: { at: THREE.Matrix4; c: string }[], wide = 0) => {
  const many = new THREE.InstancedMesh(shape, material, list.length);
  list.forEach((b, i) => { many.setMatrixAt(i, b.at); many.setColorAt(i, hue(b.c)); });
  many.computeBoundingSphere();
  many.boundingSphere!.radius += wide + 3;
  return many;
};
const bird = (kit: Kit, wide: number, kind: 2 | 3) => {
  const g = kit.merge(), n = g.attributes.position!.count, body = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) body.set([0, wide, kind], i * 3);
  return glowing(g.setAttribute('body', new THREE.BufferAttribute(body, 3)), 1);
};

// ---- Ice

const tops = (x: number, z: number) => 15 + 20 * smooth(fbm(x * 0.013 + 5, z * 0.013, 3), 0.25, 0.75);
/** How far a crack in the ice closes in from the right. */
const pinch = (s: number) => { const q = ((s % 620) + 620) % 620; return smooth(q, 250, 300) * (1 - smooth(q, 420, 470)); };
const SHEET = 0.9;
/** Which way the road's going, as a colour, for ice to know what's in it. */
export const heading = (h: number) => new THREE.Color(Math.sqrt((Math.cos(h) + 1) / 2), Math.sqrt((Math.sin(h) + 1) / 2), 0);
export const iceLay: Lay = ({ out, side, base, fine, x, z, wall }) => {
  if (side < 0) return base + 0.08 + smooth(out, 0.5, 6) * 0.7 + fine * Math.min(out, 5) * 0.25 + (tops(x, z) - 3) * smooth(out, 15, 25) * wall + Math.max(out - 26, 0) * 0.3;
  const sheet = RIVER + SHEET - 0.1 + 0.55 * smooth(fbm(x * 0.05, z * 0.05, 3), 0.55, 0.75);
  return lerp(base + 0.05 + fine * Math.min(out, 4) * 0.25, sheet, smooth(out, 1, 17));
};
const facets = (size: number, seed: number, rough: number, squash: number) => shaped(new THREE.IcosahedronGeometry(size, 2), (v) => {
  const [x, y, z] = [v.x / size, v.y / size, v.z / size], k = 1 + rough * ((noise(x * 1.7 + seed, z * 1.7 + y + seed * 2) - 0.5) * 1.7 + (noise(x * 4 + seed, z * 4 - y * 3) - 0.5) * 0.8);
  v.multiplyScalar(k); v.y *= squash;
}, false);
const berg = (y: number, high: number) => blend(blend('#1f86d4', '#7ddcf8', smooth(y / high, -0.1, 0.45)), '#f6fcff', smooth(y / high, 0.35, 0.75));
let waddler: THREE.BufferGeometry | null = null;
function penguin() {
  if (waddler) return waddler;
  const k = new Kit(), at = (x: number, y: number, z: number, lean = 0) => new THREE.Matrix4().makeRotationZ(lean).setPosition(x, y, z);
  k.add(new THREE.SphereGeometry(0.5, 12, 10).scale(0.62, 1.08, 0.6), (x, y, z) => (z > 0.08 && Math.abs(x) < 0.25 && y < 0.36 ? hue('#ffffff') : hue('#1e2a48')), at(0, 0.56, 0));
  k.add(new THREE.SphereGeometry(0.23, 10, 8), (x, y, z) => (z > 0.05 && Math.abs(x) > 0.07 && y < 0.1 ? hue('#ffd25a') : hue('#1a2440')), at(0, 1.18, 0.02)).add(new THREE.ConeGeometry(0.055, 0.24, 5).rotateX(Math.PI / 2), '#ff9a3a', at(0, 1.16, 0.32));
  for (const s of [-1, 1]) k.add(new THREE.SphereGeometry(0.3, 6, 6).scale(0.2, 1.05, 0.5), '#1a2440', at(s * 0.34, 0.62, 0, s * 0.35)).add(new THREE.SphereGeometry(0.12, 6, 4).scale(1, 0.4, 1.7), '#ff9a3a', at(s * 0.14, 0.04, 0.14));
  return (waddler = bird(k, 0, 3));
}
/** A ship that never got out. */
let wreck: THREE.BufferGeometry | null = null;
function ship() {
  if (wreck) return wreck;
  const k = new Kit(), L = 15, plank = (x: number, y: number, z: number) => (y > 2.4 ? blend('#e8f6ff', '#ffffff', 0.5) : blend('#4a2c24', '#94603f', 0.25 + 0.75 * noise(z * 0.7, Math.floor(y * 2.2) * 3.1)).multiplyScalar(y > 1.3 && y < 1.75 ? 1.6 : 1));
  k.add(shaped(new THREE.CylinderGeometry(1, 1, 1, 26, 22, true, 0, Math.PI), (v) => {
    const t = v.y * 2, a = Math.atan2(v.x, v.z), wide = 4.1 * Math.max(1 - Math.abs(t) ** (t > 0 ? 2.4 : 5), 0.02) ** 0.62 + (t < -0.9 ? 1.4 : 0), sheer = 0.6 + 1.9 * t * t;
    v.set(Math.cos(a) * wide, 2.6 + sheer - Math.sin(a) * 5.4, -t * L);
  }), plank);
  k.add(shaped(new THREE.PlaneGeometry(1, 1, 8, 20).rotateX(-Math.PI / 2), (v) => { const t = -v.z * 2, w = 3.9 * Math.max(1 - Math.abs(t) ** (t > 0 ? 2.4 : 5), 0.02) ** 0.62; v.set(v.x * 2 * w, 2.1 + 0.6 + 1.9 * t * t - 0.5, v.z * 2 * L); }), '#f2faff');
  k.box(6.6, 2.6, 5, 0, 5.1, 11.5, '#6a4030').box(6.9, 0.4, 5.4, 0, 6.5, 11.5, '#f6fcff').box(2.8, 1.7, 3.2, 0, 3.6, 3, '#7a4c36').box(3.1, 0.35, 3.5, 0, 4.6, 3, '#f6fcff');
  for (let i = -2; i <= 2; i++) k.box(0.8, 0.9, 0.2, i * 1.25, 5.2, 14.1, '#ffcf70');
  for (const [z, h] of [[-8, 19], [-0.5, 23], [7.6, 16]] as const) {
    k.add(drum(0.16, 0.34, h, 7), '#6e4634', new THREE.Matrix4().makeTranslation(0, h / 2 + 2, z));
    for (const [f, w] of [[0.42, 6.4], [0.66, 5], [0.87, 3.4]] as const) {
      const y = 2 + h * f; k.add(drum(0.13, 0.13, w * 2, 6), '#5e3a2c', new THREE.Matrix4().makeRotationZ(Math.PI / 2 + 0.05 * (z % 2)).setPosition(0, y, z - 0.3));
      // Sails, torn, stiff with frost
      k.add(shaped(new THREE.PlaneGeometry(1, 1, 12, 7), (v) => { const u = v.x + 0.5, t = 0.5 - v.y, long = h * 0.17 * (0.45 + 0.75 * noise(u * 5 + z, f * 9)); v.set(v.x * w * 1.8, y - 0.1 - t * long, z - 0.45 - 0.9 * Math.sin(t * 2.6) * Math.sin(u * 3.14)); }), (_x, yy) => blend('#b8d4e8', '#fff8ea', smooth(yy, y - 3.4, y)));
      k.add(drum(0.06, 0.2, 0.25, 5), '#fff', new THREE.Matrix4().makeTranslation(0, y + 0.2, z - 0.3));
    }
    for (const s of [-1, 1]) for (const e of [-1.6, 0, 1.6]) k.add(drum(0.035, 0.035, 1, 4), '#4a3a3c', rod(V(0, 2 + h * 0.7, z), V(s * 3.7, 4, z + e)));
  }
  k.add(drum(0.12, 0.26, 9, 6), '#6e4634', rod(V(0, 4.8, -14), V(0, 8.6, -22)));
  k.add(drum(0.04, 0.04, 1, 4), '#4a3a3c', rod(V(0, 8.4, -21.5), V(0, 19, -8)));
  return (wreck = k.merge());
}
const ice: Place = (g, site, w, k, here) => {
  const sky = daylight('ice'), shining = (n: THREE.Vector3) => sky(n).clone().multiplyScalar(0.95);
  const { from, to, group, glow } = site, r = seeded(from * 7 + 3), at = setter(g), kit = new Kit(), v = V();
  const land = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  const edge = (s: number, side: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
  // The glacier's face, split by cracks, and its other side where the road goes through one
  for (const side of [-1, 1]) {
    const much = (s: number) => (side < 0 ? here.wall(s) : pinch(s)) * here.much(s);
    if (Math.max(much(from), much(from + 24), much(to)) < 0.02) continue;
    const COLS = 20, UP = 13;
    group.add(new THREE.Mesh(bake(weave(g.place.bind(g), {
      rows: 60, cols: COLS, to: (s: number) => g.place(s, 0, 9),
      at: (i, j) => {
        const s = from + i * 0.8, q = s / 12 + 2.6 * noise(s * 0.04, side * 5), f = Math.abs(q - Math.floor(q) - 0.5) * 2, id = Math.floor(q);
        const out0 = side < 0 ? 8.5 - 2.5 * pinch(s) : 6.2, e = edge(s, side);
        g.place(s, e + side * 20, 0, v);
        const high = ((side < 0 ? tops(v.x, -v.z) : 20 + 8 * noise(s * 0.05, 4)) + 7 * (noise(id * 3.7, side * 2.2) - 0.4)) * smooth(much(s), 0, 0.85) + (side > 0 ? -1 : 0);
        const t = Math.min(j / UP, 1), back = Math.max(j - UP, 0) / (COLS - UP), y = t * high;
        const crack = (2 + 5 * noise(Math.round(q) * 5.1, side * 3)) * smooth(f, 0.62, 1) ** 1.3 * smooth(t, 0, 0.12), slab = 2.6 * noise(id * 7.7, 3) * smooth(t, 0, 0.1) + 1.9 * noise(Math.floor(y / 3.1 + id * 0.37) * 1.9, id * 2.3 + side) * smooth(t, 0.05, 0.2);
        const out = out0 + 3 * fbm(s * 0.03, side * 3, 2) + crack + slab + high * 0.12 * t + back * (side < 0 ? 15 : 24);
        return [s, e + side * out, j ? y + back * (side < 0 ? 2.5 : -34 * back) - crack * 0.5 * t : land(s, e + side * out) - 0.8] as const;
      },
      tone: (s, _d, y, n, _i, j) => {
        const q = s / 12 + 2.6 * noise(s * 0.04, side * 5), f = Math.abs(q - Math.floor(q) - 0.5) * 2, band = 0.5 + 0.5 * Math.sin(y * 1.9 + 4 * fbm(s * 0.04, y * 0.12, 2));
        const c = blend('#1a86dc', '#a4f0fc', 0.2 + smooth(y, 0, 24) * 0.45 + 0.28 * band + 0.5 * (noise(Math.floor(q) * 3.3, Math.floor(y / 6 + q) * 2.1) - 0.5) + 0.3 * (noise(s * 0.6, y * 0.5) - 0.5));
        c.lerp(hue('#0c4cb4'), smooth(f, 0.55, 0.95) * 0.85 * (1 - smooth(j, 12, 14)));
        return c.lerp(hue('#fbfeff'), Math.max(smooth(n.y, 0.35, 0.75), smooth(j, 11, 13) * 0.9, (1 - smooth(y, 0.2, 1.8)) * 0.7));
      },
      flow: (s, _d, y, _i, j) => [0, s, Math.max(smooth(j, 11.5, 13), (1 - smooth(y, 0.2, 1.6)) * 0.8), FLOW.glacier] as const,
    }), [], shining, 0.3), k.flow));
    // Light deep in the cracks
    for (let i = 0; i < 7; i++) { const s = from + r() * 48; if (much(s) > 0.6) glow.disc(g.place(s, edge(s, side) + side * (10 + r() * 3), 2 + r() * 10), 9 + r() * 8, '#3fc8ff', 0.13); }
  }
  group.add(new THREE.Mesh(weave(g.place.bind(g), {
    rows: 24, cols: 30, to: (s: number) => g.place(s, 20, 60),
    at: (i, j) => { const s = from + i * 2; return [s, edge(s, 1) + 3 + (j / 30) ** 1.5 * 150, RIVER + SHEET + 0.12 - g.road.y(s)]; },
    tone: (s) => heading(g.road.at(s).h), flow: (s, d) => { g.place(s, d, 0, v); const o = d - edge(s, 1); return [d + (1 - here.wall(s)) * 200, s, clamp((1.05 - 1.5 * smooth(fbm(v.x * 0.035 + 2, v.z * 0.035, 3), 0.5, 0.68)) * smooth(o, 5, 15) * here.much(s) * (1 - smooth(o, 125, 150)), 0, 1), FLOW.ice]; },
  }), k.veil));
  // What's fallen from it
  for (let i = 0; i < 26; i++) { const side = r() < 0.62 ? -1 : 1, z = 0.3 + r() ** 3 * 2, s = from + r() * 48, d = edge(s, side) + side * (2.6 + z + r() * (side < 0 ? 4.5 : 11)); if (here.much(s) > 0.6 && !g.road.apart(s, d, z + 1)) kit.add(facets(z, i + from, 0.4, 0.85), (_x, y) => berg(y + z * 0.4, z * 1.5), at(s, d, land(s, d) + z * 0.25, r() * 6)); }
  // Plates of it, pushed up along the shore and further out
  for (let i = 0; i < 30; i++) {
    const s = from + r() * 48, near = i < 13, d = edge(s, 1) + (near ? 9 + r() * 9 : 24 + r() ** 1.5 * 90), big = (near ? 1.2 : 2.2) + r() * 2.6;
    if (here.much(s) < 0.6 || (pinch(s) > 0.03 && near)) continue;
    const plate = shaped(new THREE.CylinderGeometry(big, big * 0.94, 0.45 + r() * 0.35, 6).toNonIndexed(), (p) => { const a = Math.atan2(p.x, p.z); const k = 0.7 + 0.6 * noise(a * 1.3 + i, from); p.x *= k; p.z *= k; }, false);
    kit.add(plate, (_x, y) => (y > 0.15 ? hue('#f4fcff') : hue('#4fc0f0')), at(s, d, land(s, d) + big * 0.18, r() * 6.3, 1, (r() - 0.5) * 1.3, (r() - 0.5) * 0.9));
  }
  for (const [s, i] of every(10, 34, site)) {
    const z = 7 + r() ** 2 * 15, d = edge(s, 1) + 62 + r() * 130;
    if (here.much(s) < 0.8) continue;
    kit.add(facets(z, i * 1.7 + 30, 0.55, 0.95 + r() * 0.7), (_x, y) => berg(y + z * 0.15, z * 1.25), at(s, d, RIVER - g.road.y(s) + z * 0.25, r() * 6));
  }
  const penguins: Parameters<typeof flock>[2] = [];
  for (const [s, i] of every(70, 47, site)) {
    const side = i % 3 ? 1 : -1, n = 4 + Math.floor(r() * 6);
    if (here.much(s) < 0.9 || (pinch(s) > 0.02 && side > 0) || g.road.apart(s, edge(s, side) + side * 4, 5)) continue;
    for (let q = 0; q < n; q++) { const t = s + (r() - 0.5) * 7, d = edge(t, side) + side * (2.6 + r() * (side < 0 ? 3 : 5)); penguins.push({ c: '#a8ccf4', at: at(t, d, land(t, d) - 0.02, side * -0.5 + (r() - 0.5) * 1.8, r() < 0.25 ? 0.7 : 1.05 + r() * 0.2, 0, (r() - 0.5) * 0.16) }); }
  }
  for (const [s] of every(150, 620, site)) { const d = edge(s, 1) + 30; if (here.much(s) > 0.8) { again(kit, ship(), at(s, d, RIVER - g.road.y(s) + 1.4, 0.55, 1.12, 0.05, -0.16)); for (let q = 0; q < 4; q++) glow.disc(g.place(s - 8 + q, d - 5 + q * 1.4, RIVER - g.road.y(s) + 6.5), 4, '#ffb858', 0.35); } }
  if (penguins.length) group.add(flock(penguin(), k.fish, penguins));
  if (kit.any) group.add(kit.mesh(w.solid));
  for (let i = 0; i < 26; i++) glow.disc(g.place(from + r() * 48, (i % 2 ? 1 : -1) * (8 + r() * 14), 0.8 + r() * 11), 0.1 + r() * 0.12, '#e8fbff', 0.7);
  return nothing();
};

// ---- Jungle

export const jungleLay: Lay = ({ h, out, side, base, n, fine }) => (side < 0
  ? lerp(base + 0.1 + smooth(out, 0, 4) * 0.4 + out * (0.06 + n * 0.16) + fine * Math.min(out, 4) * 0.5, Math.max(h, base + 6), smooth(out, 22, 44))
  : lerp(base + 0.05 + out * 0.03 + fine * Math.min(out, 4) * 0.5, Math.min(h, base + 3), smooth(out, 26, 50)));
const BARK = (y: number, a: number) => blend(blend('#5a4334', '#a88462', 0.5 + 0.5 * Math.sin(a * 5 + y * 0.12)), '#5f9a3c', smooth(noise(a * 1.3 + 2, y * 0.2), 0.5, 0.75) * 0.75 * (1 - smooth(y, 1, 16)) + (1 - smooth(y, 0, 2)) * 0.4);
const giants: THREE.BufferGeometry[] = [];
/** A tree of the high forest: fins at its foot, bare for most of its height, and arms that hold up the roof. */
function giant(kind: number) {
  if (giants[kind]) return giants[kind]!;
  const kit = new Kit(), r = seeded(kind * 13 + 3), tall = [21, 25, 18][kind]!, fins = [5, 6, 4][kind]!, wide = [1.0, 1.25, 0.8][kind]!;
  kit.add(shaped(new THREE.CylinderGeometry(1, 1, 1, 15, 6, true), (v) => {
    const t = (v.y + 0.5) ** 1.5, a = Math.atan2(v.x, v.z), y = t * tall, fin = Math.max(Math.cos(a * fins + kind + 0.4 * Math.sin(a)), 0) ** 3;
    const k = wide * (1 - 0.45 * t) + 3.1 * fin * Math.exp(-y / 1.9) + 0.35 * Math.exp(-y / 3) + (t > 0.9 ? 0.2 : 0);
    v.set(Math.sin(a) * k + 0.8 * Math.sin(t * 2.4 + kind), y - 0.4, Math.cos(a) * k + 0.6 * Math.sin(t * 3 + 1));
  }), (x, y, z) => BARK(y, Math.atan2(x, z)));
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + r(), l = 2.6 + r() * 2, x = 0.8 * Math.sin(2.4 + kind), z = 0.6 * Math.sin(4); tree(kit, [V(x, tall * (0.72 + (i % 3) * 0.08), z), V(x + Math.cos(a) * l * 0.45, tall * 0.9 + 0.5, z + Math.sin(a) * l * 0.45), V(x + Math.cos(a) * l, tall * 0.95 + r() * 0.8, z + Math.sin(a) * l)], wide * 0.42, 0.1, (_x, y) => BARK(y, i), 5, 3); }
  return (giants[kind] = kit.merge());
}
/** How high the way through the great tree is, so far to one side. */
const WAY = [ROAD_HALF + 1.7, 18.4] as const;
const arch = (x: number) => WAY[1] * Math.max(1 - (Math.abs(x) / WAY[0]) ** 2.3, 0) ** 0.62;
let old: THREE.BufferGeometry | null = null;
/** A tree so old that the road goes between its roots. It's one skin over everything, so where they come together they
 * swell into each other as wood does, and nothing's seen to be joined. */
function ancient() {
  if (old) return old;
  const r = seeded(77), limbs: number[][] = [];
  const limb = (pts: readonly (readonly [number, number, number, number])[]) => pts.forEach((b, i) => { const a = pts[i - 1]; if (a) limbs.push([a[0], a[1], a[2], b[0] - a[0], b[1] - a[1], b[2] - a[2], a[3], b[3] - a[3], (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2]); });
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const u = i / 5 - 0.5, x = side * (ROAD_HALF + 5.6 + r() * 3.5 + Math.abs(u) * 2.5), z = u * 15 + (r() - 0.5) * 2;
    limb([[x + side * 2.2, -4, z * 1.35, 1.1], [x, 1, z, 1], [side * (ROAD_HALF + 3.6 + r() * 1.2), 7.5 + r() * 1.5, z * 0.55, 1.05], [side * (6 + r()), 15 + r() * 2, z * 0.36, 1.2], [side * (2.6 + r() * 0.8), 22.5 + r() * 2, z * 0.2, 1.3], [side * (1.1 + r() * 0.5), 31, u * 2.2, 1.2], [side * 1.2, 40, u * 2, 1]]);
  }
  limb([[0.5, 23, 0, 1.6], [0, 30, 0.3, 1.9], [0.5, 40, 0, 1.6]]);
  const SOFT = 0.95;
  const field = (x: number, y: number, z: number) => {
    let sum = 0;
    for (const l of limbs) {
      const [px, py, pz] = [x - l[0]!, y - l[1]!, z - l[2]!], t = clamp((px * l[3]! + py * l[4]! + pz * l[5]!) / l[8]!, 0, 1);
      const far = Math.hypot(px - l[3]! * t, py - l[4]! * t, pz - l[5]! * t) - l[6]! - l[7]! * t;
      if (far < 7) sum += Math.exp(-far / SOFT);
    }
    // Furrows up and down the bark
    const wood = (sum ? -SOFT * Math.log(sum) : 7) + 0.75 * (noise(x * 0.8 + z * 0.45 + y * 0.05, z * 0.8 - x * 0.45 + y * 0.09) - 0.5) + 0.3 * (noise(x * 2.1 + y * 0.1, z * 2.1 + 7) - 0.5);
    // And the way through, worn smooth
    const open = Math.max(1 - ((Math.abs(x) / WAY[0]) ** 2.3 + (Math.max(y, 0) / WAY[1]) ** 1.61), -1) * 7;
    const k = clamp(0.5 + (wood - open) / 2.4, 0, 1);
    return lerp(open, wood, k) + 0.6 * k * (1 - k) * 2;
  };
  const g = skin(field, [-19, -2.4, -13], [19, 39, 13], 0.62);
  const kit = new Kit().add(g, (x, y, z) => BARK(y, x * 0.5 + z).multiplyScalar(0.98 + 0.3 * noise(x * 0.8 + z * 0.45 + y * 0.05, z * 0.8 - x * 0.45 + y * 0.09)));
  return (old = kit.merge());
}
/** The skin of a solid that's wherever `field` is below nothing: one corner to every cell it passes through, put in the
 * middle of where it does. */
function skin(field: (x: number, y: number, z: number) => number, lo: readonly number[], hi: readonly number[], step: number) {
  const [nx, ny, nz] = [0, 1, 2].map((k) => Math.ceil((hi[k]! - lo[k]!) / step) + 1) as [number, number, number];
  const at = (i: number, j: number, k: number) => (i * ny + j) * nz + k, value = new Float32Array(nx * ny * nz), corner = new Int32Array(nx * ny * nz).fill(-1);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) value[at(i, j, k)] = field(lo[0]! + i * step, lo[1]! + j * step, lo[2]! + k * step);
  const pos: number[] = [], index: number[] = [], steps = [[1, 0, 0], [0, 1, 0], [0, 0, 1]] as const;
  for (let i = 0; i + 1 < nx; i++) for (let j = 0; j + 1 < ny; j++) for (let k = 0; k + 1 < nz; k++) {
    let [x, y, z, n] = [0, 0, 0, 0];
    for (let c = 0; c < 8; c++) for (let e = 0; e < 3; e++) {
      if (c & (1 << e)) continue;
      const [a, b, d] = [c & 1, (c >> 1) & 1, (c >> 2) & 1], [p, q, o] = steps[e]!;
      const [f, h] = [value[at(i + a, j + b, k + d)]!, value[at(i + a + p, j + b + q, k + d + o)]!];
      if (f < 0 === h < 0) continue;
      const t = f / (f - h);
      [x, y, z, n] = [x + a + p * t, y + b + q * t, z + d + o * t, n + 1];
    }
    if (!n) continue;
    corner[at(i, j, k)] = pos.length / 3;
    pos.push(lo[0]! + (i + x / n) * step, lo[1]! + (j + y / n) * step, lo[2]! + (k + z / n) * step);
  }
  // A face across every edge that goes from inside to out
  for (let i = 1; i + 1 < nx; i++) for (let j = 1; j + 1 < ny; j++) for (let k = 1; k + 1 < nz; k++) for (let e = 0; e < 3; e++) {
    const [p, q, o] = steps[e]!, inside = value[at(i, j, k)]! < 0;
    if (inside === value[at(i + p, j + q, k + o)]! < 0) continue;
    const [[a, b, c], [d, f, h]] = [steps[(e + 1) % 3]!, steps[(e + 2) % 3]!];
    const [w, x, y, z] = [corner[at(i, j, k)]!, corner[at(i - a, j - b, k - c)]!, corner[at(i - a - d, j - b - f, k - c - h)]!, corner[at(i - d, j - f, k - h)]!];
    if (Math.min(w, x, y, z) < 0) continue;
    if (inside) index.push(w, x, y, w, y, z);
    else index.push(w, y, x, w, z, y);
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
const leafy: THREE.BufferGeometry[] = [];
/** Big soft leaves on stalks: broad ones cut into fingers, long ones like a banana's, and a fern. */
function broad(kind: number) {
  if (leafy[kind]) return leafy[kind]!;
  const kit = new Kit(), r = seeded(kind * 7 + 1), n = [9, 8, 13][kind]!, [dark, lit] = [['#0b5638', '#4fae48'], ['#1c7436', '#a4d850'], ['#12643a', '#74c048']][kind]!;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + r() * 0.5, tall = [1.5, 3, 0.5][kind]! * (0.6 + r() * 0.7), out = [0.8, 0.5, 0.15][kind]!, long = [1.5, 2.9, 1.9][kind]! * (0.8 + r() * 0.4), wide = [0.72, 0.42, 0.24][kind]!, [ca, sa] = [Math.cos(a), Math.sin(a)], rows = 4;
    const pos: number[] = [], idx: number[] = [];
    for (let q = 0; q <= rows; q++) {
      const t = q / rows, x = out + long * (kind === 1 ? Math.sin(t * 1.25) * 0.85 : t * 0.92), y = tall + long * ([0.32, 0.62, 0.7][kind]! * t - [0.62, 0.95, 0.95][kind]! * t * t);
      const half = long * wide * (kind === 0 ? Math.sin(Math.min(t * 3.3 + 0.35, 1.57)) * Math.sqrt(1 - t ** 2.2) : Math.sin(Math.min(t * 3.6 + 0.15, 1.57)) * (1 - t ** 3)) * (kind !== 1 && q % 2 ? (kind ? 0.45 : 0.62) : 1) + 0.01;
      for (const s of [-1, 0, 1]) pos.push(ca * x - sa * s * half, y - Math.abs(s) * half * 0.3 + (s ? 0 : -0.05), sa * x + ca * s * half);
      if (q) for (const s of [0, 1]) { const k = (q - 1) * 3 + s; idx.push(k, k + 1, k + 3, k + 1, k + 4, k + 3); }
    }
    const leaf = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); leaf.setIndex(idx); leaf.computeVertexNormals();
    const u = leaf.attributes.normal!; for (let q = 0; q < u.count; q++) if (u.getY(q) < 0) u.setXYZ(q, -u.getX(q), -u.getY(q), -u.getZ(q));
    const own = r() * 0.3;
    kit.add(leaf, (x, y, z) => blend(dark, lit, own + 0.5 * smooth(Math.hypot(x, z), out, out + long) + 0.25 * smooth(y, 0, tall)));
    if (kind < 2) kit.add(drum(0.035, 0.06, 1, 3, true), '#5a9a3c', rod(V(), V(ca * out, tall, sa * out)));
  }
  if (kind === 1) for (let i = 0; i < 3; i++) kit.add(new THREE.ConeGeometry(0.17, 0.95, 6), ['#ff4a4a', '#ff7a2a', '#ff3a78'][i]!, new THREE.Matrix4().makeRotationZ((i - 1) * 0.5).setPosition((i - 1) * 0.35, 2.7 - i * 0.2, 0.3));
  return (leafy[kind] = kit.merge());
}
let head: THREE.BufferGeometry | null = null;
/** A great stone face, worn and mossy. */
function face() {
  if (head) return head;
  const kit = new Kit(), rock = (x: number, y: number, z: number) => blend('#6f7a68', '#c4c4a0', 0.35 + 0.65 * noise(x * 1.1 + z, y * 1.1)).lerp(hue('#5a9c3a'), smooth(noise(x * 0.8 + 4, z * 0.8 + y * 0.3), 0.45, 0.7) * 0.75 + smooth(y, 6.6, 8) * 0.6).multiplyScalar(z > 1.4 && y > 2.2 ? 1 - 0.62 * (Math.exp(-(((Math.abs(x) - 1.15) / 0.8) ** 2) - ((y - 4.95) / 0.3) ** 2)) : 1).multiplyScalar(z > 1.4 && Math.abs(x) < 1.4 && Math.abs(y - 1.58) < 0.13 ? 0.4 : 1);
  kit.add(shaped(new THREE.BoxGeometry(1, 1, 1, 18, 24, 18), (v) => {
    const [x, y, z] = [v.x * 2, v.y * 2, v.z * 2], l = Math.max(Math.abs(x) ** 5 + Math.abs(y) ** 5 + Math.abs(z) ** 5, 1e-6) ** 0.2, m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z)); const k = m / l * 1.05;
    let [a, b, c] = [x * k * 2.7 * (1 - 0.1 * y), y * k * 4, z * k * 2.6];
    if (z > 0.3) {
      const g1 = (cx: number, cy: number, wx: number, wy: number) => Math.exp(-(((a - cx) / wx) ** 2) - ((b - cy) / wy) ** 2);
      c += 0.75 * Math.exp(-((a / 2.5) ** 2) - ((b - 1.75) / 0.42) ** 2) - 0.75 * (g1(-1.15, 0.9, 0.72, 0.42) + g1(1.15, 0.9, 0.72, 0.42)) + 0.5 * (g1(-1.15, 0.86, 0.5, 0.22) + g1(1.15, 0.86, 0.5, 0.22));
      c += 1.25 * Math.exp(-((a / (0.36 + 0.24 * (1 - smooth(b, -0.6, 1.4)))) ** 2)) * smooth(b, -1.1, -0.6) * (1 - smooth(b, 0.4, 1.7)) + 0.62 * (g1(0, -1.75, 1.25, 0.24) + g1(0, -2.3, 1.05, 0.26)) - 0.35 * g1(0, -2.02, 1.3, 0.1) + 0.4 * g1(0, -3.2, 1, 0.5);
    }
    v.set(a, b + 3.6, c);
  }), rock);
  kit.add(shaped(new THREE.BoxGeometry(6.4, 1.3, 6.2, 8, 2, 8), () => {}, false), rock, new THREE.Matrix4().makeTranslation(0, 7.2, -0.2));
  for (const s of [-1, 1]) kit.add(new THREE.BoxGeometry(0.7, 3, 1.3), rock, new THREE.Matrix4().makeTranslation(s * 2.95, 3.6, 0));
  return (head = kit.merge());
}
let steps: THREE.BufferGeometry | null = null;
/** A stepped temple, half taken back by the forest. */
function pyramid() {
  if (steps) return steps;
  const kit = new Kit(), rock = (x: number, y: number, z: number) => blend('#8a8a70', '#e4dcae', 0.25 + 0.75 * noise(Math.floor(x * 0.7) * 1.3 + Math.floor(z * 0.7) * 2.1, Math.floor(y * 0.9) * 3.7)), mossy = (x: number, y: number, z: number, n = 0) => rock(x, y, z).lerp(blend('#3c8a34', '#94cc48', noise(x, z)), smooth(fbm(x * 0.16 + 9, z * 0.16 + y * 0.09, 3) + n, 0.48, 0.62) * 0.9);
  const N = 7;
  for (let i = 0; i < N; i++) { const w = 34 - i * 4.1, y = i * 3.4; kit.add(new THREE.BoxGeometry(w, 3.4, w, 9, 2, 9), (a, b, c) => mossy(a, b + y, c, b > 1.6 ? 0.16 : 0), new THREE.Matrix4().makeTranslation(0, y + 1.7, 0)).add(new THREE.BoxGeometry(w + 0.7, 0.5, w + 0.7, 9, 1, 9), (a, b, c) => mossy(a, b + y, c, 0.05), new THREE.Matrix4().makeTranslation(0, y + 3.3, 0)); }
  const top = N * 3.4;
  for (let i = 0; i < 28; i++) kit.add(new THREE.BoxGeometry(6, 0.86, 2.6), i % 2 ? '#d8d0a4' : '#b4ae8a', new THREE.Matrix4().makeTranslation(0, (i + 0.5) * 0.85, 18.6 - i * 0.52));
  for (const s of [-1, 1]) kit.add(new THREE.BoxGeometry(1.2, 1.4, 27.5), mossy, new THREE.Matrix4().makeRotationX(1.02).setPosition(s * 3.6, top / 2 + 0.3, 11.7));
  kit.add(new THREE.BoxGeometry(8.4, 5, 7, 6, 4, 4), (a, b, c) => mossy(a, b + top, c), new THREE.Matrix4().makeTranslation(0, top + 2.5, 0)).add(new THREE.BoxGeometry(9.6, 1, 8.2, 8, 1, 6), (a, b, c) => mossy(a, b, c, 0.2), new THREE.Matrix4().makeTranslation(0, top + 5.2, 0)).add(new THREE.BoxGeometry(6, 2.6, 2, 6, 3, 1), (a, b, c) => mossy(a, b, c), new THREE.Matrix4().makeTranslation(0, top + 7, 0)).add(new THREE.BoxGeometry(2.4, 3.4, 0.4), '#2c3428', new THREE.Matrix4().makeTranslation(0, top + 1.7, 3.5));
  return (steps = kit.merge());
}
/** Round and round over the road, this far out. */
const ROUND = 7;
const parrots: THREE.BufferGeometry[] = [];
function parrot(kind: number) {
  if (parrots[kind]) return parrots[kind]!;
  const kit = new Kit(), [body, band, tip] = ([['#f03a2c', '#ffd23a', '#2a6ae0'], ['#2a7ae8', '#4ac0f0', '#ffc83a']] as const)[kind]!;
  const on = (x: number, y: number, z: number, tilt = 0) => new THREE.Matrix4().makeRotationX(tilt).setPosition(x, y, z);
  kit.add(new THREE.SphereGeometry(0.2, 8, 6).scale(1, 1, 2), body, on(0, 0, 0)).add(new THREE.SphereGeometry(0.16, 7, 6), body, on(0, 0.08, -0.42)).add(new THREE.ConeGeometry(0.07, 0.2, 5), '#fff4dc', on(0, 0.03, -0.6, -2)).add(new THREE.BoxGeometry(0.16, 0.04, 1.1), tip, on(0, 0, 0.85));
  // Wings that taper and sweep back, a band of each colour
  for (const s of [-1, 1]) kit.add(shaped(new THREE.PlaneGeometry(1, 1, 6, 2).rotateX(-Math.PI / 2), (v) => { const u = v.x + 0.5; v.set(s * (0.08 + u * 1.5), 0.04 * Math.sin(u * 3), -0.1 + v.z * 0.78 * (1 - 0.8 * u ** 1.8) + 0.5 * u * u); }), (x) => blend(blend(body, band, smooth(Math.abs(x), 0.45, 0.7)), tip, smooth(Math.abs(x), 0.85, 1.1)));
  return (parrots[kind] = bird(kit, ROUND, 2));
}
const LEAF: Plant['tones'][] = [['#0f5238', '#2f8f45', '#9fd84e'], ['#0c4a3a', '#24804c', '#7cc858'], ['#16603a', '#3f9c40', '#b8e054'], ['#0d4a3c', '#2a8450', '#86cc58'], ['#1a6034', '#4aa63e', '#cbe858']];
export const clearing = (s: number) => { const q = ((s % 560) + 560) % 560; return smooth(q, 226, 244) * (1 - smooth(q, 412, 440)); };
const jungle: Place = (g, site, w, k, here) => {
  const { from, group, glow } = site, r = seeded(from * 11 + 5), at = setter(g), kit = new Kit(), more = nothing(), v = V();
  const land = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  const edge = (s: number, side: number) => (side < 0 ? here.left(s) : g.road.edges(s)[1]);
  const free = (s: number, d: number, by = 1) => here.much(s) > 0.6 && !g.road.apart(s, d, by);
  const gates = [...every(200, 560, { from: from - 30, to: from + 78 })].map(([s]) => s), gated = (s: number, by: number) => gates.some((o) => Math.abs(o - s) < by);
  const canopy = (s: number, d: number, y: number, size: number, list = roof) => { g.place(s, d, y, v); list.push({ ...plant(v, size, r() * 7), y: v.y - 4.6 * size + 3, tones: LEAF[Math.floor(noise(s * 0.05, d * 0.2) * 4.99)]! }); };
  const roof: Plant[] = [], deep: Plant[] = [], tiny: Plant[] = [];
  type Bough = [s: number, d: number, y: number];
  const boughs: { s: number; side: number; tops: Bough[]; trunk: Bough }[] = [];
  for (const side of [-1, 1]) {
    // Giants, whose tops lean together over the road
    for (let s = from + r() * 5; s < from + 48; s += 9 + r() * 8) {
      const d = edge(s, side) + side * (5.5 + r() * 5), kind = Math.floor(r() * 3), size = 0.92 + r() * 0.3;
      if (!free(s, d, 4) || gated(s, 9) || (side > 0 && clearing(s) > 0.1)) continue;
      again(kit, giant(kind), at(s, d, land(s, d) - 0.3, r() * 6.3, size), 0.9 + r() * 0.25);
      const top = [21, 25, 18][kind]! * size + land(s, d);
      const tops: Bough[] = [];
      for (let q = 0; q < 5; q++) { const c: Bough = [s + (r() - 0.5) * 11, d - side * (r() * 7 - 2.5), Math.max(top - 6.5 + r() * 3, 14)]; const z = 1 + r() * 0.55; if (!q) [c[0], c[1], c[2]] = [s, d, top - 4]; canopy(...c, q ? z : 1.3); tops.push(c); }
      boughs.push({ s, side, tops, trunk: [s, d, top - 1.6] });
      // The same trees as before, whatever hangs from them
      for (let q = 0; q < 5; q++) { for (let n = 0; n < 4; n++) r(); for (let u = 0; u < 3; u++) if (r() < 0.75) { r(); r(); r(); } }
      if (r() < 0.45) r();
    }
    // Further in, trunk after trunk
    for (let i = 0; i < 4; i++) { const s = from + r() * 48, d = edge(s, side) + side * (15 + r() * 14); if (!free(s, d, 4) || (side > 0 && clearing(s) > 0.02)) continue; kit.add(new THREE.CylinderGeometry(0.6, 1.25, 23, 7, 2, true), (_x, y) => BARK(y + 11, i).multiplyScalar(0.7), at(s, d, land(s, d) + 11)); for (let q = 0; q < 3; q++) { const [a, b, c, z] = [(r() - 0.5) * 9, (r() - 0.5) * 9, 13 + r() * 6, 1.3 + r() * 0.5]; canopy(s + (q && a), d + (q && b), land(s, d) + (q ? c : 18.5), z, deep); } }
    for (let i = 0; i < 17; i++) { const s = from + r() * 48, d = edge(s, side) + side * (2.8 + r() ** 1.5 * 13), kind = [0, 0, 1, 2, 2][Math.floor(r() * 5)]!; if (free(s, d, 2) && !gated(s, 3)) again(kit, broad(kind), at(s, d, land(s, d) - 0.08, r() * 6.3, 0.75 + r() * 0.7), 0.85 + r() * 0.3); }
    for (let i = 0; i < 15; i++) { const s = from + r() * 48, d = edge(s, side) + side * (3 + r() * 16); if (free(s, d, 2)) { g.place(s, d, land(s, d) - 0.1, v); more.bush.push(plant(v, 0.6 + r() * 1.1, r() * 7)); } }
    for (let i = 0; i < 2; i++) { const s = from + r() * 48, d = edge(s, side) + side * (7 + r() * 10); if (free(s, d, 3) && !(side > 0 && clearing(s) > 0.5)) again(kit, palm([4, 6, 2][Math.floor(r() * 3)]!), at(s, d, land(s, d) - 0.2, r() * 6.3, 0.9 + r() * 0.4), 0.85); }
    // Faces among the leaves
    for (const [s] of every(side < 0 ? 96 : 252, 280, site)) { const d = edge(s, side) + side * 7; if (free(s, d, 5) && !gated(s, 16)) { again(kit, face(), at(s, d, land(s, d) - 0.9, side * -0.42, 1, 0, side * -0.05)); } }
    // Sun through the roof
    for (let i = 0; i < 3; i++) { const s = from + r() * 48, d = lerp(-10, 6, r()), wide = 0.8 + r() * 1.6; if (here.much(s) < 0.7) continue; glow.pool((x, y) => g.place(s + 3 + y * 4 + x * wide * 0.4, d + (y + 1) * 5 + x * wide, (y + 1) * 9), '#fff2a0', 0.17); glow.pool((x, y) => g.place(s + y * 2.6 - 1, d + x * 2, 0.08), '#fff0a0', 0.32); }
  }
  // Vines. Every one starts inside a treetop, and the long ones are made fast to a tree at both ends
  const luck = seeded(from * 17 + 3), LEAFY: Plant['tones'] = ['#2f7a2c', '#4a9a38', '#7cc04a'], BLOOM: Plant['tones'] = ['#b01c5c', '#ff5a96', '#ffc0d4'];
  const sprig = (s: number, d: number, y: number, size: number, bloom: number) => { g.place(s, d, y - size * 0.8, v); tiny.push({ ...plant(v, size, luck() * 7), tones: luck() < bloom ? BLOOM : LEAFY }); };
  for (const { tops } of boughs) for (const [s, d, y] of tops.slice(0, 4)) {
    const t = s + (luck() - 0.5) * 2, o = d + (luck() - 0.5) * 1.6, high = y + 2.5, long = 6.5 + luck() * 6, sway = (luck() - 0.5) * 0.7;
    const on = (u: number) => [t + sway * Math.sin(u * 3), o + sway * u, high - long * u] as const;
    tree(kit, [0, 0.33, 0.66, 1].map((u) => g.place(...on(u), V())), 0.085, 0.035, '#4a8a34', 3, 5);
    // Leaves gather where it comes out of the tree
    sprig(...on(0.12), 0.8, 0); sprig(...on(0.24), 0.5, 0);
    for (const u of [0.55, 0.72, 0.88, 1]) if (luck() < 0.85) sprig(...on(u), 0.24 + luck() * 0.26, u === 1 ? 0.5 : 0.12);
  }
  const string = (a: Bough, b: Bough) => {
    const [y0, y1] = [a[2], b[2]], sag = Math.min(2.2 + luck() * 3.4, Math.min(y0, y1) - 14.8);
    if (sag < 0.6) return;
    const on = (u: number) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(y0, y1, u) - sag * 4 * u * (1 - u)] as const;
    tree(kit, Array.from({ length: 9 }, (_, i) => g.place(...on(i / 8), V())), 0.14, 0.14, '#557a38', 4, 15);
    for (const e of [0, 1]) for (const [u, z] of [[0.14, 1.15], [0.2, 1], [0.26, 0.8], [0.32, 0.5]] as const) sprig(...on(e ? 1 - u : u), z, 0);
    for (let i = 0; i < 9; i++) { const u = 0.2 + i * 0.075 + (luck() - 0.5) * 0.05; if (luck() < 0.75) sprig(...on(u), 0.2 + luck() * 0.24, 0.2); }
  };
  for (const one of boughs) {
    const next = (side: number) => boughs.filter((b) => b.side === side && b.s > one.s + (side === one.side ? 1 : -9) && b.s < one.s + 19).sort((p, q) => Math.abs(p.s - one.s) - Math.abs(q.s - one.s))[0];
    const over = one.side < 0 && luck() < 0.7 ? next(1) : undefined, along = luck() < 0.55 ? next(one.side) : undefined;
    if (over) string(one.trunk, over.trunk);
    if (along) string(one.trunk, along.trunk);
  }
  // A tree so old that the road goes between its roots
  for (const [s] of every(200, 560, site)) {
    if (here.much(s) < 0.95 || here.meet) continue;
    const m = at(s, 0), bark = (x: number, y: number, z: number) => BARK(y, x * 0.5 + z);
    again(kit, ancient(), m);
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + r() * 0.3, l = 9 + r() * 8; tree(kit, [V(0, 28 + (i % 3) * 2.5, 0), V(Math.cos(a) * l * 0.5, 32 + (i % 3) * 2, Math.sin(a) * l * 0.5), V(Math.cos(a) * l, 33 + r() * 5, Math.sin(a) * l)], 1.1, 0.25, bark, 7, 8, m); for (let q = 0; q < 5; q++) canopy(s - Math.sin(a) * l * (0.5 + r() * 0.6), Math.cos(a) * l * (0.5 + r() * 0.6), 28 + r() * 7, 1.4 + r() * 0.7); }
    for (let i = 0; i < 16; i++) { const x = (r() - 0.5) * 9, z = (r() - 0.5) * 6, top = arch(x), long = (top - 14.2) * (0.4 + r() * 0.6); if (long > 0.3) tree(kit, [V(x, top + 1.2, z), V(x + 0.1, top - long / 2, z), V(x, top - long, z + 0.1)], 0.09, 0.04, i % 3 ? '#4f9a38' : '#8a6a44', 3, 4, m); }
    for (let i = 0; i < 22; i++) { const side = i % 2 ? 1 : -1, d = side * (ROAD_HALF + 2.6 + r() * 6), t = s + (r() - 0.5) * 22; again(kit, broad(i % 3), at(t, d, land(t, d), r() * 6.3, 0.8 + r() * 0.6)); }
  }
  // A temple in a clearing
  for (const [s] of every(384, 560, site)) if (here.much(s) > 0.9) {
    const d = edge(s, 1) + 31; again(kit, pyramid(), at(s + 6, d, Math.min(land(s, d), 1) - 1, -0.6, 1.1));
    for (let q = 0; q < 12; q++) { const u = s - 40 + q * 7 + r() * 4, o = d + 27 + r() * 12 - Math.abs(q - 8) * 1.2; kit.add(new THREE.CylinderGeometry(0.6, 1.2, 24, 7, 2, true), (_x, y) => BARK(y + 11, q).multiplyScalar(0.8), at(u, o, 7)); for (let e = 0; e < 3; e++) canopy(u + (r() - 0.5) * 8, o + (r() - 0.5) * 8, 13 + r() * 7 - e * 3, 1.4 + r() * 0.5, deep); }
    for (let q = 0; q < 14; q++) { const a = r() * 6.3, y = Math.floor(r() * 6) * 3.9, o = 20 - y * 0.62; g.place(s + 6 + Math.sin(a) * o, d + Math.cos(a) * o, y + 1.4, v); more.bush.push(plant(v, 0.9 + r() * 1.3, r() * 7)); }
  }
  // Parrots in threes, round over the road and clear of a jump
  const birds: Parameters<typeof flock>[2][] = [[], []];
  for (const [s, i] of every(40, 84, site)) if (here.much(s) > 0.8 && !gated(s, 24)) for (let q = 0; q < 3; q++) birds[q === 1 ? 1 : 0]!.push({ c: '#ffffff', at: at(s + (q - 1) * 1.6, (i % 2 ? 3 : -3) + (q % 2) * 1.8, 15 + q * 0.7 + r(), i * 2.1 + q * 0.34, 1.25) });
  birds.forEach((list, kind) => list.length && group.add(flock(parrot(kind), k.fish, list, ROUND)));
  for (let i = 0; i < 20; i++) glow.disc(g.place(from + r() * 48, (r() - 0.5) * 24, 0.8 + r() * 9), 0.13 + r() * 0.15, r() < 0.5 ? '#fff6b0' : '#d8ff9a', 0.85);
  if (roof.length) group.add(g.grow.crown('mid', roof));
  if (deep.length) group.add(g.grow.crown('far', deep));
  if (tiny.length) group.add(g.grow.crown('sprig', tiny));
  if (kit.any) group.add(kit.mesh(w.solid));
  return more;
};
export const WILD: Partial<Record<Region, Place>> = { ice, jungle };
