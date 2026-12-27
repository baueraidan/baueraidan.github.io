import * as THREE from 'three';
import { ROAD_HALF } from '../game';
import { DOWN, type Hall, type Mark, type Region } from '../journey';
import { bake, blend, FLOW, glowing, hue, weave, type Bakeds, type Lamp, type Weave } from './baked';
import type { Ground, Site, Works } from './built';
import { clamp, fbm, Kit, lerp, noise, seeded, smooth } from './kit';
import { BUSHES, type Plant } from './plants';
import { cover } from './temples';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

/** The great indoor places: down a lava tube, through a temple's hall and under the sea. Everything in them holds its
 * own light, so they look the same from outside. All of it stands clear of what a car can jump. */
export type Extra = { near: Plant[]; far: Plant[]; bush: Plant[] };
type Build = (m: Mark, g: Ground, site: Site, w: Works, k: Bakeds, day: (n: THREE.Vector3) => THREE.Color) => Extra;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const nothing = (): Extra => ({ near: [], far: [], bush: [] });

/** What stands on the road: along it, across it and above it, turned as the road is. */
export const setter = (g: Pick<Ground, 'place' | 'road'>) => (s: number, d: number, y = 0, turn = 0, size: number | THREE.Vector3 = 1, tip = 0, lean = 0) => new THREE.Matrix4().compose(
  g.place(s, d, y), new THREE.Quaternion().setFromEuler(new THREE.Euler(tip, -g.road.at(s).h + turn, lean, 'YXZ')), typeof size === 'number' ? V(size, size, size) : size,
);
/** A shape's corners, moved. */
export function shaped(g: THREE.BufferGeometry, by: (v: THREE.Vector3, i: number) => void, join = true) {
  const p = g.attributes.position!, v = V();
  for (let i = 0; i < p.count; i++) {
    by(v.fromBufferAttribute(p, i), i);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.deleteAttribute('uv');
  if (join) g.deleteAttribute('normal');
  const out = join ? mergeVertices(g, 0.001) : g;
  out.computeVertexNormals();
  return out;
}
/** A rough stone, or anything knobbly. */
export const stone = (size: number, seed: number, rough = 0.35, detail = 2) => shaped(new THREE.IcosahedronGeometry(size, detail), (v) => {
  const [x, y, z] = [v.x / size, v.y / size, v.z / size];
  v.multiplyScalar(1 + rough * ((noise(x * 2.1 + seed, y * 2.1 + z * 1.7 + seed * 3) - 0.5) * 1.6 + (noise(x * 5 + seed, z * 5 - y * 4) - 0.5) * 0.7));
});
/** Every `gap` metres from `start`, wherever that falls in this stretch. */
export function* every(start: number, gap: number, { from, to }: { from: number; to: number }) {
  for (let i = Math.ceil((from - start) / gap - 1e-6); start + i * gap < to - 1e-6; i++) yield [start + i * gap, i] as const;
}
/** How far it is to the nearer end. */
const inward = (m: Mark, s: number) => Math.min(s - m.from, m.to - s);

/** The way down to somewhere underground: an open cutting, whose sides lean in and meet over the road once it's deep
 * enough. `inside` is what's there if it were closed all along, from one side of the road over to the other. Wherever that's
 * above the land it stops at a lip, with the land running up to it. */
function dig<P extends { d: number; y: number }>(m: Mark, g: Ground, site: Site, w: Works, cols: number, first: number, inside: (s: number, j: number) => P) {
  const mid = cols / 2, v = V(), rows = new Map<number, { points: P[]; open: boolean; left: { d: number; y: number }; right: { d: number; y: number } }>();
  const level = (s: number, d: number) => { g.place(s, d, 0, v); return g.height(s, d, v.x, -v.z) - g.road.y(s); };
  // Where it's closed from, at whichever end's near. The gap narrows to nothing by there, as a round arch
  const ends = new Map<number, number>();
  const closed = (s: number) => {
    const out = s - m.from < m.to - s ? 1 : -1;
    let at = ends.get(out);
    if (at === undefined) {
      const e = out > 0 ? m.from : m.to;
      for (at = 60; at < DOWN.shut + 40; at += 2) {
        const o = e + out * at;
        if (Array.from({ length: cols + 1 }, (_, j) => inside(o, j)).every((p) => p.y <= level(o, p.d))) break;
      }
      ends.set(out, at);
    }
    return at;
  };
  const row = (s: number) => {
    let had = rows.get(s);
    if (had) return had;
    const points = Array.from({ length: cols + 1 }, (_, j) => inside(s, j));
    const lips = [1, -1].map((side) => {
      const at = (i: number) => points[side > 0 ? i : cols - i]!;
      if (inward(m, s) < DOWN.shut + 40) for (let i = first; i <= mid; i++) {
        const [p, q] = [at(i - 1), at(i)], [a, b] = [p.y - level(s, p.d), q.y - level(s, q.d)];
        if (b <= 0) continue;
        const f = clamp(-a / (b - a || 1), 0, 1), d = lerp(p.d, q.d, f), top = at(mid).d;
        const gap = Math.sqrt(clamp((closed(s) - 2 - inward(m, s)) / 26, 0, 1)), to = lerp(top, d, gap);
        const lip = { d: to, y: level(s, to) };
        for (let k = i; k <= mid; k++) if (side > 0 || k < mid) { const o = lerp(d, to, smooth(k, i, Math.max(mid - 1, i + 1))); points[side > 0 ? k : cols - k] = { ...at(k), d: o, y: level(s, o) - 0.25 * (1 - gap) }; }
        return lip;
      }
      return null;
    });
    const open = !!(lips[0] || lips[1]), top = points[mid]!.d, over = { d: top, y: level(s, top) };
    rows.set(s, (had = { points, open, right: lips[0] ?? (open ? points[mid - 1]! : over), left: lips[1] ?? (open ? points[mid + 1]! : over) }));
    return had;
  };
  const near = Math.min(...[site.from, site.to].map((s) => inward(m, s))) < DOWN.shut + 34, more = nothing(), c = new THREE.Color();
  if (near) {
    const r = seeded(site.from * 3 + 19), back = site.from === m.from ? 4 : 0, on = site.to === m.to ? 4 : 0;
    for (const side of [-1, 1]) site.group.add(new THREE.Mesh(weave(g.place.bind(g), {
      rows: 24 + back + on, cols: 13,
      at: (i, j) => {
        const s = site.from + (i - back) * 2, inside1 = s >= m.from && s <= m.to, lip = inside1 ? row(s)[side < 0 ? 'left' : 'right'] : { d: side < 0 ? g.road.edges(s)[0] - 8 : g.road.edges(s)[1] + 8, y: 0 };
        const t = Math.max(j - 1, 0) / 12, d = lerp(lip.d, side * 48, t ** 1.4) + (j === 1 ? side * 0.25 : 0);
        // Under the land's own ground where there is some
        return [s, d, j || !inside1 ? level(s, d) - 0.5 * smooth(t, 0.7, 0.9) - 0.35 * smooth(inward(m, s), DOWN.shut + 16, DOWN.shut + 30) - (inside1 ? 0 : 0.35) + (j === 1 && inside1 ? 0.15 : 0) : lip.y];
      },
      tone: (s, d, y, n) => { g.place(s, d, y, v); return g.soil(s, v.x, -v.z, 14, Math.sqrt(1 - n.y * n.y) / Math.max(n.y, 0.05), 6, c).clone(); },
    }), w.solid));
    // Growing over its edge, and trees back from it and over the way in
    const stand = (s: number, d: number, size: number, sink: number) => { g.place(s, d, level(s, d) - sink, v); return { x: v.x, y: v.y, z: v.z, size, turn: r() * 7, tones: BUSHES[0]! }; };
    for (let s = site.from; s < site.to; s += 0.9) for (const side of [-1, 1]) {
      const at = row(Math.round((s - site.from) / 2) * 2 + site.from), lip = at[side < 0 ? 'left' : 'right'];
      if (at.open && r() < 0.62 * smooth(inward(m, s), 0, 12) + 0.4 * smooth(inward(m, s), 70, 90)) more.bush.push(stand(s, lip.d + side * (0.1 + r() ** 2 * 5), 0.45 + r() * 0.75, 0.25));
      if (inward(m, s) > DOWN.shut - 8 && inward(m, s) < DOWN.shut + 14 && r() < 0.8) more.bush.push(stand(s, side * r() * 16, 0.6 + r() * 0.8, 0.25));
      if (r() < 0.14) more.far.push(stand(s, lip.d + side * (6 + r() * 22), 0.75 + r() * 0.5, 0.5));
      if (inward(m, s) > DOWN.shut + 10 && r() < 0.3) more.far.push(stand(s, side * r() * 26, 0.75 + r() * 0.5, 0.5));
    }
  }
  return {
    more, row, level,
    /** For what's woven of it: not over what's open. */
    keep: (i: number, j: number) => {
      const [a, b] = [Math.floor(i), Math.ceil(i)].map((k) => row(clamp(site.from + k * 2, m.from, m.to)));
      return !(a!.open || b!.open) || Math.floor(j) !== mid;
    },
  };
}
/** How much of the day gets in: all of it in the cutting, and none far past where it closes. */
const daytime = (m: Mark, s: number) => 1 - smooth(inward(m, s), DOWN.shut - 34, DOWN.shut + 22);

/** Out from a way in, up and back into the hill. `lean` is which way that is along the road. */
function collar(g: Ground, at: number, lean: number, ring: (readonly [number, number])[], reach: number, tone: Weave['tone'], rough = 2, top = 1e3) {
  const [cx, cy] = [ring.reduce((sum, p) => sum + p[0], 0) / ring.length, 2];
  return weave(g.place.bind(g), {
    rows: 8, cols: ring.length - 1, to: (s) => g.place(s - lean * 60, 0, 6),
    at: (i, j) => {
      const t = Math.max(i, 0) / 8, [d, y] = ring[j]!, l = Math.hypot(d - cx, y - cy);
      const out = reach * t, n = (fbm(d * 0.16 + i * 0.5, y * 0.16 + at, 3) - 0.5) * rough * smooth(t, 0, 0.25);
      return [at + lean * (Math.min(i, 0) * 0.5 + t ** 1.6 * 9 + n), d + ((d - cx) / l) * out, clamp(y + ((y - cy) / l) * out, -2, Math.max(top, y))] as const;
    },
    tone,
  });
}

// ---- A lava tube

/** Rock in a cutting: the land's own under its edge, in beds, and the hall's further down. */
const layered = (s: number, d: number, y: number, below: number, rock: THREE.Color, earth: THREE.Color) => earth.clone().multiplyScalar(0.72 + 0.4 * noise(below * 0.9 + fbm(s * 0.05, d * 0.1, 2) * 5, 3)).lerp(rock, smooth(below + (fbm(s * 0.1, y * 0.2, 3) - 0.5) * 9, 5, 19));
/** Its colour by day, made up for what `dim` will take off it. It's darker further down. */
function sunlit(m: Mark, s: number, n: THREE.Vector3, below: number, c: THREE.Color, dim: (n: THREE.Vector3) => THREE.Color, day: (n: THREE.Vector3) => THREE.Color) {
  const much = daytime(m, s);
  if (!much) return c;
  const [a, b] = [dim(n), day(n)], deep = lerp(1.05, 0.5, smooth(below, 1, 24));
  return c.setRGB(c.r * lerp(1, (b.r * deep) / a.r, much), c.g * lerp(1, (b.g * deep) / a.g, much), c.b * lerp(1, (b.b * deep) / a.b, much));
}

const LOW = -2.7;
const ROCK = (s: number, a: number) => blend('#4d3b4c', '#a87f74', smooth(fbm(s * 0.07, a, 4), 0.35, 0.7)).multiplyScalar(0.85 + 0.35 * noise(s * 0.5, a * 5));
/** How wide it is here, against its widest. */
const tubeAt = (m: Mark, s: number) => lerp(0.4, 1, smooth(inward(m, s), 8, 150));
type Stream = { s: number; side: number; top: number; wide: number };
const streams = (m: Mark) => {
  const r = seeded(m.id * 71 + 5), all: Stream[] = [];
  for (let s = m.from + 134, i = 0; s < m.to - 128; s += 17 + r() * 13, i++) all.push({ s, side: i % 2 ? -1 : 1, top: 1.05 + r() * 0.35, wide: 2.2 + r() ** 2 * 4.2 });
  return all;
};
/** The inside of it, from the right edge of the shelf the road's on, over, and back to the left edge. */
const [EDGE, FLOOR, ROOF] = [4, 7, 46];
const COLS = (EDGE + FLOOR) * 2 + ROOF;
const [A0, A1] = [-0.45, Math.PI + 0.45];
function inTube(m: Mark, g: Ground, falls: Stream[], s: number, j: number) {
  const right = j <= COLS / 2, i = right ? j : COLS - j, side = right ? 1 : -1;
  const big = tubeAt(m, s), deep = lerp(-0.7, LOW, smooth(inward(m, s), 112, 150)) * smooth(inward(m, s), 0, 16);
  const n = Math.min(Math.max(i - EDGE, 0) / FLOOR, 1);
  const start = right ? g.road.edges(s)[1] : -g.road.edges(s)[0];
  const lip = start + 2.5 + 1.5 * noise(s * 0.13, side * 9) * big;
  const angle = (k: number) => (right ? lerp(A0, A1, k / ROOF) : lerp(A1, A0, k / ROOF));
  const wall = (a: number) => {
    let k = 1 + 0.3 * (fbm(s * 0.028 + 4 + m.id, a * 1.5, 4) - 0.5) + 0.035 * Math.sin(a * 17 + fbm(s * 0.012, a, 2) * 5) + 0.05 * (noise(s * 0.1, a * 5) - 0.5);
    k = lerp(1, k, smooth(big, 0.5, 0.9));
    return [1.5 * big + Math.cos(a) * 26 * k * big, lerp(2.6, 3.5, big) + Math.sin(a) * (Math.sin(a) > 0 ? lerp(12, 17, big) / 1 : 14) * (Math.sin(a) > 0 ? k : k * lerp(0.6, 1, big))] as const;
  };
  // How much of it is alight
  let lit = 0, d: number, y: number, along: number, down = 0;
  if (i <= EDGE) {
    [d, y] = [[start + 0.8, -0.1], [start + 1.7, 0.1 + 0.4 * noise(s * 0.4, side)], [lip, 0.05 + 0.3 * noise(s * 0.6, 3)], [lip + 0.5, deep * 0.55], [lip + 0.9, deep]][i]! as [number, number];
    d *= side;
    along = Math.abs(d);
    lit = i > 2 ? (i - 2) * 0.45 : 0;
  } else if (i < EDGE + FLOOR) {
    const foot = wall(angle(0))[0];
    [d, y] = [lerp(side * (lip + 0.9), foot, n), deep];
    along = Math.abs(d);
    lit = 1;
  } else {
    const k = right ? j - EDGE - FLOOR : i - EDGE - FLOOR, a = angle(k);
    [d, y] = wall(a);
    along = 24 + (right ? a - A0 : A1 - a) * 20;
    // The wall glows where lava comes down it
    const up = right ? a - A0 : A1 - a;
    for (const o of falls) if (o.side === side && Math.abs(s - o.s) < 14) lit = Math.max(lit, 0.42 * Math.exp(-(((s - o.s) / (o.wide * 0.9)) ** 2)) * smooth(o.top + 0.25 - up, 0, 0.35));
    // The foot of the wall runs into the river, not down to it at a corner
    const rise = y - deep;
    y = deep + (rise + Math.sqrt(rise * rise + 1.6)) / 2;
    lit = Math.max(lit, 1 - smooth(y - deep, 0.55, 2));
    down = smooth(y - deep, 0.6, 2.6);
  }
  const cool = smooth(inward(m, s), 104, 146);
  return { d, y, lit: lit * cool, down, along: along * side };
}
/** How high the roof is over a place. */
const roofOf = (m: Mark, g: Ground, falls: Stream[], s: number, d: number) => {
  let best = 0, least = 1e9;
  for (let j = EDGE + FLOOR; j <= COLS - EDGE - FLOOR; j++) {
    const p = inTube(m, g, falls, s, j);
    if (p.y > 5 && Math.abs(p.d - d) < least) [least, best] = [Math.abs(p.d - d), p.y];
  }
  return best;
};
const lava: Build = (m, g, site, w, k, day) => {
  const { from, to, group, glow } = site, falls = streams(m), at = setter(g);
  const lamps: Lamp[] = [];
  for (let s = Math.floor((from - 40) / 15) * 15; s < to + 40; s += 15) {
    const on = smooth(inward(m, s), 108, 150);
    if (on) lamps.push({ p: g.place(s, 17 + 3 * Math.sin(s), -0.6), c: hue('#ff6a1c').multiplyScalar(1.7 * on), r: 7 }, { p: g.place(s + 7, -17, -0.6), c: hue('#ff5a14').multiplyScalar(1.5 * on), r: 6.5 });
  }
  for (const f of falls) if (f.s > from - 40 && f.s < to + 40) lamps.push({ p: g.place(f.s, f.side * 15, 6), c: hue('#ff9040').multiplyScalar(2.4), r: 9.5 });
  for (const [e, o] of [[m.from, DOWN.shut], [m.to, -DOWN.shut]] as const) if (e + o > from - 60 && e + o < to + 60) lamps.push({ p: g.place(e + o, 0, 6), c: hue('#ffd8b0').multiplyScalar(0.7), r: 11 });
  const dim = (n: THREE.Vector3) => blend('#4a3a72', '#8a78c4', n.y * 0.5 + 0.5).multiplyScalar(0.95);
  const cache = new Map<string, ReturnType<typeof inTube>>();
  const point = (i: number, j: number) => {
    const key = `${i},${j}`;
    let p = cache.get(key);
    if (!p) cache.set(key, (p = inTube(m, g, falls, clamp(from + i * 2, m.from, m.to), j)));
    return p;
  };
  const cut = dig(m, g, site, w, COLS, 2, (s, j) => point((s - from) / 2, j)), earth = new THREE.Color(), v0 = V();
  const inside = (rows: number, first: number, keep?: Weave['keep']) => weave(g.place.bind(g), {
    rows, cols: COLS, to: (s) => g.place(s, 1, 6), keep,
    at: (i, j) => { const s = clamp(from + (i + first) * 2, m.from, m.to), p = cut.row(s).points[j]!; return [s, p.d, p.y]; },
    tone: (s, d, y, n, _i, j) => sunlit(m, s, n, cut.level(s, d) - y, layered(s, d, y, cut.level(s, d) - y, ROCK(s, j * 0.21), (g.place(s, d, y, v0), g.soil(s, v0.x, -v0.z, 14, 20, 6, earth))), dim, day), flow: (s, _d, _y, i, j) => { const p = point(i + first, j); return [p.along, s, p.lit, FLOW.lava + p.down]; },
  });
  group.add(new THREE.Mesh(bake(inside(24, 0, cut.keep), lamps, dim, 0.3), k.flow));
  // The same again, and on past either end, for what hangs from it to be cut from
  const PAST = 3, ROWS = 24 + PAST * 2, roof = inside(ROWS, -PAST), bare = (roof.attributes.color!.array as Float32Array).slice();
  bake(roof, lamps, dim, 0.3);

  // Teeth that have run down out of the roof. Each starts as a wide patch of the roof itself, of its shape, colour and
  // light, which sags and draws in to a point, so there's no telling where one starts
  const teeth: THREE.BufferGeometry[] = [], stones = new Kit(), r = seeded(from * 3 + 1);
  /** A place on the roof, between its corners: `size` numbers of whatever's kept for each. */
  const on = (list: ArrayLike<number>, size: number, i: number, j: number) => {
    const [x, y] = [clamp(i + PAST, 0, ROWS - 0.001), clamp(j, 0, COLS - 0.001)], [a, b] = [Math.floor(x), Math.floor(y)], wide = COLS + 1;
    return Array.from({ length: size }, (_, q) => { const n = (u: number, v: number) => list[((a + u) * wide + b + v) * size + q]!; return lerp(lerp(n(0, 0), n(0, 1), y - b), lerp(n(1, 0), n(1, 1), y - b), x - a); });
  };
  /** Which column of it is over a place. */
  const over = (s: number, d: number) => {
    const i = clamp(Math.round((s - from) / 2), 0, 24);
    for (let j = EDGE + FLOOR; j < COLS - EDGE - FLOOR; j++) {
      const [a, b] = [point(i, j), point(i, j + 1)];
      if (a.y > 5 && (a.d - d) * (b.d - d) <= 0) return j + (a.d - d) / (a.d - b.d || 1);
    }
    return COLS / 2;
  };
  const skin = roof.attributes as Record<string, THREE.BufferAttribute>;
  const tooth = (s: number, j0: number, long: number, thick: number, both = false) => {
    const AROUND = thick > 0.6 ? 12 : 9, rows = both ? 14 : thick > 0.6 ? 10 : 7, i0 = (s - from) / 2, g1 = new THREE.BufferGeometry();
    const step = Math.max(V(...on(skin.position!.array, 3, i0, j0 + 0.5) as [number, number, number]).distanceTo(V(...on(skin.position!.array, 3, i0, j0 - 0.5) as [number, number, number])), 0.4);
    const pos: number[] = [], index: number[] = [], roots: { i: number; j: number; drop: number }[] = [];
    for (let k = 0; k <= rows; k++) {
      const t = (k / rows) ** (both ? 1.35 : 1.8), drop = t * long;
      const wide = thick * ((both ? 0.8 : 1.05 * (1 - t) ** 0.85) + 1.5 * Math.exp(-drop / (thick * 0.7)) + 1.6 * Math.exp(-drop / (thick * 2.6)) * (1 - t) + (both ? 1.5 * Math.exp(-(long - drop) / (thick * 0.9)) : 0));
      for (let q = 0; q < AROUND; q++) {
        const a = (q / AROUND) * Math.PI * 2, rough = smooth(drop, 0, thick * 2);
        const wave = 1 + 0.28 * (noise(Math.cos(a) * 1.3 + s, Math.sin(a) * 1.3 + j0) - 0.5) + rough * (0.4 * (noise(drop * 0.7 + s, Math.abs(a - Math.PI) * 1.2 + 4) - 0.5) + 0.07 * Math.sin(a * 5 + s));
        const out = wide * wave, i = i0 + (Math.cos(a) * out) / 2, j = j0 + (Math.sin(a) * out) / step;
        const [x, y, z] = on(skin.position!.array, 3, i, j) as [number, number, number];
        const lean = Math.sin(t * 2.6 + s) * 0.22 * rough;
        // Its rim's just behind the roof
        pos.push(x + lean, y - drop + 0.07 * (1 - smooth(k, 0, 1)), z + lean * 0.6);
        roots.push({ i, j, drop });
        if (k) { const [e, f] = [(k - 1) * AROUND, (q + 1) % AROUND]; index.push(e + q, e + f, k * AROUND + q, e + f, k * AROUND + f, k * AROUND + q); }
      }
    }
    g1.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)).setIndex(index);
    g1.computeVertexNormals();
    const n = g1.attributes.normal!, v = V(), c = new Float32Array(roots.length * 3), flow = new Float32Array(roots.length * 4), own = thick * 1.5;
    // Whichever way round it came out, it faces away from its middle
    let facing = 0;
    for (let q = 0; q < AROUND; q++) { const k = Math.floor(rows / 2) * AROUND + q, o = Math.floor(rows / 2) * AROUND + ((q + (AROUND >> 1)) % AROUND); facing += (pos[k * 3]! - pos[o * 3]!) * n.getX(k) + (pos[k * 3 + 2]! - pos[o * 3 + 2]!) * n.getZ(k); }
    roots.forEach(({ i, j, drop }, q) => {
      const [x, y, z] = on(skin.normal!.array, 3, i, j) as [number, number, number], mine = smooth(drop, 0, own);
      v.fromBufferAttribute(n, q).multiplyScalar(facing < 0 ? -1 : 1).multiplyScalar(mine).add(V(x, y, z).multiplyScalar(1 - mine)).normalize();
      n.setXYZ(q, v.x, v.y, v.z);
      const tone = new THREE.Color().fromArray(on(bare, 3, i, j));
      if (both) tone.lerp(ROCK(s, drop * 0.2), smooth(drop, 3, 11));
      tone.toArray(c, q * 3);
      const [along, by, lit, kind] = on(skin.flow!.array, 4, i, j) as [number, number, number, number];
      flow.set([along + drop * Math.sign(along), by, lit * (1 - mine), kind], q * 4);
    });
    g1.setAttribute('color', new THREE.BufferAttribute(c, 3)).setAttribute('flow', new THREE.BufferAttribute(flow, 4));
    bake(g1, lamps, dim, 0.3);
    // The roof's own light at the root, and still something of it at the point
    roots.forEach(({ i, j, drop }, q) => {
      const light = on(skin.color!.array, 3, i, j), much = smooth(drop, thick * 0.3, thick * 5 + 1) * (both ? 0.9 : 0.5), low = both ? 1 : lerp(1, 0.86, smooth(drop / long, 0.3, 1));
      for (let e = 0; e < 3; e++) c[q * 3 + e] = lerp(light[e]!, c[q * 3 + e]!, much) * low;
    });
    teeth.push(g1);
  };
  for (let s = from + 1; s < to; s += 5) {
    if (inward(m, s) < DOWN.shut + 18) continue;
    const d = lerp(-19, 21, r()), top = roofOf(m, g, falls, s, d), room = Math.abs(d) < 9 ? top - 13.4 : top - 6;
    if (room < 1.4) continue;
    const long = Math.min(1.6 + r() * 5.5, room), thick = 0.4 + long * 0.13;
    tooth(s, over(s, d), long, thick);
    for (let i = 0; i < 3; i++) if (r() < 0.75) {
      const [o, e] = [d + (r() - 0.5) * 4.5, s + (r() - 0.5) * 3.5];
      const high = roofOf(m, g, falls, e, o) - (Math.abs(o) < 9 ? 13.4 : 6);
      if (high > 1) tooth(e, over(e, o), Math.min(long * (0.25 + r() * 0.35), high), thick * (0.4 + r() * 0.2));
    }
  }
  for (const [s, i] of every(m.from + 160, 39, site)) if (inward(m, s) > 150) {
    const d = i % 2 ? 14.5 : -14, top = roofOf(m, g, falls, s, d);
    tooth(s, over(s, d), top - LOW + 0.4, 1.15, true);
    glow.disc(g.place(s, d, LOW + 0.7), 9, '#ff6a1c', 0.45);
  }
  for (let s = from + 1; s < to; s += 2.3) for (const side of [-1, 1]) if (r() < 0.7) {
    const d = side < 0 ? g.road.edges(s)[0] - 1.5 - r() * 0.7 : g.road.edges(s)[1] + 1.5 + r() * 0.7;
    stones.add(stone(0.32 + r() ** 2 * 0.6, s + side, 0.5, 1), '#86696e', at(s, d, 0.12, r() * 6));
  }
  // Lava coming down the walls in thick ropes, out of a cleft and into the river
  const ropes: THREE.BufferGeometry[] = [];
  for (const f of falls) if (f.s >= from && f.s < to) {
    const wall = Array.from({ length: ROOF / 2 }, (_, i) => { const p = inTube(m, g, falls, f.s, f.side > 0 ? EDGE + FLOOR + i : COLS - EDGE - FLOOR - i); return [p.d, p.y] as const; });
    const top = Math.min(Math.round((f.top / (A1 - A0)) * ROOF) + 3, wall.length - 1), n = 26, across = 14;
    const cleft = wall[top]!, foot = wall[0]![0] - f.side * 1.5;
    const path = (t: number) => {
      // Down the wall, but where that leans out over the river it hangs clear
      const q = top * (1 - t), i = Math.min(Math.floor(q), wall.length - 2), [a, b] = [wall[i]!, wall[i + 1]!];
      const [wd, wy] = [lerp(a[0], b[0], q - i), lerp(a[1], b[1], q - i)];
      return [lerp(wd, lerp(cleft[0], foot, smooth(t, 0.5, 1)), 0.45 * smooth(t, 0, 0.35)), lerp(wy, LOW - 0.1, smooth(t, 0.88, 1))] as const;
    };
    const spot = (i: number, j: number) => {
      const t = clamp(i / n, 0, 1), u = (j / across) * 2 - 1, [d, y] = path(t);
      const wide = f.wide * lerp(0.55, 1, smooth(t, 0, 0.22)) * (1 + 0.8 * smooth(t, 0.8, 1)) * (0.86 + 0.28 * noise(t * 5 + f.s, 2));
      // Several run together, each round
      const rope = Math.abs(Math.sin((u * 1.5 + 0.14 * Math.sin(t * 2.6 + f.s)) * Math.PI)), thick = Math.sqrt(Math.max(1 - u * u, 0)) * (0.75 + 0.8 * rope) * (0.5 + f.wide * 0.2) * smooth(t, -0.06, 0.12);
      return [f.s + u * wide + 0.6 * Math.sin(t * 1.8 + f.s), d - f.side * (thick * lerp(1, 0.5, smooth(t, 0.85, 1)) - 0.5), y + thick * 0.55 * smooth(t, 0.8, 1)] as const;
    };
    ropes.push(weave(g.place.bind(g), {
      rows: n, cols: across, to: (s) => g.place(s, 0, 7), at: spot, tone: () => hue('#6a3a30'),
      flow: (_s, _d, y, _i, j) => { const u = Math.abs((j / across) * 2 - 1); return [y * 1.0 + 40, f.s + (j / across) * f.wide * 2.6, lerp(1.08, 0.5, u ** 4), FLOW.lava + 1]; },
    }));
    // The roof hangs down over where it comes out
    for (let q = 0; q < 5; q++) { const j = EDGE + FLOOR + top + 0.6 + r() * 0.7, u = q / 4 - 0.5; tooth(clamp(f.s + u * f.wide * 1.9, from, to), f.side > 0 ? j : COLS - j, 1.3 + r() * 1.5 - Math.abs(u), 0.6 + r() * 0.35); }
    for (let q = 0; q < 10; q++) glow.disc(g.place(f.s + (r() - 0.5) * f.wide * 3, foot + (r() - 0.5) * 4, LOW + r() * 4), 0.14 + r() * 0.3, '#ffc860', 1.4);
    glow.disc(g.place(f.s, f.side * 18, LOW + 1.5), 26, '#ff7a28', 0.42);
    glow.disc(g.place(f.s, f.side * 19, 7), 20, '#ff8a30', 0.24);
  }
  // Sparks on the hot air
  for (let i = 0; i < 46; i++) { const s = from + r() * (to - from); if (inward(m, s) > 130) glow.disc(g.place(s, lerp(-20, 21, r()), -1 + r() * 15), 0.16 + r() * 0.3, r() < 0.4 ? '#ffd27a' : '#ff8a30', 1.5); }
  for (const one of ropes) group.add(new THREE.Mesh(bake(one, [], hue('#ffffff')), k.flow));
  for (const one of teeth) group.add(new THREE.Mesh(one, k.flow));
  if (stones.any) group.add(new THREE.Mesh(bake(stones.merge(), lamps, dim, 0.35), k.solid));
  return cut.more;
};

// ---- A temple's hall

const [WALL, HIGH, DOOR, TALL] = [18.5, 19, 7.7, 13.6];
const [RED, GOLD, DARK, GREEN] = ['#b02a20', '#e8b04a', '#4a251c', '#1f7a5c'];
/** A gold screen, painted: hills, water, an old pine and cranes. It's of flat shapes, so it's as sharp as anything else. */
function screen(side: number) {
  const kit = new Kit(), r = seeded(40 + side), W = WALL - DOOR, H = TALL;
  let depth = 0;
  const flat = (points: (readonly [number, number])[], color: string) => {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(side * x * W, y * H)));
    kit.add(new THREE.ShapeGeometry(shape), color, new THREE.Matrix4().makeTranslation(0, 0, (depth += 0.012)));
  };
  const blob = (x: number, y: number, a: number, b: number, color: string, n = 14) => flat(Array.from({ length: n }, (_, i) => [x + (Math.cos((i / n) * 6.283) * a) / W, y + (Math.sin((i / n) * 6.283) * b) / H] as const), color);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) flat([[i / 6, j / 7], [(i + 0.985) / 6, j / 7], [(i + 0.985) / 6, (j + 0.985) / 7], [i / 6, (j + 0.985) / 7]], `#${blend('#d99a34', '#f2c65c', r()).getHexString()}`);
  for (const [y, c] of [[0.56, '#a9b884'], [0.46, '#6fa08a'], [0.37, '#2f7a78']] as const) flat([[0, 0.12], ...Array.from({ length: 25 }, (_, i) => [i / 24, y - 0.12 + 0.2 * fbm((i / 24) * 5 + y * 30 + side * 5, 2, 3)] as const), [1, 0.12]], c);
  flat([[0, 0], [1, 0], [1, 0.19], [0, 0.19]], '#1f6f8e');
  for (let i = 0; i < 7; i++) flat([...Array.from({ length: 21 }, (_, x) => [x / 20, 0.02 + i * 0.024 + Math.sin(x * 0.9 + i * 1.7) * 0.006] as const), ...Array.from({ length: 21 }, (_, x) => [1 - x / 20, 0.0265 + i * 0.024 + Math.sin((20 - x) * 0.9 + i * 1.7) * 0.006] as const)], '#dfe8dc');
  const limb = (pts: [number, number][], a: number, b: number) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => V(x * W, y * H))); for (let i = 0; i < 26; i++) { const p = c.getPoint(i / 25), q = lerp(a, b, i / 25); blob(p.x / W, p.y / H, q, q * 1.3, i % 3 ? '#4a2f28' : '#5d3c30', 9); } };
  limb([[0.88, 0.08], [0.78, 0.26], [0.88, 0.45], [0.7, 0.62], [0.76, 0.8]], 0.46, 0.18); limb([[0.8, 0.38], [0.55, 0.44], [0.32, 0.4]], 0.24, 0.09); limb([[0.76, 0.58], [0.5, 0.66], [0.22, 0.63]], 0.2, 0.08); limb([[0.73, 0.74], [0.52, 0.83], [0.4, 0.82]], 0.16, 0.07);
  for (const [x, y, s] of [[0.76, 0.84, 1.2], [0.5, 0.86, 1.1], [0.34, 0.83, 0.8], [0.58, 0.7, 1.1], [0.34, 0.68, 1.2], [0.16, 0.64, 0.8], [0.9, 0.66, 1], [0.6, 0.48, 1], [0.38, 0.44, 1.1], [0.2, 0.41, 0.8], [0.92, 0.5, 0.8]] as const) for (let i = 0; i < 9; i++) { const u = i / 8 - 0.5; blob(x + (u * 2.3 * s) / W, y + ((0.25 - u * u) * 2.2 * s - (i % 2) * 0.16) / H, 0.42 * s, 0.32 * s, ['#1d5a40', '#2c7a4e', '#4c9a58', '#7fbc62'][(i * 7 + Math.round(x * 20)) % 4]!, 10); }
  for (const [x, y, s] of [[0.26, 0.78, 1], [0.46, 0.56, 0.7], [0.12, 0.52, 0.6]] as const) { const at = (a: number, b: number) => [x + (a * s) / W, y + (b * s) / H] as const; flat([at(-1.5, 0.9), at(-0.6, 0.72), at(0, 0), at(0.75, 1), at(1.7, 1.3), at(0.95, 0.2), at(1.2, -0.16), at(0.2, -0.3), at(-0.5, -0.25)], '#fffdf4'); blob(x + (1.2 * s) / W, y - (0.14 * s) / H, 0.1 * s, 0.1 * s, '#d8402c', 8); flat([at(1.7, 1.3), at(1.25, 0.72), at(1.35, 1.12)], '#23252e'); }
  for (const [y, n] of [[0.965, 9], [0.6, 5], [0.27, 6]] as const) for (let i = 0; i < n; i++) blob(r(), y + (r() - 0.5) * 0.04, 1 + r() * 1.5, 0.24 + r() * 0.16, i % 2 ? '#f4ce6a' : '#ecbc50', 16);
  // Its frame
  for (const [a, b, c, d] of [[0, 0, 0.03, 1], [0.97, 0, 1, 1], [0, 0, 1, 0.025], [0, 0.975, 1, 1], [0.485, 0, 0.515, 1]] as const) flat([[a, b], [c, b], [c, d], [a, d]], '#2a1712');
  return kit.merge();
}
const screens = new Map<number, THREE.BufferGeometry>();
const temple: Build = (m, g, site, w, k) => {
  const { from, to, group, glow } = site, at = setter(g), kit = new Kit(), shine = new Kit(), out = new Kit();
  const drum = (rad: number, h: number, n = 14, rows = 1) => new THREE.CylinderGeometry(rad, rad, h, n, rows, true);
  const lamps: Lamp[] = [];
  const near = { from: from - 24, to: to + 24 };
  for (const [s] of every(m.from + 12, 12, near)) if (s < m.to - 4) for (const side of [-1, 1]) lamps.push({ p: g.place(s, side * 7.8, 12.4), c: hue('#ffb860').multiplyScalar(1.3), r: 6 }, { p: g.place(s - 6, side * 16, 5), c: hue('#ffcf8a').multiplyScalar(0.85), r: 7 });
  for (const e of [m.from, m.to]) if (e > from - 50 && e < to + 50) for (const y of [4, 10]) lamps.push({ p: g.place(e + (e === m.from ? 4 : -4), 0, y), c: hue('#fff0c0').multiplyScalar(1.9), r: 13 });
  const dim = (n: THREE.Vector3) => blend('#8a5a48', '#c89a86', n.y * -0.4 + 0.5).multiplyScalar(0.7);
  // Along it, in short lengths that follow the road
  const beam = (d: number, y: number, h: number, wide: number, color: string, into = kit) => { for (let s = from; s < to - 1e-6; s += 6) into.add(new THREE.BoxGeometry(wide, h, 6.15), color, at(s + 3, d, y)); };
  for (const [s, i] of every(m.from + 6, 12, site)) for (const side of [-1, 1]) {
    const d = side * 10.6;
    kit.add(drum(0.95, HIGH - 1, 16, 7), RED, at(s, d, HIGH / 2)).add(new THREE.CylinderGeometry(1.35, 1.35, 0.7, 14), '#8a8078', at(s, d, 0.35)).add(new THREE.CylinderGeometry(1.12, 1.12, 0.5, 14), GOLD, at(s, d, 0.95));
    for (const [y, c] of [[HIGH - 3.4, GOLD], [HIGH - 4.4, GREEN], [HIGH - 5, '#2a4f9a'], [HIGH - 5.6, GOLD]] as const) kit.add(drum(1.0, 0.52, 14), c, at(s, d, y));
    // Brackets, stepping out to the beams
    for (let q = 0; q < 3; q++) {
      const c = q % 2 ? GREEN : RED, y = HIGH - 2.4 + q * 0.7, l = 1.4 + q * 1.5;
      kit.add(new THREE.BoxGeometry(l, 0.55, 0.7), c, at(s, d, y)).add(new THREE.BoxGeometry(0.7, 0.55, l), c, at(s, d, y));
      for (const e of [-1, 1]) kit.add(new THREE.BoxGeometry(0.12, 0.4, 0.5), GOLD, at(s, d + e * (l / 2 + 0.06), y));
    }
    kit.add(new THREE.BoxGeometry(0.7, HIGH, 0.7, 1, 4), DARK, at(s, side * WALL, HIGH / 2));
    // A lantern of gold and paper, clear of whatever's jumped
    if (s + 6 > m.to - 8) continue;
    const [l, y] = [side * 7.8, 13.6], six = (a: number, b: number, h: number) => new THREE.CylinderGeometry(a, b, h, 6);
    kit.add(drum(0.04, HIGH - y - 0.9, 4), '#2a1c18', at(s + 6, l, (HIGH + y) / 2 + 0.4)).add(six(0.3, 1.15, 0.5), GOLD, at(s + 6, l, y + 1)).add(six(0.8, 0.5, 0.25), GOLD, at(s + 6, l, y - 0.88)).add(new THREE.ConeGeometry(0.16, 0.9, 5), '#c5301f', at(s + 6, l, y - 1.4));
    shine.add(six(0.78, 0.66, 1.5), '#ffdf98', at(s + 6, l, y));
    glow.disc(g.place(s + 6, l, y), 7, '#ffb050', 0.42);
    void i;
  }
  for (const side of [-1, 1]) for (const [d, y, h, wide, c] of [[10.6, HIGH - 0.4, 0.9, 1.1, RED], [10.6, HIGH - 7, 0.7, 0.5, RED], [WALL, 9.4, 0.6, 0.8, DARK], [WALL, 0.5, 1, 0.8, DARK], [WALL, 14.6, 0.5, 0.6, DARK]] as const) beam(side * d, y, h, wide, c);
  for (const [s] of every(m.from + 0.9, 1.8, site)) for (const side of [-1, 1]) kit.add(new THREE.TorusGeometry(0.72, 0.12, 4, 10).rotateY(Math.PI / 2), GOLD, at(s, side * 10.6, HIGH - 6));
  for (const [s, i] of every(m.from, 6, site)) kit.add(new THREE.BoxGeometry(WALL * 2, 0.5, 0.5, 10), i % 2 ? RED : DARK, at(s, 0, HIGH - 0.1));
  // Paper screens, the ceiling, and polished boards to the walls
  const tone = () => hue('#fff');
  const put = (shape: THREE.BufferGeometry, material: THREE.Material = k.flow) => group.add(new THREE.Mesh(shape, material));
  for (const side of [-1, 1]) for (const [y0, y1, a, b] of [[1, 9.2, 0, 1], [9.7, 14.4, 0.3, 1]] as const) put(glowing(weave(g.place.bind(g), {
    rows: 12, cols: 1, to: (s) => g.place(s, 0, 6), at: (i, j) => [from + i * 4, side * (WALL - 0.1), j ? y1 : y0], tone, flow: (s, _d, y, _i, j) => [s - m.from, y / 1.17, j ? b : a, FLOW.paper],
  }), 1));
  put(bake(weave(g.place.bind(g), {
    rows: 12, cols: 12, to: (s) => g.place(s, 0, 6), at: (i, j) => [from + i * 4, lerp(-WALL, WALL, j / 12), HIGH + 0.2], tone, flow: (s, d) => [d / 2.3 + 0.5, (s - m.from) / 2.3, 0, FLOW.squares],
  }), lamps, hue('#a88672'), 0.6));
  for (const side of [-1, 1]) put(glowing(weave(g.place.bind(g), {
    rows: 24, cols: 6, at: (i, j) => { const s = from + i * 2, edge = side < 0 ? g.road.edges(s)[0] - 0.9 : g.road.edges(s)[1] + 0.9; return [s, lerp(edge, side * WALL, j / 6), 0.02]; }, tone: () => hue('#f2dcc8'),
    flow: (s, d) => [d, s - m.from, 0.5 * Math.exp(-(m.to - s) / 22) * Math.exp(-((d / 9) ** 2)), FLOW.boards],
  }), 1));
  // Either end: a wall of gold screens with the way through between
  for (const e of [m.from, m.to]) {
    if (e < from - 1e-6 || e > to + 1e-6 || (e === from && e !== m.from) || (e === to && e !== m.to)) continue;
    const face = e === m.from ? 1 : -1, s = e + face * 1.4;
    for (const side of [-1, 1]) {
      let art = screens.get(side);
      if (!art) screens.set(side, (art = screen(side)));
      kit.add(art, colorsOf(art), at(s + face * 0.12, side * DOOR, 0.3, face > 0 ? Math.PI : 0, V(face > 0 ? -1 : 1, 1, 1)));
      kit.add(new THREE.BoxGeometry(0.8, TALL, 1), GOLD, at(s, side * (DOOR - 0.2), TALL / 2 + 0.3));
      out.add(new THREE.BoxGeometry(1.5, TALL + 2, 1.5), RED, at(e + face * 0.4, side * (DOOR + 0.35), TALL / 2 + 0.6)).add(new THREE.BoxGeometry(1.9, 1.2, 1.9), '#b8aea0', at(e + face * 0.4, side * (DOOR + 0.35), 0.3));
      // Outside: white plaster, red posts and barred windows
      out.add(new THREE.BoxGeometry(WALL + 3 - DOOR, HIGH, 0.7), '#f0e4cc', at(e + face * 0.9, side * (DOOR + (WALL + 3 - DOOR) / 2), HIGH / 2));
      for (let q = 1; q < 4; q++) out.add(new THREE.CylinderGeometry(0.6, 0.6, HIGH, 10, 1, true), RED, at(e + face * 0.5, side * (DOOR + q * 4.4), HIGH / 2));
      for (const y of [0.8, 8.6, 14.8]) out.add(new THREE.BoxGeometry(WALL + 3 - DOOR, y < 1 ? 1.4 : 0.8, 1), y < 1 ? '#a89c8c' : RED, at(e + face * 0.6, side * (DOOR + (WALL + 3 - DOOR) / 2), y));
      for (let q = 0; q < 2; q++) for (let b = 0; b < 8; b++) out.add(new THREE.BoxGeometry(0.16, 4.8, 0.3), GREEN, at(e + face * 0.45, side * (DOOR + 1.4 + q * 4.4 + b * 0.42), 4.8));
    }
    kit.add(new THREE.BoxGeometry(WALL * 2, 0.8, 1.2, 14), RED, at(s, 0, TALL + 0.7)).add(new THREE.BoxGeometry(WALL * 2, 0.3, 1.3, 14), GOLD, at(s, 0, TALL + 1.2)).add(new THREE.BoxGeometry(WALL * 2, HIGH - TALL - 1, 0.3, 14, 2), '#7a2a1c', at(s - face * 0.3, 0, (HIGH + TALL + 1) / 2));
    for (let d = -WALL + 0.9; d < WALL; d += 1.8) kit.add(new THREE.TorusGeometry(0.8, 0.12, 4, 12), GOLD, at(s, d, TALL + 2.5));
    out.add(new THREE.BoxGeometry(DOOR * 2 + 2.6, HIGH - TALL, 1), '#f0e4cc', at(e + face * 0.8, 0, (HIGH + TALL) / 2 + 0.4)).add(new THREE.BoxGeometry(DOOR * 2 + 3.4, 1.3, 1.6), RED, at(e + face * 0.4, 0, TALL + 1.1)).add(new THREE.BoxGeometry(DOOR * 2 + 3.4, 0.3, 1.7), GOLD, at(e + face * 0.4, 0, TALL + 1.9));
    for (let d = -9; d <= 9; d += 3) for (let q = 0; q < 2; q++) out.add(new THREE.BoxGeometry(1.1 + q * 0.9, 0.5, 1.6 + q), q ? RED : GREEN, at(e + face * 0.2, d, HIGH - 1.7 + q * 0.7));
    const roofs = new Kit();
    cover(roofs, 0, 27, 7.5, 17, 0.3, 9, 2.6, 0.7);
    const roof = roofs.merge();
    out.add(roof, colorsOf(roof), at(e + face * 5.5, 0, HIGH));
  }
  // The rest of the roof, as it's seen over the top of the gate
  put(weave(g.place.bind(g), { rows: 6, cols: 6, at: (i, j) => { const u = j / 3 - 1; return [from + i * 8, u * 22, lerp(27, HIGH - 0.6, Math.abs(u) ** 0.85)]; }, tone: (s, d) => blend('#4c6068', '#7c9094', 0.35 + 0.65 * noise(s * 0.9, d)) }), w.solid);
  put(bake(kit.merge(), lamps, dim, 0.4), k.solid);
  if (shine.any) put(glowing(shine.merge(), 1.15), k.solid);
  if (out.any) put(out.merge(), w.solid);
  const r = seeded(from + 9);
  for (let i = 0; i < 26; i++) glow.disc(g.place(from + r() * (to - from), (r() - 0.5) * 18, 1 + r() * 13), 0.1 + r() * 0.12, '#fff0c8', 0.9);
  return nothing();
};
/** Puts a shape that's in colour already into a kit as it is. */
export function colorsOf(g: THREE.BufferGeometry) {
  const c = g.attributes.color!, one = new THREE.Color(), was = g.index;
  return (_x: number, _y: number, _z: number, i: number) => one.fromBufferAttribute(c as THREE.BufferAttribute, was ? was.getX(i) : i);
}

// ---- Under the sea

const [TUBE, UP, LEAN] = [11, 2.8, 0.13];
const arc = (n: number, big = TUBE) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(-LEAN * Math.PI, (1 + LEAN) * Math.PI, i / n); return [Math.cos(a) * big, UP + Math.sin(a) * big * 1.06] as const; });
/** How far in the water starts. */
const THROAT = 144;
const bed = (s: number, d: number) => -3.4 + 2.4 * (fbm(s * 0.05 + 3, d * 0.05, 3) - 0.5) + smooth(Math.abs(d), 14, 60) * 17 * smooth(fbm(s * 0.02 + 9, d * 0.02, 4), 0.28, 0.72) + smooth(Math.abs(d), 46, 66) * 8;
const CORAL = ['#ff6a7a', '#ff9a4a', '#ffd05a', '#c46aff', '#ff7ac8', '#5ae0c0', '#7a8aff'];
const water = (n: THREE.Vector3) => blend('#5a9ad4', '#d8fbf4', clamp(n.y * 0.55 + 0.45, 0, 1) ** 1.5);

/** A fish, about a metre long, nose first along -z. */
const fishes: THREE.BufferGeometry[] = [];
function fish(kind: number) {
  if (fishes[kind]) return fishes[kind]!;
  const kit = new Kit(), flat = [0.34, 0.2, 0.5][kind]!, tall = [0.6, 1, 0.34][kind]!;
  kit.add(shaped(new THREE.SphereGeometry(0.5, 8, 6), (v) => { const t = v.z + 0.5; v.x *= flat; v.y *= tall * (1 - 0.35 * t); }), (_x, y, z) => blend('#fff', '#5a6a80', smooth(y, 0.05, 0.22) * 0.75).multiplyScalar(kind === 1 && Math.abs(Math.sin(z * 9)) < 0.45 ? 0.3 : 1));
  const tail = new THREE.Shape([[0, 0], [0.42, 0.34], [0.32, 0], [0.42, -0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
  kit.add(new THREE.ShapeGeometry(tail).rotateY(-Math.PI / 2).translate(0, 0, 0.42), '#e8e0d0');
  const fin = new THREE.Shape([[-0.12, 0], [0.12, 0.2], [0.26, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  kit.add(new THREE.ShapeGeometry(fin).rotateY(-Math.PI / 2).translate(0, tall * 0.44, 0), '#d8d0c0');
  return (fishes[kind] = bodied(kit.merge(), 0.5, 0.9, 0.24, 0));
}
/** Says how each part of a swimmer bends: from its nose to its tail. */
function bodied(g: THREE.BufferGeometry, nose: number, tail: number, bend: number, whale: number) {
  const p = g.attributes.position!, body = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) body.set([clamp((p.getZ(i) + nose) / (nose + tail), 0, 1), bend, whale], i * 3);
  g.setAttribute('body', new THREE.BufferAttribute(body, 3));
  return glowing(g, 1);
}
/** A humpback, 24 m long: a deep chest and jaw tapering to a slim tail, long flippers, and flukes that lie flat. */
let great: THREE.BufferGeometry | null = null;
function whale() {
  if (great) return great;
  const kit = new Kit();
  // Down her length, from the tip of the jaw: how wide, how far up and down from the middle, and where that is
  const lines = [[0, 0.12, 0.14, 0.2, -0.1], [0.05, 0.95, 0.5, 0.85, -0.08], [0.13, 1.6, 0.85, 1.5, 0], [0.24, 2.05, 1.3, 1.95, 0.05], [0.36, 2.15, 1.55, 2.0, 0.1], [0.5, 1.85, 1.5, 1.65, 0.15], [0.63, 1.3, 1.2, 1.1, 0.25], [0.76, 0.75, 0.85, 0.7, 0.35], [0.88, 0.38, 0.5, 0.45, 0.45], [0.96, 0.2, 0.3, 0.28, 0.5], [1, 0.1, 0.14, 0.14, 0.5]] as const;
  const at = (t: number, k: number) => { let i = 1; while (i < lines.length - 1 && lines[i]![0] < t) i++; const [a, b] = [lines[i - 1]!, lines[i]!]; const f = smooth((t - a[0]) / (b[0] - a[0]), 0, 1); return lerp(a[k]!, b[k]!, lerp((t - a[0]) / (b[0] - a[0]), f, 0.4)); };
  const LONG = 23, [rows, round] = [40, 26];
  const body = shaped(new THREE.CylinderGeometry(1, 1, 1, round, rows, true), (v) => {
    const t = clamp(0.5 - v.y, 0, 1), a = Math.atan2(v.x, v.z), [s, c] = [Math.sin(a), Math.cos(a)];
    const pleat = c < 0 && t < 0.52 ? 1 - 0.035 * (0.5 + 0.5 * Math.cos(a * 22)) * smooth(-c, 0.15, 0.5) * smooth(t, 0.52, 0.42) : 1;
    v.set(s * at(t, 1) * pleat, at(t, 4) + (c > 0 ? c * at(t, 2) : c * at(t, 3) * pleat), (t - 0.5) * LONG);
  });
  kit.add(body, (x, y, z) => {
    const t = z / LONG + 0.5, under = -(y - at(t, 4)) / at(t, 3);
    const c = blend('#1f4f96', '#3f7cc4', noise(x * 0.8 + 5, z * 0.35)).lerp(hue('#f4fbff'), smooth(under + 0.16 * Math.sin(z * 0.8), 0.3, 0.75) * smooth(t, 0.86, 0.5));
    // The line of her mouth, and the knobs on her jaw
    return c.lerp(hue('#123460'), Math.abs(under - 0.18 - t * 0.9) < 0.05 && t < 0.24 ? 0.7 : 0).lerp(hue('#a8cce8'), t < 0.14 && under < 0 && noise(x * 5, z * 5) > 0.72 ? 0.5 : 0);
  });
  const blade = (points: [number, number][], thick: number, place: THREE.Matrix4, top: string, tip: string) => {
    const shape = new THREE.Shape(new THREE.CatmullRomCurve3(points.map(([x, y]) => V(x, y)), true, 'catmullrom', 0.4).getPoints(26).map((p) => new THREE.Vector2(p.x, p.y)));
    const long = Math.max(...points.map((p) => p[0]));
    kit.add(new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelSize: 0.08, bevelThickness: thick * 0.6, bevelSegments: 1 }).translate(0, 0, -thick / 2), (x, _y, z) => blend(top, tip, smooth(x / long, 0.35, 1) * 0.6 + (z < 0 ? 0.4 : 0)), place);
  };
  const lie = (x: number, y: number, z: number, side: number, droop: number, back: number) => new THREE.Matrix4().compose(V(side * x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)).premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -side * back, -side * droop, 'YZX'))), V(side, 1, 1));
  for (const side of [-1, 1]) {
    // Points are out from the body, then back towards the tail
    blade([[0, -0.75], [2.2, -0.5], [4.6, 0.25], [6.6, 1.3], [7.3, 2.1], [6, 1.9], [3.8, 1.3], [1.6, 0.85], [0, 0.8]], 0.14, lie(1.75, -0.75, -4.6, side, 0.42, 0.25), '#2f68b0', '#f4fbff');
    blade([[0, -0.5], [1.3, -0.25], [2.9, 0.65], [3.9, 1.9], [2.9, 1.55], [1.4, 1.2], [0, 1.45]], 0.1, lie(0.05, 0.5, 10.6, side, -0.06, 0.1), '#2a5ea6', '#4f8cd0');
    kit.add(new THREE.SphereGeometry(0.13, 7, 5), '#0c1c30', new THREE.Matrix4().makeTranslation(side * 1.72, -0.42, -7.7));
  }
  const back = new THREE.Shape([[-0.9, 0], [0.1, 0.55], [0.75, 0.75], [0.6, 0.3], [0.95, 0]].map(([x, y]) => new THREE.Vector2(x, y)));
  kit.add(new THREE.ExtrudeGeometry(back, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 1 }).rotateY(-Math.PI / 2), '#24599f', new THREE.Matrix4().makeTranslation(0.05, 1.42, 4));
  return (great = bodied(kit.merge(), LONG / 2, LONG / 2 + 1.5, 2.1, 1));
}

/** The cave down to it, wide at first and closing to the glass, one side of the road over to the other. */
const [KERB, VAULT] = [4, 40];
function cave(m: Mark, g: Ground, s: number, j: number) {
  const i = inward(m, s), n = VAULT + KERB * 2, big = lerp(lerp(9.6, 16.5, smooth(i, 0, 84)), TUBE + 0.5, smooth(i, 104, THROAT));
  const rough = 1 - smooth(i, 118, THROAT), k = clamp(j - KERB, 0, VAULT), [ax, ay] = arc(VAULT, 1)[k]!;
  const r = big * (1 + rough * smooth(i, 0, 30) * (0.34 * (fbm(s * 0.045 + 7, k * 0.13, 4) - 0.5) + 0.06 * (noise(s * 0.3, k * 0.6) - 0.5))), [d, y] = [ax * r, UP + (ay - UP) * r];
  if (j >= KERB && j <= n - KERB) return { d, y };
  const side = j < KERB ? 1 : -1, t = (side > 0 ? j : n - j) / KERB, start = side > 0 ? g.road.edges(s)[1] : g.road.edges(s)[0];
  return { d: lerp(start + side * 0.8, d, t), y: lerp(-0.12, y, t ** 2) + 0.3 * noise(s * 0.4, side * t * 3) * smooth(t, 0.3, 1) };
}
const reef: Build = (m, g, site, w, k, day) => {
  const { from, to, group, glow } = site, at = setter(g), r = seeded(from * 7 + 3);
  const [a, b] = [Math.max(from, m.from + THROAT), Math.min(to, m.to - THROAT)];
  const put = (shape: THREE.BufferGeometry, material: THREE.Material) => group.add(new THREE.Mesh(shape, material));
  let more = nothing();
  const above = V();
  // Kerbs with a line of light
  const pale = hue('#cfeaf0');
  for (const side of [-1, 1]) {
    const edge = (s: number) => (side < 0 ? -g.road.edges(s)[0] : g.road.edges(s)[1]);
    const line = [[0.75, 0], [0.95, 0.5], [1.5, 0.56], [2.6, 0.3], [TUBE - ROAD_HALF - 0.6, 0.1]] as const;
    // They come up out of the sand, and their light with them
    // From outside the road's edge, not up through it
    const rise = (s: number) => smooth(inward(m, s), 104, 140), away = (s: number) => 0.75 * (1 - smooth(rise(s), 0.55, 1)), below = (s: number) => 0.7 * (1 - smooth(rise(s), 0, 0.6)), sand = (s: number, d: number) => blend('#c08a58', '#8a6a5a', noise(s * 0.4, d)).lerp(pale, smooth(inward(m, s), 100, 136));
    put(bake(weave(g.place.bind(g), { rows: 24, cols: 4, to: (s) => g.place(s, 0, 5), at: (i, j) => { const s = from + i * 2; return [s, side * (edge(s) + line[j]![0] + away(s)), line[j]![1] * rise(s) - below(s)]; }, tone: (s, d) => sand(s, d) }), [], (n) => blend('#4c8cb0', '#c8f4ff', n.y * 0.6 + 0.4)), k.solid);
    put(glowing(weave(g.place.bind(g), { rows: 24, cols: 1, to: (s) => g.place(s, 0, 5), at: (i, j) => { const s = from + i * 2; return [s, side * (edge(s) + 0.84 + j * 0.05 + away(s)), (0.26 + j * 0.14) * rise(s) - below(s)]; }, tone: (s) => hue('#8ffff0').multiplyScalar(rise(s)) }), 1.2), k.solid);
  }
  const hoops = new Kit();
  const hoop = (s: number, big: number, thick: number, color: string, into = hoops) => into.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc(26, big).map(([d, y]) => g.place(s, d, y))), 34, thick, 5), color);
  if (a >= b || a > from || b < to) {
    // The way down and the way up: rock, wetter and bluer the nearer the water, with its light on the walls. It ends
    // raggedly, with the sea behind it.
    const N = VAULT + KERB * 2, cut = dig(m, g, site, w, N, 2, (s, j) => cave(m, g, s, j)), earth = new THREE.Color(), v = V(), dim = (n: THREE.Vector3) => blend('#2c4a70', '#6a9cc0', n.y * 0.5 + 0.5);
    more = cut.more;
    const end = to - m.from === THROAT ? 1 : m.to - from === THROAT ? -1 : 0, lamps: Lamp[] = [];
    for (const [e, o] of [[m.from, 1], [m.to, -1]] as const) for (const [q, c, r1] of [[DOWN.shut, '#ffe4c4', 12], [THROAT + 4, '#50d0ff', 17], [THROAT - 18, '#38a8f0', 12]] as const) if (Math.abs(e + o * q - (from + to) / 2) < 90) lamps.push({ p: g.place(e + o * q, 0, 7), c: hue(c).multiplyScalar(q === DOWN.shut ? 0.5 : 1.3), r: r1 });
    put(bake(weave(g.place.bind(g), {
      rows: 24, cols: N, to: (s) => g.place(s, 0, 4), keep: cut.keep,
      at: (i, j) => {
        const s = from + i * 2, p = cut.row(clamp(s, m.from, m.to)).points[j]!, t = end > 0 ? i / 24 : end < 0 ? 1 - i / 24 : 0;
        return [clamp(s, m.from, m.to) + end * smooth(t, 0.55, 1) * 15 * fbm(j * 0.2 + m.id, 4, 2), p.d, p.y];
      },
      tone: (s, d, y, n) => {
        const below = cut.level(s, d) - y, u = smooth(inward(m, s) + (fbm(s * 0.1, d * 0.2 + y * 0.2, 3) - 0.5) * 34, 70, 136);
        g.place(s, d, y, v);
        g.soil(s, v.x, -v.z, 14, 20, 6, earth);
        const rock = blend('#8a7068', '#b89a88', fbm(s * 0.1, d * 0.2 + y * 0.3, 3)).lerp(blend('#3f7488', '#94bcc4', fbm(s * 0.13 + 9, d * 0.3 + y * 0.25, 3)), u).multiplyScalar(0.75 + 0.5 * noise(s * 0.5, d * 0.7 + y * 0.6));
        return sunlit(m, s, n, below, layered(s, d, y, below, rock, earth), dim, day);
      },
      flow: (s) => [0, 0, 1.3 * smooth(inward(m, s), 92, 140), FLOW.sea],
    }), lamps, dim, 0.4), k.flow);
    // It glows with what lives on it
    for (let q = 0; q < 46; q++) { const s = from + r() * (to - from), i = inward(m, s); if (i < DOWN.shut + 6 || r() > smooth(i, 100, 140)) continue; const p = cave(m, g, s, KERB + Math.floor(r() * VAULT)); glow.disc(g.place(s, p.d * 0.96, p.y), 0.25 + r() * 0.5, r() < 0.5 ? '#6affe0' : '#58c8ff', 1.1); }
    for (const q of [-12, -4]) if (end) for (const [d, y] of arc(5)) glow.disc(g.place((end > 0 ? to : from) + end * q, d * 0.95, y), 9, '#40c8ff', 0.16);
    // The rock it comes out of, as far as there's anything to see
    if (end) put(bake(collar(g, end > 0 ? to : from, -end, arc(30, TUBE + 0.4), 62, (s, d, y) => blend('#5a7a8a', '#b8a0a8', fbm(d * 0.05 + s, y * 0.07, 2)), 14, DOWN.deep - 1.5), [], (n) => water(n).multiplyScalar(0.8)), k.solid);
    if (a >= b) return more;
  }
  // The top of the water, from below: light coming through it, and nothing of the land over it
  put(bake(weave(g.place.bind(g), {
    rows: (b - a) / 4, cols: 16, to: (s) => g.place(s, 0, 0),
    at: (i, j) => { const s = a + i * 4, d = (j / 8 - 1) * 132; g.place(s, d, 0, above); return [s, d, Math.min(g.height(s, d, above.x, -above.z) - g.road.y(s), DOWN.deep + 4) - 2.5]; },
    tone: (s, d) => blend('#3fc4e0', '#a8f2f6', fbm(s * 0.03, d * 0.03, 2)), flow: () => [0, 0, 1.5, FLOW.sea],
  }), [], hue('#ffffff')), k.flow);
  // The floor of the sea, in dunes, with light dancing over it
  const rows = Math.max(1, Math.round((b - a) / 3)), across = 40;
  const lies = (j: number) => { const u = (j / across) * 2 - 1; return Math.sign(u) * (Math.abs(u) ** 1.5 * 76); };
  put(bake(weave(g.place.bind(g), {
    rows, cols: across, at: (i, j) => { const s = a + ((b - a) * i) / rows, d = lies(j); return [s, d, bed(s, d)]; },
    tone: (s, d, y) => blend('#f0dfae', '#4a8a96', smooth(y, 0, 9)).multiplyScalar(0.9 + 0.2 * noise(s * 0.3, d * 0.3)), flow: () => [0, 0, 1, FLOW.sea],
  }), [], water), k.flow);
  // Glass, held by pale hoops
  put(weave(g.place.bind(g), { rows, cols: 28, to: (s) => g.place(s, 0, 4), at: (i, j) => { const [d, y] = arc(28)[j]!; return [a + ((b - a) * i) / rows, d, y]; }, tone: () => pale }).deleteAttribute('color'), k.glass);
  for (const [s] of every(m.from + THROAT, 16, { from: a, to: b + 0.1 })) { hoop(s, TUBE + 0.06, 0.26, '#f4fdff'); hoop(s + 0.8, TUBE + 0.03, 0.1, '#e0f4f8'); }
  for (const u of [-0.42, 0, 0.42]) { const [d, y] = [Math.sin(u) * TUBE, UP + Math.cos(u) * TUBE * 1.06]; hoops.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => g.place(a + ((b - a) * i) / 8, d, y))), 16, 0.08, 4), '#dff4f4'); }
  put(bake(hoops.merge(), [], (n) => water(n).lerp(hue('#fff'), 0.3)), k.solid);

  // Coral in every colour, in gardens rather than singly
  const reefs = new Kit(), up = V(0, 1, 0), light = (c: string) => blend(c, '#fff', 0.4);
  const branch = (p: THREE.Vector3, dir: THREE.Vector3, len: number, wide: number, c: string, deep: number) => {
    const q = p.clone().addScaledVector(dir, len);
    reefs.add(new THREE.CylinderGeometry(wide * (deep ? 0.72 : 0.5), wide, len, 5, 1, true), (_x, y) => blend(c, '#fff', 0.12 + 0.2 * smooth(y / len, -0.5, 0.5) * (deep ? 0.4 : 2)), new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(up, dir), V(1, 1, 1)));
    if (deep) for (let i = 0; i < 3; i++) branch(q, dir.clone().add(V((r() - 0.5) * 1.3, r() * 0.35, (r() - 0.5) * 1.3)).normalize(), len * 0.72, wide * 0.72, c, deep - 1);
  };
  const span = b - a, floor = (s: number, d: number) => bed(s, d);
  for (let i = 0; i < span * 0.55; i++) {
    const side = i % 2 ? 1 : -1, s = a + r() * span, d = side * (12.4 + r() ** 1.8 * 22), y = floor(s, d) - 0.3, c = CORAL[Math.floor(noise(s * 0.05 + 3, d * 0.06) * 5.9 + r() * 1.6) % 7]!, size = (0.9 + r() * 1.2) * (1 + Math.abs(d) * 0.012);
    const kind = Math.floor(r() * 5);
    if (kind < 2) for (let q = 0; q < 3; q++) branch(g.place(s + (r() - 0.5), d + (r() - 0.5), y), V((r() - 0.5) * 1.1, 1, (r() - 0.5) * 1.1).normalize(), size, 0.2 * size, c, 2);
    else if (kind === 2) reefs.add(stone(1.5 * size, i, 0.18, 3), (x, yy, z) => hue(c).multiplyScalar(0.75 + 0.5 * Math.abs(Math.sin(Math.atan2(x, z) * 9 + yy * 5))), at(s, d, y + 0.5));
    else if (kind === 3) for (let q = 0; q < 5; q++) { const h = (1.4 + r() * 2.2) * size; reefs.add(new THREE.CylinderGeometry(0.42 * size, 0.24 * size, h, 8, 1, true), (_x, yy) => blend(c, '#fff0c0', 0.5 * smooth(yy / h, 0, 0.5)), at(s + (r() - 0.5) * 2, d + (r() - 0.5) * 2, y + h / 2)); }
    // A fan
    else reefs.add(shaped(new THREE.CircleGeometry(1.6 * size, 12, 0, Math.PI), (v) => { v.z = 0.25 * Math.sin(v.x * 2) * v.y; }), (x, yy) => blend(c, light(c), Math.abs(Math.sin(Math.atan2(x, yy) * 12)) * 0.8), at(s, d, y, r() * 1.4 - 0.7));
  }
  for (let i = 0; i < span * 0.3; i++) { const side = i % 2 ? 1 : -1, s = a + r() * span, d = side * (15 + r() * 40), z = 1.6 + r() * 3; reefs.add(stone(z, i + 40, 0.5, 2), (x, yy) => blend('#4c7f90', '#c890b0', noise(x, yy) * 0.7), at(s, d, floor(s, d))); }
  for (let i = 0; i < span * 0.42; i++) {
    const side = i % 2 ? 1 : -1, s = a + r() * span, d = side * (14 + r() * 30), h = 4 + r() * 10;
    const leaf = shaped(new THREE.PlaneGeometry(0.9, h, 1, 9).translate(0, h / 2, 0), (v) => { const t = v.y / h; v.x = v.x * (0.4 + Math.sin(t * 3.1)) + Math.sin(t * 5 + i) * 1.1 * t; v.z = Math.cos(t * 4 + i) * 0.8 * t; });
    reefs.add(leaf, (_x, yy) => blend('#1f7a5a', '#c4e070', smooth(yy / h, 0.1, 1)), at(s, d, floor(s, d) - 0.5, r() * 3));
  }
  if (reefs.any) put(bake(reefs.merge(), [], water), k.solid);

  // Schools of fish, each a cloud of its own kind going the same way, and now and then a whale with her calf
  const e = new THREE.Euler(), q = new THREE.Quaternion(), v = V();
  const swim = (shape: THREE.BufferGeometry, list: { s: number; d: number; y: number; turn: number; tip: number; size: number; c: string }[]) => {
    const many = new THREE.InstancedMesh(shape, k.fish, list.length), one = new THREE.Matrix4();
    list.forEach((f, i) => { many.setMatrixAt(i, one.compose(g.place(f.s, f.d, f.y, v), q.setFromEuler(e.set(f.tip, -g.road.at(f.s).h + f.turn, 0, 'YXZ')), V(f.size, f.size, f.size))); many.setColorAt(i, hue(f.c)); });
    many.computeBoundingSphere();
    many.boundingSphere!.radius += 48;
    group.add(many);
  };
  const KINDS = [[0, ['#ffb02a', '#ffd84a', '#ff8a2a'], 1.1], [1, ['#ffe04a', '#fff6d0', '#ffd02a'], 1], [2, ['#a8e0ff', '#d8f4ff', '#7ac0f0'], 0.8], [0, ['#ff6a8a', '#ffa0b0', '#ff8a70'], 0.95], [1, ['#5a9aff', '#8ad0ff', '#ffe04a'], 1.05], [2, ['#ffffff', '#c8f0ff', '#a0d8f0'], 1.1]] as const;
  const schools = new Map<number, Parameters<typeof swim>[1]>();
  for (let i = 0; i < Math.round(span / 9); i++) {
    const [kind, tones, size] = KINDS[Math.floor(r() * KINDS.length)]!, side = i % 2 ? 1 : -1;
    const high = r() < 0.3, s0 = a + ((i + r()) / Math.round(span / 9)) * span, d0 = high ? (r() - 0.5) * 22 : side * (15.5 + r() * 9), y0 = high ? 19 + r() * 5 : 1 + r() * 10;
    const turn = (r() < 0.7 ? 0 : Math.PI) + (r() - 0.5) * 0.7, n = 26 + Math.floor(r() * 26), list = schools.get(kind) ?? [];
    for (let j = 0; j < n; j++) { const [u, o] = [r() * 6.283, r() ** 0.6]; list.push({ s: s0 + Math.cos(u) * o * 9, d: d0 + Math.sin(u) * o * 3.6, y: y0 + (r() - 0.5) * 5 * (1 - o * 0.6), turn: turn + (r() - 0.5) * 0.3, tip: (r() - 0.5) * 0.2, size: size * (1.1 + r() * 0.6), c: tones[j % 3]! }); }
    schools.set(kind, list);
  }
  for (const [kind, list] of schools) swim(fish(kind), list);
  for (const [s, i] of every(m.from + THROAT + 64, 132, site)) if (s < m.to - THROAT - 50) {
    // Right over the road and across it, her calf by her side
    const side = i % 2 ? 1 : -1, turn = -side * 1.05;
    swim(whale(), [{ s: s + 30, d: side * 5, y: 23.5, turn, tip: 0.06, size: 1.1, c: '#ffffff' }, { s: s + 12, d: side * 11, y: 20, turn: turn - side * 0.1, tip: 0.1, size: 0.45, c: '#e8f8ff' }]);
  }
  for (let i = 0; i < span * 0.7; i++) glow.disc(g.place(a + r() * span, (r() < 0.5 ? -1 : 1) * (12 + r() * 16), -2 + r() * 24), 0.16 + r() * 0.34, '#dffcff', 0.8);
  // Light from above
  for (let i = 0; i < span / 9; i++) { const [s, d, wide] = [a + r() * span, lerp(-34, 34, r()), 1.6 + r() * 2.4]; glow.pool((x, y) => g.place(s + (y + 1) * 9 + x * wide * 0.4, d + (y + 1) * 5 + x * wide, -4 + (y + 1) * 15), '#a8f4ff', 0.2); }
  return more;
};

export const halls = { lava, temple, reef };
/** The hill each is in, or the level land it's under: how high, how far out it's level and where it's as it was; and how
 * far out there's to be no ground, that far from the nearer end. */
const cutting = (i: number) => (i < DOWN.shut + 22 ? 32 : 0);
export const HALL: Record<Hall, { half: number; high: number; far: number; bare: (inward: number) => number }> = {
  lava: { half: 46, high: 0, far: 92, bare: cutting }, temple: { half: 23, high: 11, far: 66, bare: () => 24 }, reef: { half: 84, high: 0, far: 128, bare: cutting },
};

/** What lies across the road in place of a tree, where there are none: as big, and as solid. */
export function toppled(where: Region | Hall, long: number, seed: number) {
  const kit = new Kit();
  const tube = (r: number, l: number, x: number, color: Parameters<Kit['add']>[1], n = 14, rows = 1) => kit.add(new THREE.CylinderGeometry(r, r, l, n, rows), color, new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(x, 0.56, 0));
  if (where === 'lava') {
    // A column of rock, still hot in its cracks
    for (let x = -long / 2, i = 0; x < long / 2 - 0.1; i++) { const l = Math.min(0.7 + noise(seed, i * 3.1) * 0.9, long / 2 - x); kit.add(new THREE.CylinderGeometry(0.56, 0.56, l * 0.93, 6), blend('#6a5058', '#98797a', noise(i * 1.7, seed)).getStyle(), new THREE.Matrix4().makeRotationZ(Math.PI / 2 + (noise(i, seed) - 0.5) * 0.1).multiply(new THREE.Matrix4().makeRotationY(i * 0.4)).setPosition(x + l / 2, 0.54, 0)); tube(0.45, 0.1, x + l, '#ff7a20', 6); x += l; }
    return kit.merge();
  }
  if (where === 'temple') {
    tube(0.54, long, 0, RED, 18);
    for (const [x, c] of [[-0.42, GOLD], [-0.36, GREEN], [0.36, GREEN], [0.42, GOLD]] as const) tube(0.58, 0.3, x * long, c, 18);
    return kit.merge();
  }
  if (where === 'desert') {
    // A pillar of the cliffs, down
    const g = shaped(new THREE.CylinderGeometry(0.5, 0.58, long, 9, Math.round(long * 2)), (v) => { const a = Math.atan2(v.x, v.z), k = 0.86 + 0.3 * noise(v.y * 1.3 + seed, a * 1.1); v.x *= k; v.z *= k; });
    kit.add(g, (_x, y) => blend('#b8482e', '#ffb884', noise(y * 1.6 + seed, 3)), new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(0, 0.52, 0));
    return kit.merge();
  }
  if (where === 'ice') {
    const g = shaped(new THREE.CylinderGeometry(0.55, 0.6, long, 7, Math.round(long * 1.2)).toNonIndexed(), (v) => { const a = Math.atan2(v.x, v.z), k = 0.8 + 0.4 * noise(v.y * 1.1 + seed, a * 1.4); v.x *= k; v.z *= k; }, false);
    return kit.add(g, (_x, y) => blend('#3fb0ec', '#e8faff', noise(y * 1.8 + seed, 3)), new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(0, 0.52, 0)).merge();
  }
  if (where === 'reef' || where === 'neon' || where === 'star' || where === 'islands') {
    const [body, band] = { reef: ['#eef8fa', '#ff6a5a'], neon: ['#c8cce8', '#ff4ab8'], star: ['#f4ecff', '#8ad8ff'], islands: ['#c99a5e', '#fff4dc'] }[where] as [string, string];
    tube(0.52, long, 0, body, 16);
    for (let x = -long / 2 + 0.35; x < long / 2; x += 0.9) tube(0.56, 0.36, x, band, 16);
    return kit.merge();
  }
  return null;
}
