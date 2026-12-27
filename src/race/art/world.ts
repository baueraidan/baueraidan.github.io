import * as THREE from 'three';
import { LANE, OTHER, PAINT, ROAD_HALF, SEEN, type Block, type Meet, type Road } from '../game';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BARE, CHUNK, deep, DOWN, HALLS, type Hall, type Journey, type Mark, type Region } from '../journey';
import { air, daylight } from './air';
import { bakeds, FLOW } from './baked';
import { BAY, bridge, coast, fall, gallery, tunnel, viaduct, village, works, type Site } from './built';
import { Glows, glows } from './glow';
import { HALL, halls, toppled } from './halls';
import { clamp, fbm, grain, lerp, MELT, mix, noise, paint, seeded, share, smooth, surface, THIN, wind } from './kit';
import { masonry } from './masonry';
import type { Role } from './pack';
import { FLORA, LITTER, SUN, TUFTS, type Nursery, type Plant } from './plants';
import { carve, Pit } from './pit';
import type { Props } from './props';
import { bloom, field, OPEN } from './open';
import { STREETS } from './streets';
import { hall, lantern, pagoda } from './temples';
import { RIVER } from './vista';
import { clearing, heading, iceLay, jungleLay, WILD } from './wild';

/** The land along the road. The game says where the road goes; everything else follows from that, so the same
 * road always has the same land. It's made a slice at a time, just ahead of the car. */
const TILE = 64;
const STEP = 4;
/** How near, straight across, a piece of land has to be before it's wanted. It has melted away well before that. */
const REACH = 425;
/** Nearer than this it's solid. */
export const SOLID = 225;
const BEHIND = 70;
/** How high the wall's stones are laid, before they're stretched to suit. */
const LAID = 5;

/** Where there's no wall by the road, nor a rail. */
/** Where there's no land by it either. */
const VOID = ['star', 'neon', 'islands'] as const;
const TOWN = ['village', 'festival'] as const;
const indoors = (m: Mark | null): m is Mark & { kind: Hall } => !!m && (HALLS as readonly string[]).includes(m.kind);

/** How far in the light of the sea starts to show on the road down to it. */
const SHORE = 62;
/** The lie of the land in places that have their own: how high it is so far out on one side, given what it would be
 * otherwise. `n` is rough and `fine` finer. */
export type Lay = (o: { h: number; out: number; side: number; base: number; n: number; fine: number; x: number; z: number; /** how much of the land there is no land for, 0 to 1 */ bare: number; /** how much of the glacier there is */ wall: number }) => number;
// It holds up the edge of the road until there's something else there, then drops from under it
const gone: Lay = ({ h, out, base, bare }) => { const k = smooth(bare, 0.6, 0.95); return Math.min(h, lerp(base - 0.4, RIVER - 16, smooth(out, -5 * k, 15 - 6 * k))); };
const LAY: Partial<Record<Region, Lay>> = {
  torii: ({ h, out, side, base, n, fine }) => (side < 0 ? lerp(base + 0.1 + smooth(out, 0, 4) * 0.3 + out * (0.1 + n * 0.2) + fine * Math.min(out, 4) * 0.4, h, smooth(out, 20, 46)) : lerp(base + 0.05 + out * 0.09 + fine * Math.min(out, 4) * 0.4, h, smooth(out, 17, 38))),
  flowers: ({ out, side, base, x, z, fine }) => base + 0.05 + fine * Math.min(out, 3) * 0.2 + smooth(out, 2, 55) * (10 * fbm(x * 0.012 + (side > 0 ? 7 : 2), z * 0.012, 3) - 1.5) + smooth(out, 55, 165) * 26 * fbm(x * 0.009 + 4, z * 0.008, 3),
  palm: ({ out, side, base, n, fine, x, z }) => (side < 0
    ? base + 0.1 + smooth(out, 1, 9) * 0.5 + smooth(out, 4, 26) * (3.4 * fbm(x * 0.05, z * 0.05, 3) - 0.6) + fine * Math.min(out, 5) * 0.5 + smooth(out, 34, 130) * (12 + 40 * n)
    : lerp(base + 0.05, RIVER - 0.1, smooth(out, 1, 17) * 0.6 + Math.min(Math.max(out - 1, 0) / 18, 1) * 0.4) + fine * Math.min(out, 5) * 0.35 * smooth(out, 20, 10) - smooth(out, 17, 60) * 10),
  desert: ({ out, base, n, fine, x, z }) => base + 0.05 + smooth(out, 1, 30) * (6.5 * fbm(x * 0.018 + 3, z * 0.018, 3) - 2) + fine * Math.min(out, 5) * 0.35 + smooth(out, 70, 200) * 20 * n,
  star: gone, neon: gone, islands: gone, ice: iceLay, jungle: jungleLay,
};

const shared = (mesh: THREE.Mesh) => (share(mesh.geometry), mesh);

/** What every stretch of road shares. */
export function materials() {
  const random = seeded(4);
  const asphalt = paint(512, (g, w, h) => {
    g.fillStyle = '#74788c';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 800; i++) {
      g.globalAlpha = 0.06;
      g.fillStyle = random() < 0.5 ? '#50546c' : '#aeabb6';
      g.beginPath();
      g.ellipse(random() * w, random() * h, 1.5 + random() * 5, 10 + random() * 42, 0, 0, 7);
      g.fill();
    }
  });
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping;
  const water = share(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { wind, tint: air.water, open: air.open, misty: air.misty, mist: air.fog[1]!, grain: { value: grain() } },
    vertexShader: 'attribute float deep; varying float d, far; varying vec3 p; void main(){ d=deep; p=position; vec4 q=viewMatrix*vec4(position,1.); far=length(q.xyz); gl_Position=projectionMatrix*q; }',
    fragmentShader: `
      varying float d, far; varying vec3 p; uniform float wind, open, misty; uniform vec3 tint, mist;
      uniform sampler2D grain;
      void main(){
        ${MELT}
        float r = texture2D(grain, p.xz * vec2(.012, .0042) + wind * .017).b * .6 + texture2D(grain, p.xz * vec2(.034, .011) - wind * .02).b * .4;
        float deep = d + (r - .5) * 1.4;
        // Clear at the edge, then green, then blue with the sky and the trees in it
        vec3 c = mix(vec3(.42, .56, .38), vec3(.10, .42, .44), smoothstep(.2, 2.2, deep));
        c = mix(c, vec3(.05, .30, .44), smoothstep(1.8, 4.2, deep));
        c = mix(c, vec3(.62, .82, .92), smoothstep(.62, .8, r) * .5);
        c = mix(c, vec3(.75, .36, .16), smoothstep(.42, .22, r) * .22);
        float foam = smoothstep(.55, .0, abs(deep - .35)) * .3;
        // Far out it gives way to the open sea, as that comes into view
        // And by a sea of cloud it's lost in the mist
        gl_FragColor = vec4(mix((c + foam) * tint, mist * (.92 + .16 * r), misty), smoothstep(-.1, 1.7, deep) * .94 * mix(1., smoothstep(7.5, 4.8, d), open));
        #include <colorspace_fragment>
      }`,
  }));
  water.userData.order = -1;
  mix();
  return {
    earth: surface({ brush: 0.2 }),
    asphalt: surface({ map: asphalt, brush: 0.08 }),
    line: surface({ vertex: false, color: '#f7efdf', brush: 0.3 }),
    orange: surface({ vertex: false, color: '#f28a1a', brush: 0.25 }),
    stone: surface({ brush: 0.14 }),
    joint: surface({ vertex: false, color: '#54503a', brush: 0.1, double: true }),
    rail: surface({ vertex: false, color: '#ece5da', brush: 0.08, double: true, many: true }),
    post: share(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 5)),
    water,
    walls: { fine: masonry(CHUNK, LAID, true), plain: masonry(CHUNK, LAID, false) },
    works: works(), glow: glows(), baked: bakeds(), bloom: share(bloom()),
    pagoda: shared(pagoda()), hall: shared(hall(17)), lantern: lantern(),
  };
}
export type Materials = ReturnType<typeof materials>;

const pair = ([a, b]: readonly [string, string]) => [new THREE.Color(a), new THREE.Color(b)] as const;
const GROUND = Object.fromEntries(Object.entries(FLORA).map(([k, f]) => [k, { grass: pair(f.grass), litter: pair(f.litter), rock: pair(f.rock), littered: f.littered, dirt: new THREE.Color(f.dirt).multiplyScalar(k === 'snow' ? 1.6 : 1) }])) as unknown as Record<Region, { grass: Pair; litter: Pair; rock: Pair; littered: number; dirt: THREE.Color }>;
type Pair = ReturnType<typeof pair>;
const DRIFT = pair(['#dbe7f6', '#f8fbff']);
const [dab, other] = [new THREE.Color(), new THREE.Color()];
const blend = ([a, b]: Pair, f: number, out: THREE.Color) => out.copy(a).lerp(b, clamp(f, 0, 1));
const tone = (a: string, b: string, f: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(f, 0, 1));
/** Makes a slope into cliffs: most of each rise at once, then a ledge to stand on. */
const ledges = (h: number) => {
  const k = Math.floor(Math.max(h, 0) / 13);
  return h <= 0 ? h : lerp(h, (k + smooth(h / 13 - k, 0.3, 0.8)) * 13, 0.8);
};
/** A sum of smooth bumps along the road. */
const wave = (s: number, long: number, salt: number) => noise(s / long + salt, salt * 3.7);

type Landmark = { s: number; d: number; x: number; z: number; y: number; r: number; wide: number; far: boolean };
/** Where the road's corners are, from one side to the other: the same wherever two lengths meet, or light shows through. */
const ACROSS = [0, 0.05, 0.1, 0.16, 0.24, 0.33, 0.42, 0.5, 0.58, 0.67, 0.76, 0.84, 0.9, 0.95, 1];
/** Where a piece of land is, and for a stretch of road, where along it. */
export type Spot = { x: number; z: number; from?: number };
type Wood = { mid: Plant[]; far: Plant[]; pines: Plant[]; all: Plant[] };
type Job = { at: Spot; group: THREE.Group; roles: Map<THREE.Object3D, Role>; make: () => void };

export class World {
  private jobs = new Map<string, Job | null>(); // null once it's made
  private spots = new Map<string, Spot>();
  private rows = new Map<number, Plant[]>();
  private woods = new Map<string, Wood>();
  private landmarks: Landmark[] = [];
  private sited = 150;
  private kinds = 0;
  private here = { x: 0, z: 0 };
  private pits = new Map<Block, Pit>();

  constructor(readonly road: Road, readonly grow: Nursery, private stuff: Materials, private props: Props, private trip: Journey) {}

  /** A place on the road: along it, across it, and above it. The road's right is x, and forwards is -z. */
  place(s: number, d: number, y = 0, out = new THREE.Vector3()) {
    const p = this.road.at(s);
    return out.set(p.x + Math.cos(p.h) * d, this.road.y(s) + y, -(p.z - Math.sin(p.h) * d));
  }

  /** The holes that reach within so far of here. */
  private holes(s: number, by: number) {
    const near: Pit[] = [];
    for (const b of this.road.blocks) {
      if (b.kind !== 'hole' || Math.abs(b.s - s) > b.length / 2 + by) continue;
      let pit = this.pits.get(b);
      if (!pit) this.pits.set(b, (pit = new Pit(b, this.road.edges(b.s), indoors(this.trip.within(b.s, ...HALLS)) ? 1 : this.trip.much(b.s, ...BARE))));
      near.push(pit);
    }
    return near;
  }

  /** What the bends ask of the land: a high wall or an open one on the left, a cutting on the right. */
  private lie(s: number) {
    let [open, shut, cut] = [0, 0, 0];
    for (const c of this.road.corners) {
      if (s < c.start - 60 || s > c.end + 60) continue;
      const f = smooth(Math.min(s - c.start + 60, c.end + 60 - s), 0, 55);
      if (c.dir > 0) cut = Math.max(cut, c.blind ? f : 0);
      else if (c.blind) shut = Math.max(shut, f);
      else open = Math.max(open, f);
    }
    const { trip } = this;
    // Where there's no land it's down before the land is
    const town = Math.max(trip.much(s, ...BARE), smooth(trip.much(s, ...VOID), 0, 0.6));
    const m = this.road.meet(s);
    // Between two roads it sinks to nothing as they close
    const low = m && (s <= m.from - PAINT || s >= m.to + PAINT) ? smooth(this.road.gap(m, s), 3.6, 26) : 1;
    const wall = low * lerp(lerp(3.2 + wave(s, 45, 1) * 2.2, 1.7, open), 6.6, shut);
    return { open, cut: cut * (1 - town) * (1 - trip.sea(s)) * (1 - trip.span('bridge', s, 40)), wall: lerp(wall, 0.45, town) * (1 - trip.span('bridge', s, 20) * 0.98) * (1 - Math.max(trip.span('lava', s, 60), trip.span('reef', s, 60))) };
  }

  /** How much of the wall and the rail there is, 0 to 1. They go down into the ground instead of stopping. */
  private fence(s: number) {
    return 1 - Math.max(smooth(this.trip.much(s, ...BARE), 0.5, 0.88), smooth(this.trip.much(s, ...VOID), 0.3, 0.62));
  }
  /** How far down a wall this high is. One with next to no height left is only its stones' edges. */
  private sunk(s: number, high: number) {
    return (1 - this.fence(s)) * (high + 0.3) + 0.6 * (1 - smooth(high, 0.1, 0.8));
  }

  /** How high the wall is on the far side of the other road. */
  private high(_: Meet, s: number) {
    return lerp(3.2 + wave(s, 45, 1) * 2.2, 0.45, this.trip.much(s, ...BARE));
  }

  /** How much of a cliff the ice comes to on the left, 0 to 1. It stands back for another road until that's alongside. */
  glacier(s: number) {
    let least = 1;
    for (const m of this.road.meets) {
      const out = Math.max(m.from - s, s - m.to);
      if (out < SEEN + 90) least = Math.min(least, Math.max(smooth(out, SEEN + 10, SEEN + 90), smooth(-PAINT - out + 20, 0, 60)));
    }
    return least;
  }

  /** The height of the land at a point beside the road. */
  height(s: number, d: number, x: number, z: number) {
    // The land stays where it was where the road goes down into it
    const base = this.road.y(s) + this.trip.dip(s);
    const [lo, hi] = this.road.edges(s);
    const { trip } = this;
    // Level ground for a village
    const town = trip.much(s, ...TOWN);
    if (town && d < lo) d = lerp(d, Math.min(d + 17, lo - 1.6 - Math.min(lo - d, 2) * 0.1), town);
    if (town && d > hi) d = lerp(d, Math.max(d - 15, hi + 0.2), town);
    const { open, cut, wall } = this.lie(s);
    const n = fbm(x * 0.022, z * 0.022, 4);
    const fine = fbm(x * 0.12 + 40, z * 0.12, 3) - 0.5;
    let h: number;
    // By the other road, before the two meet: past it the hills start again
    const m = d < lo ? this.road.meet(s) : null;
    const apart = m && (s <= m.from - PAINT || s >= m.to + PAINT) ? m : null;
    const beyond = apart ? this.road.other(apart, s) - OTHER : 0;
    const past = !!apart && d < beyond + OTHER / 2;
    if (d < (lo + hi) / 2) {
      const up = (past ? beyond : lo) - d - 1.7;
      // A gentle shelf over the wall, then cliffs with ledges between
      const back = up * 0.4 + ledges(Math.max(up - 4.5, 0) * 1.45 * (0.5 + n * 0.9)) * (1 - 0.55 * open * (1 - smooth(up, 10, 40)));
      h = up < 0 ? base - 0.3 : base + wall + 0.6 * smooth(up, 0, 4) + back * smooth(up, 0, 6) + fine * Math.min(up, 7);
      h = Math.min(h, base + 56 + n * 30);
      if (apart) {
        const level = base + this.road.rise(apart, s);
        const near = this.road.other(apart, s);
        if (past) h = Math.max(h, base + 1) + (level - base) * (1 - smooth(up, 20, 60));
        // Down to it from the hill between, which is a low bank where they're close
        else h = d < near + 1 ? level - 0.45 : Math.min(h, lerp(base - 0.05 + 0.9 * smooth(this.road.gap(apart, s), 3, 14) * Math.sin(clamp((lo - d) / Math.max(lo - near, 1), 0, 1) * Math.PI), h, smooth(this.road.gap(apart, s), 9, 34)), level - 0.1 + Math.max(d - near - 1.6, 0) * 1.5);
        if (d > beyond - 1.6 && d < near + 1) h = level - 0.45;
      }
    } else {
      const out = d - hi - 1.3;
      if (out < 0) return base - 0.12;
      const bank = lerp(base - 0.12, RIVER - 4.5, smooth(out, 3, 21) * 0.95 + 0.05 * Math.min(out / 21, 1)) + fine * Math.min(out, 8) + (n - 0.5) * 6 * smooth(out, 5, 12) * (1 - smooth(out, 16, 24));
      const over = ledges((out - 58) * 1.05 * (0.5 + n)) + fine * 6;
      h = out < 56 ? bank : Math.max(RIVER - 4.5 + Math.max(over, 0), bank - 20);
      h = Math.min(h, 34 + n * 40);
      const sea = trip.sea(s);
      if (sea) h = lerp(h, Math.min(bank, lerp(bank, RIVER - 9, smooth(out, 18, 40))), sea);
      for (const pit of this.holes(s, 8)) h -= pit.slump(s, out);
      if (cut) h = lerp(h, base + 9 * smooth(out, 0.5, 9) + fine * Math.min(out, 7), cut * (1 - smooth(out, 22, 50)));
    }
    const land = trip.region(s);
    const [p, q] = [LAY[land.a], LAY[land.b]];
    if (p || q) {
      const side = d < (lo + hi) / 2 ? -1 : 1, out = side < 0 ? lo - 1.15 - d : d - hi - 1.25;
      const bare = trip.much(s, ...VOID), o = { h, out, side, base, n, fine, x, z, bare, wall: this.glacier(s) };
      const own = lerp(p ? p(o) : h, q ? q(o) : h, land.t);
      // Where another road is near the ground is its business too
      if (out > 0) h = apart && !VOID.some((v) => v === land.a || v === land.b) ? lerp(own, Math.min(h, Math.max(own, base + this.road.rise(apart, s)) + 0.8 + n), 1 - smooth(beyond - OTHER - d, 24, 60)) : own;
      // And stays under it for as long as there's any
      if (apart && bare) h = lerp(h, base + this.road.rise(apart, s) - 0.45, (1 - smooth(Math.max(beyond - d, d - this.road.other(apart, s), 0), 1, 9)) * (1 - smooth(bare, 0.6, 0.95)));
    }
    for (const m of trip.marks) {
      if (s < m.from - 60 || s > m.to + 60) continue;
      if (m.kind === 'tunnel') {
        // It opens out from the mouth, so that the stone round that is what's seen and not the hill's cut end
        const k = trip.span('tunnel', s, 30), before = Math.max(m.from - s, s - m.to, 0);
        h = Math.max(h, lerp(h, base + 15.5 + n * 5 + Math.max(Math.abs(d) - 14, 0) * (d < 0 ? 0.7 : 0.12) + fine, k * smooth(Math.abs(d), 6.5 + before * 0.65, 9 + before * 1.5)));
      } else if (deep(m.kind)) {
        // Level ground for it to be under
        const { half, far } = HALL[m.kind as Hall], over = Math.abs(d);
        h = Math.max(h, lerp(h, base + (n - 0.5) * 6 * smooth(over, 7, 22), trip.span(m.kind, s, 50) * (1 - smooth(over, half, far)) * smooth(over, 3, 9)));
      } else if (indoors(m)) {
        // A hill to go into, which comes no nearer the way in than it need
        const { high, half, far } = HALL[m.kind], before = Math.max(m.from - s, s - m.to, 0), over = Math.abs(d);
        const k = trip.span(m.kind, s, 34) * lerp(smooth(over, 13 + before * 0.7, 26 + before * 0.9), 1, smooth(Math.min(s - m.from, m.to - s), 0, 14)) * (1 - smooth(over, half, far)) * smooth(over, 9, 14);
        if (!before && over < 12) h = base - 0.1;
        h = Math.max(h, lerp(h, base + high + (n - 0.5) * 9, k));
      } else if (m.kind === 'gallery') {
        const k = trip.span('gallery', s, 16);
        if (d < 0) h = Math.max(h, lerp(h, base + 8.4 + Math.max(-d - 9, 0) * 1.1 + fine * 2, k * smooth(-d, 7, 8.5)));
        else h = lerp(h, Math.min(h, base - 1.6 - (d - hi) * 0.5), k);
      } else if (m.kind === 'bridge') {
        // The land narrows to a headland, which carries the road to the bridge's end
        const before = Math.max(m.from - s, s - m.to);
        const out = d < (lo + hi) / 2 ? lo - d : d - hi;
        const k = trip.span('bridge', s, 60) * (before < 0 ? 1 : smooth(out, 1.6 + before * 0.5, 9 + before * 0.7));
        // By the sea it's deep, so that only the sea shows and not the river too
        const sea = trip.sea(s);
        h = lerp(h, RIVER - lerp(5.5, 10, sea) + ledges(Math.max(Math.abs(d) - 150, 0) * 0.5) * (d > 0 ? 1 - sea : 1), k);
      }
    }
    for (const c of this.landmarks) {
      const away = Math.hypot(x - c.x, z - c.z);
      if (away < c.r * c.wide) h = lerp(c.y, h, smooth(away, c.r * 0.6, c.r * c.wide));
    }
    return h;
  }

  /** What the land's made of under the grass. */
  private made(s: number) {
    const { a, b, t } = this.trip.region(s);
    const [p, q] = [GROUND[a], GROUND[b]];
    return { dirt: new THREE.Color('#8a6242').lerp(p.dirt.clone().lerp(q.dirt, t), 0.35), rock: p.rock[0].clone().lerp(q.rock[0], t) };
  }

  /** Its colour. Litter gathers by the road and under the trees, so nothing grows out of a hard edge. */
  soil(s: number, x: number, z: number, y: number, steep: number, out: number, color: THREE.Color) {
    const n = fbm(x * 0.05 + 7, z * 0.05, 3);
    const fine = fbm(x * 0.4, z * 0.4 + 9, 2);
    const litter = clamp(smooth(n + (fine - 0.5) * 0.35, 0.5, 0.75) * 0.75 + (1 - smooth(out, 0.2, 3.4)) * 0.6 * (0.4 + fine), 0, 0.85);
    const cover = (r: Region, color: THREE.Color) => {
      const f = GROUND[r];
      blend(f.grass, n * 1.5 - 0.1 + (fine - 0.5) * 0.5, color);
      color.lerp(blend(f.litter, fine * 1.2, dab), litter * f.littered);
      color.lerp(blend(f.rock, n * 0.9 + fine * 0.7 - 0.25, dab), smooth(steep, 0.95, 1.7) * 0.92);
      if (r === 'flowers') color.lerp(field(x, z, dab), smooth(out, 26, 32) * 0.9 * (1 - smooth(steep, 0.45, 0.9)));
      if (r === 'snow') color.lerp(blend(DRIFT, n + fine * 0.4, dab), (1 - smooth(steep, 0.75, 1.5)) * 0.96);
      if (r === 'ice') {
        color.set('#2f9fe0').lerp(dab.set('#8fdcf8'), n * 1.3).lerp(dab.set('#f4fbff'), 1 - smooth(steep + (fine - 0.5) * 0.5, 0.5, 1.2));
        if (y < RIVER + 3) color.lerp(dab.set('#7fd4f4'), smooth(fbm(x * 0.03, z * 0.03, 3), 0.42, 0.62) * 0.75 * smooth(out, 9, 20));
      }
      return color;
    };
    const { a, b, t } = this.trip.region(s);
    cover(a, color);
    // One gives way to the next in patches
    if (t && a !== b) color.lerp(cover(b, other), smooth(t + (n - 0.5) * 0.9 * (1 - Math.abs(t * 2 - 1)), 0.2, 0.8));
    // Damp, then sand, down to the water. Ice has neither
    color.lerp(tone('#b9a87c', '#d8c79c', n), (1 - smooth(y, RIVER + 1.5, RIVER + 7)) * (1 - this.trip.much(s, 'ice')));
    return color.multiplyScalar(lerp(0.62, 1, smooth(y, RIVER - 0.6, RIVER + 1.3)));
  }

  /** The shade of the trees by a point, soft at the edges. It's in the ground's colour, so it costs nothing to draw. */
  private shade(x: number, z: number, trees: Plant[], color: THREE.Color) {
    let light = 1;
    for (const p of trees) {
      const high = 4.6 * p.size;
      const [dx, dz] = [x - p.x + (SUN.x / SUN.y) * high, z + p.z - (SUN.z / SUN.y) * high];
      const r = (p.cane ? 2.2 : 3.9) * p.size;
      const far = dx * dx + dz * dz;
      if (far < r * r * 1.5) light *= 1 - (p.cane ? 0.2 : 0.72) * (1 - smooth(Math.sqrt(far) / r, 0.25, 1.2));
      // And darkest at the foot
      const [fx, fz] = [x - p.x, z + p.z];
      const foot = fx * fx + fz * fz;
      if (foot < 9 && !p.cane) light *= 1 - 0.25 * (1 - smooth(foot, 0, 9));
    }
    const k = 1 - Math.max(light, 0.2);
    color.r *= 1 - k * 0.72;
    color.g *= 1 - k * 0.68;
    color.b *= 1 - k * 0.42;
    return color;
  }

  /** A sheet of ground, `at` giving each corner's place along and across the road. Its light joins up with its neighbours'. */
  private sheet(nu: number, nv: number, at: (i: number, j: number) => { x: number; z: number; s: number; d: number }, drop: (i: number, j: number, out: number) => number, keep: (out: number) => boolean, trees: Plant[], pits: Pit[] = [], bar?: (s: number, d: number) => boolean) {
    const wide = nv + 3;
    const px = new Float32Array((nu + 3) * wide), py = px.slice(), pz = px.slice(), po = px.slice(), ps = px.slice(), pd = px.slice();
    for (let i = 0; i < nu + 3; i++) for (let j = 0; j < wide; j++) {
      const k = i * wide + j;
      const { x, z, s, d } = at(i - 1, j - 1);
      const [lo, hi] = this.road.edges(s);
      const y = this.height(s, d, x, z);
      [px[k], py[k], pz[k], po[k], ps[k], pd[k]] = [x, y, -z, d < (lo + hi) / 2 ? lo - d : d - hi, s, d];
    }
    const position: number[] = [], normal: number[] = [], color: number[] = [], index: number[] = [], deep: number[] = [];
    const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
    const c = new THREE.Color();
    let wet = false;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const k = (i + 1) * wide + j + 1;
      a.set(px[k + wide]! - px[k - wide]!, py[k + wide]! - py[k - wide]!, pz[k + wide]! - pz[k - wide]!);
      b.set(px[k + 1]! - px[k - 1]!, py[k + 1]! - py[k - 1]!, pz[k + 1]! - pz[k - 1]!);
      a.cross(b).normalize();
      if (a.y < 0) a.negate();
      // Corners drawn in to the same place face no way at all, which would be black
      if (a.y < 1e-3) a.set(0, 1, 0);
      position.push(px[k]!, py[k]! - drop(i, j, po[k]!), pz[k]!);
      normal.push(a.x, a.y, a.z);
      this.soil(ps[k]!, px[k]!, -pz[k]!, py[k]!, Math.sqrt(1 - a.y * a.y) / Math.max(a.y, 0.05), po[k]!, c);
      this.shade(px[k]!, -pz[k]!, trees, c);
      color.push(c.r, c.g, c.b);
      deep.push(RIVER - py[k]!);
      if (py[k]! < RIVER + 1) wet = true;
    }
    const outs = (i: number, j: number) => po[(i + 1) * wide + j + 1]!;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      if (![outs(i, j), outs(i + 1, j), outs(i, j + 1), outs(i + 1, j + 1)].some(keep)) continue;
      if (bar && [0, 1].every((a) => [0, 1].every((b) => { const q = (i + a + 1) * wide + j + b + 1; return bar(ps[q]!, pd[q]!); }))) continue;
      const k = i * (nv + 1) + j;
      index.push(k, k + 1, k + nv + 1, k + 1, k + nv + 2, k + nv + 1);
    }
    // Face it upwards
    if (index.length) {
      const [p, q, r] = [0, 1, 2].map((k) => new THREE.Vector3().fromArray(position, index[k]! * 3)) as [THREE.Vector3, THREE.Vector3, THREE.Vector3];
      if (q.sub(p).cross(r.sub(p)).y < 0) index.reverse();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setIndex(index);
    for (const pit of pits) {
      // Bare where it's slid, then gone
      const list = g.attributes.color as THREE.BufferAttribute;
      const out = Array.from({ length: list.count }, (_, i) => {
        const k = (Math.floor(i / (nv + 1)) + 1) * wide + (i % (nv + 1)) + 1;
        const [lo, hi] = this.road.edges(ps[k]!);
        const away = po[k]!;
        const bare = clamp(pit.slump(ps[k]!, away) / 1.6, 0, 1) * smooth(noise(ps[k]! * 0.6, away * 0.4), 0.05, 0.5) * (1 - smooth(away, 6, 13));
        if (bare) {
          const { dirt, rock } = this.made(ps[k]!);
          c.fromBufferAttribute(list, i).lerp(dirt.lerp(rock, noise(ps[k]! * 0.9, away * 0.9) * 0.7).multiplyScalar(0.72), bare * 0.92);
          list.setXYZ(i, c.r, c.g, c.b);
        }
        return px[k]! === undefined || lo === hi ? 1 : pit.edge(ps[k]!, hi + away);
      });
      carve(g, out);
    }
    const mesh = new THREE.Mesh(g, this.stuff.earth);
    let water: THREE.Mesh | null = null;
    if (wet) {
      const w = new THREE.BufferGeometry();
      w.setAttribute('position', new THREE.Float32BufferAttribute(position.map((v, i) => (i % 3 === 1 ? RIVER : v)), 3));
      w.setAttribute('deep', new THREE.Float32BufferAttribute(deep, 1));
      w.setIndex(index);
      water = new THREE.Mesh(w, this.stuff.water);
    }
    return { mesh, water };
  }

  /** Whether something this tall here would hide a building from the road before it. */
  private hides(s: number, d: number, top: number) {
    return this.landmarks.some((c) => {
      const f = (s - c.s + 100) / 100;
      if (c.far || f < 0 || f > 1.05) return Math.hypot(s - c.s, d - c.d) < c.r * 0.95;
      return Math.abs(d - lerp(-ROAD_HALF, c.d, f)) < 5 + 11 * f && top > this.road.y(c.s) + lerp(4, c.y - this.road.y(c.s) + 5, f);
    });
  }

  /** The trees of a square of land. */
  private wood(tx: number, tz: number): Wood {
    const key = `${tx},${tz}`;
    const had = this.woods.get(key);
    if (had) return had;
    const [x0, z0] = [tx * TILE, tz * TILE];
    const random = seeded(tx * 7919 + tz * 104729);
    const wood: Wood = { mid: [], far: [], pines: [], all: [] };
    const gap = 6;
    for (let i = 0; i < TILE / gap; i++) for (let j = 0; j < TILE / gap; j++) {
      const [x, z, r] = [x0 + (i + random()) * gap, z0 + (j + random()) * gap, random()];
      const { s, d } = this.road.near(x, z);
      const [lo, hi] = this.road.edges(s);
      const out = d < 0 ? lo - d : d - hi;
      const { trip } = this;
      if (out < (d < 0 ? 15 : 17) + 12 * trip.much(s, ...TOWN) + 16 * trip.much(s, 'flowers', 'palm') || (d > 0 && trip.sea(s) > 0.4) || trip.span('bridge', s, 60) > 0.05 || trip.much(s, ...VOID) > 0.5) continue;
      if ((trip.within(s, 'tunnel') && out < 34) || (trip.within(s, 'gallery') && d < 0 && out < 22) || (trip.within(s, 'fall') && d < 0 && out < 40)) continue;
      if (d > 0 && out < 66 && trip.much(s, 'jungle') > 0.5 && clearing(s) > 0) continue;
      if (this.road.apart(s, d, 5) || this.under(s, d, 6) || (Math.abs(d) < 84 && trip.within(s, 'reef') && trip.dip(s) > DOWN.deep * 0.95)) continue;
      const rail = d > 0 && trip.marks.find((m) => m.kind === 'train' && s > m.from - 60 && s < m.to + 300);
      if (rail && trip.line(rail).away(x, z) < 8) continue;
      const land = trip.region(s);
      const flora = FLORA[random() < land.t ? land.b : land.a];
      if (flora.wooded !== undefined && random() > flora.wooded) continue;
      const y = this.height(s, d, x, z);
      // Few on the near bank, so the river shows
      if (y < RIVER + 2.5 || r > (flora === FLORA.bigsur ? 0.2 : d > 0 && out < 54 ? 0.16 : 0.86) || this.hides(s, d, y + 8)) continue;
      if (Math.abs(this.height(s, d, x + 1.5, z) - y) > 2.6 || Math.abs(this.height(s, d, x, z + 1.5) - y) > 2.6) continue;
      // Hidden by the bamboo along the road
      if (flora === FLORA.bamboo && out < 42 && random() < 0.6) continue;
      const pinewood = noise(x * 0.03 + 5, z * 0.03) > flora.pinewood && random() < 0.8;
      // Neighbours are nearly the same colour, and it drifts from one to the next
      const tones = pinewood ? flora.pines[Math.floor(random() * 2)]! : flora.trees[Math.floor((fbm(x * 0.014, z * 0.014, 2) * 1.6 + random() * 0.28) * 4) % 4]!;
      const tree = { x, y: y - 0.3, z: -z, size: 0.75 + random() * 0.6, turn: random() * 7, tones, leaf: pinewood ? 0 : flora.leaf, snow: trip.much(s, 'snow') };
      (pinewood ? wood.pines : out < 34 ? wood.mid : wood.far).push(tree);
      wood.all.push(tree);
    }
    this.woods.set(key, wood);
    return wood;
  }

  /** Whether this is where a great hall is, or within so much of it. */
  private under(s: number, d: number, by = 0) {
    const m = this.trip.within(s, ...HALLS);
    if (!indoors(m)) return false;
    return Math.abs(d) < HALL[m.kind].bare(Math.min(s - m.from, m.to - s)) + by;
  }

  private tile(tx: number, tz: number, group: THREE.Group) {
    const [x0, z0] = [tx * TILE, tz * TILE];
    // Nothing shows through a sea of cloud
    const aloft = (x: number, z: number) => this.trip.much(this.road.near(x, z).s, 'star', 'islands') > 0.99;
    if ([0, 0.5, 1].every((a) => [0, 0.5, 1].every((b) => aloft(x0 + a * TILE, z0 + b * TILE)))) return;
    const near = [-1, 0, 1].flatMap((i) => [-1, 0, 1].flatMap((j) => this.wood(tx + i, tz + j).all)).filter((p) => p.x > x0 - 9 && p.x < x0 + TILE + 9 && -p.z > z0 - 9 && -p.z < z0 + TILE + 9);
    const { mesh, water } = this.sheet(TILE / STEP, TILE / STEP, (i, j) => {
      const [x, z] = [x0 + i * STEP, z0 + j * STEP];
      return { x, z, ...this.road.near(x, z) };
    }, (i, j, out) => {
      const p = [x0 + i * STEP, z0 + j * STEP] as const;
      const { s, d } = this.road.meets.length ? this.road.near(...p) : { s: 0, d: 0 };
      // And well under both, by where they join
      const m = d < 0 && Math.abs(d + ROAD_HALF + OTHER / 2) < OTHER / 2 + 11 ? this.road.meet(s) : null;
      if (m && (Math.abs(s - m.from + PAINT) < 14 || Math.abs(s - m.to - PAINT) < 14)) return 6;
      return Math.max(1.6 * (1 - smooth(out, 9.5, 13)), this.road.apart(s, d, 13) ? (this.road.apart(s, d, 5) ? 3.4 : 1.6) : 0);
    }, (out) => out > 9.5, near, [], (s, d) => this.under(s, d));
    if (mesh.geometry.index!.count) group.add(mesh);
    if (water?.geometry.index!.count) group.add(water);
    const { mid, far, pines } = this.wood(tx, tz);
    if (mid.length) group.add(this.grow.crown('mid', mid), this.grow.trunks('far', mid));
    if (far.length) group.add(this.grow.crown('far', far), this.grow.trunks('far', far));
    if (pines.length) group.add(this.grow.crown('pine', pines));
  }

  /** The trees along a stretch of road: some lean over the wall, and a looser line follows the drop. */
  private row(k: number) {
    const had = this.rows.get(k);
    if (had) return had;
    const { road } = this;
    const [from, to] = [k * CHUNK, (k + 1) * CHUNK];
    const random = seeded(k * 9973 + 5);
    const row: Plant[] = [];
    const { trip } = this;
    const land = (s: number) => {
      const { a, b, t } = trip.region(s);
      return random() < t ? b : a;
    };
    const put = (s: number, d: number, size: number, tones: Plant['tones'], region: Region, behind = false) => {
      if (trip.within(s + 3, 'tunnel', 'gallery') || trip.within(s - 3, 'tunnel', 'gallery') || trip.span('bridge', s, 12) > 0 || trip.much(s, ...VOID) > 0.42 || (d < 0 && trip.within(s, 'fall')) || trip.within(s + 6, ...HALLS) || trip.within(s - 6, ...HALLS)) return;
      const v = this.place(s, d);
      const y = this.height(s, d, v.x, -v.z);
      if (y < RIVER + 1.5 || this.road.apart(s, d, 2.6)) return;
      const cane = region === 'bamboo';
      if (!this.hides(s, d, y + size * 7.5)) row.push({ x: v.x, y: y - 0.3, z: v.z, size, turn: random() * 7, tones, leaf: FLORA[region].leaf, snow: trip.much(s, 'snow'), cane, behind });
    };
    const thicket = trip.much(from, 'bamboo') + trip.much(to, 'bamboo') > 0;
    if (thicket) for (const side of [-1, 1]) for (let s = from; s < to; s += 2.1 + random() * 1.4) for (const off of side < 0 ? [2.6, 5.2, 8.4] : [2.6, 5]) {
      if (random() < (side < 0 ? 0.8 : 0.7) && land(s) === 'bamboo') put(s, road.edges(s)[side < 0 ? 0 : 1] + side * (off + random() * 1.7), 0.82 + random() * 0.4, FLORA.bamboo.trees[Math.floor(random() * 5)]!, 'bamboo', off === 8.4);
    }
    for (let s = from + random() * 5; s < to; s += 6.5 + random() * 4) {
      const region = land(s);
      if (region === 'village' || region === 'bamboo' || FLORA[region].open || (region === 'bigsur' && random() < 0.55)) continue;
      put(s, road.edges(s)[0] - 5 - random() * 4 - this.lie(s).open * 5, 0.95 + random() * 0.45, FLORA[region].trees[Math.floor((wave(s, 60, 5) * 1.5 + random() * 0.45) * 5) % 5]!, region);
    }
    for (let s = from + random() * 9; s < to; s += 9 + random() * 13) {
      if (this.lie(s).cut < 0.3 && random() < 0.62) continue;
      const region = land(s);
      if (region === 'village' || region === 'bamboo' || FLORA[region].open) continue;
      put(s, road.edges(s)[1] + 4.5 + random() * 3.5, 0.55 + random() * 0.4, FLORA[region].trees[Math.floor((wave(s, 60, 9) * 1.5 + random() * 0.4) * 5) % 5]!, region);
    }
    this.rows.set(k, row);
    return row;
  }

  /** A strip along the road, `line` giving its points across. Rows where `skip` says so are left out. */
  strip(from: number, to: number, step: number, line: (s: number) => (readonly [d: number, y: number])[], material: THREE.Material, options: { skip?: (s: number, d: number) => boolean; /** holes to be cut out of it */ pits?: Pit[]; tint?: (s: number, d: number, i: number) => THREE.Color; tile?: number; flow?: (s: number, d: number) => readonly [number, number, number, number] } = {}) {
    const { skip, tint, tile = 9, pits = [], flow } = options;
    const flows: number[] = [];
    const outs: number[] = [];
    const position: number[] = [], uv: number[] = [], color: number[] = [], index: number[] = [];
    const v = new THREE.Vector3();
    const rows = Math.round((to - from) / step);
    const lines = Array.from({ length: rows + 1 }, (_, r) => line(from + (r / rows) * (to - from)));
    const wide = lines[0]!.length;
    lines.forEach((points, r) => {
      const s = from + (r / rows) * (to - from);
      points.forEach(([d, y], i) => {
        this.place(s, d, y, v).toArray(position, position.length);
        uv.push(d / tile, s / tile);
        if (pits.length) outs.push(Math.min(...pits.map((p) => p.edge(s, d))));
        if (tint) tint(s, d, i).toArray(color, color.length);
        if (flow) flows.push(...flow(s, d));
        if (!r || !i) return;
        if (skip?.(s - step / 2, (d + points[i - 1]![0]) / 2)) return;
        const a = r * wide + i;
        index.push(a - wide - 1, a - wide, a - 1, a - wide, a, a - 1);
      });
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    if (tint) g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    if (flow) g.deleteAttribute('uv').setAttribute('flow', new THREE.Float32BufferAttribute(flows, 4));
    g.setIndex(index);
    g.computeVertexNormals();
    if (pits.length) carve(g, outs);
    const mesh = new THREE.Mesh(g, material);
    return mesh;
  }

  /** Laid along the road's left edge, or along `line` as high as `high`. */
  private wall(from: number, laid: Materials['walls']['fine'], line?: (s: number) => number, high?: (s: number) => number, rise?: (s: number) => number) {
    const n = laid.place.length / 3;
    const position = new Float32Array(n * 3), normal = new Float32Array(n * 3);
    // Looked up once a metre: there are a lot of stones.
    const steps = Array.from({ length: CHUNK + 4 }, (_, i) => {
      const s = from + i - 1.5;
      const p = this.road.at(s), tall = high?.(s) ?? this.lie(s).wall;
      return { x: p.x, z: p.z, sin: Math.sin(p.h), cos: Math.cos(p.h), y: this.road.y(s) + (rise?.(s) ?? 0) - this.sunk(s, tall), lo: line?.(s) ?? this.road.edges(s)[0], up: tall / LAID };
    });
    for (let i = 0; i < n; i++) {
      const [u, v, out] = [laid.place[i * 3]!, laid.place[i * 3 + 1]!, laid.place[i * 3 + 2]!];
      const f = clamp(u + 1.5, 0, CHUNK + 2.999);
      const [a, b, t] = [steps[Math.floor(f)]!, steps[Math.floor(f) + 1]!, f % 1];
      const y = v * lerp(a.up, b.up, t);
      const d = lerp(a.lo, b.lo, t) - 1.05 - y * 0.055 + out;
      const [sin, cos] = [lerp(a.sin, b.sin, t), lerp(a.cos, b.cos, t)];
      position[i * 3] = lerp(a.x, b.x, t) + cos * d;
      position[i * 3 + 1] = lerp(a.y, b.y, t) + y - 0.12;
      position[i * 3 + 2] = -(lerp(a.z, b.z, t) - sin * d);
      const [nu, nv, no] = [laid.normal[i * 3]!, laid.normal[i * 3 + 1]!, laid.normal[i * 3 + 2]!];
      normal[i * 3] = sin * nu + cos * no;
      normal[i * 3 + 1] = nv;
      normal[i * 3 + 2] = -cos * nu + sin * no;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    g.setAttribute('color', new THREE.BufferAttribute(laid.color.slice(), 3));
    g.setIndex(laid.index);
    const mesh = new THREE.Mesh(g, this.stuff.stone);
    return mesh;
  }

  private chunk(k: number, { group, roles }: Job) {
    const { road, stuff, grow, props } = this;
    const [from, to] = [k * CHUNK, (k + 1) * CHUNK];
    const trees = [...this.row(k - 1), ...this.row(k), ...this.row(k + 1)];
    const spot = new THREE.Vector3();
    // Dark along the foot of the wall, and under what stands or lies on the road
    const covered = [...road.ramps.map((r) => ({ s: r.s + 5.5, x: r.x, long: 5, wide: 2 })), ...road.blocks.filter((b) => b.kind === 'tree').map((b) => ({ s: b.s, x: (b.from + b.to) / 2, long: 1, wide: (b.to - b.from) / 2 }))].filter((b) => Math.abs(b.s - from - CHUNK / 2) < CHUNK);
    const under = (s: number, d: number) => {
      let light = 1 - 0.42 * (1 - smooth(d - road.edges(s)[0], -1.1, 0.9));
      for (const b of covered) light *= 1 - 0.55 * (1 - smooth(Math.hypot(Math.max(Math.abs(s - b.s) - b.long, 0), Math.max(Math.abs(d - b.x) - b.wide, 0)), 0, 2.2));
      return light;
    };
    const random = seeded(k * 6151 + 17);
    const pits = this.holes(from + CHUNK / 2, CHUNK / 2 + 4);
    const inHole = (s: number, d: number) => pits.some((p) => p.edge(s, d) < 0.05);
    const { trip } = this;
    const glow = new Glows();
    const site: Site = { from, to, group, random, glow };
    const finish = () => {
      if (glow.any) group.add(new THREE.Mesh(glow.shape(), stuff.glow));
      this.join(group, roles);
      this.whiten(group, roles, trip.much(from + CHUNK / 2, 'snow'));
    };
    const over = trip.within(from + 1, 'tunnel', 'gallery');
    if (over) {
      // The daylit road runs on a little way in, darkening, under the road inside
      if (over.kind === 'tunnel') for (const [a, b] of [[over.from, over.from + 24], [over.to - 24, over.to]] as const) {
        if (from > b - 1 || to < a + 1) continue;
        const far = (s: number) => smooth(Math.min(s - over.from, over.to - s), 0, 20), [lo, hi] = [-ROAD_HALF, ROAD_HALF];
        const lined = (d: number, half: number, p = a, q = b) => group.add(this.strip(p, q, Math.min(2, q - p), () => [[d - half, 0.04], [d + half, 0.04]], stuff.line, { skip: (s, d) => noise(s * 1.7, d) > 0.93 }));
        group.add(this.strip(a, b, 2, (s) => ACROSS.map((f) => [lerp(lo - 1.15, hi + 1.35, f), lerp(0.03, 0.022, far(s)) * Math.sin(f * Math.PI)] as const), stuff.asphalt, { tint: (s, d) => new THREE.Color(1, 1, 1).lerp(new THREE.Color('#6a6270'), far(s)).multiplyScalar(0.94 + 0.12 * noise(s * 0.12, d * 0.3)) }));
        lined(lo + 0.22, 0.09);
        lined(hi - 0.22, 0.09);
        for (let s = Math.ceil(a / 8) * 8; s < b; s += 8) for (const d of [-LANE / 2, LANE / 2]) lined(d, 0.07, s, Math.min(s + 3.2, b));
      }
      const more = (over.kind === 'tunnel' ? tunnel : gallery)(over, this, site, stuff.works);
      this.plant(group, more, from, random);
      return finish();
    }
    const [white, dirt] = [new THREE.Color('#ffffff'), new THREE.Color()];
    const edging = (s: number) => {
      const { a, b, t } = trip.region(s);
      return dirt.copy(GROUND[a].dirt).lerp(GROUND[b].dirt, t);
    };
    // Dust and earth about a hole, and the road sagging towards it
    const near = (s: number, d: number) => pits.reduce((least, p) => Math.min(least, p.edge(s, d)), 9);
    const lines = pits.length ? ACROSS.flatMap((f, i) => (i ? [(ACROSS[i - 1]! + f) / 2, f] : [f])) : ACROSS;

    // Where two roads run as one the left edge is the far side of both, all the way: it steps out between one length and the next
    const m = road.meet(from + CHUNK / 2);
    const both = m && from + 1 > m.from - PAINT && to - 1 < m.to + PAINT ? m : null;
    const line = m ? (s: number) => (both ? road.other(m, s) - OTHER : -ROAD_HALF) : undefined;
    const high = m ? (s: number) => (both ? this.high(m, s) : s > m.from - PAINT && s < m.to + PAINT ? 0 : this.lie(s).wall) : undefined;
    const left = (s: number) => line?.(s) ?? road.edges(s)[0];

    const inner = trip.within(from + 1, ...HALLS), room = indoors(inner) ? inner : null;
    const lay = (s: number) => {
      const [lo, hi] = [left(s), road.edges(s)[1]];
      const run = (a: number, b: number, l: number[]) => l.map((f) => [lerp(a, b, f), 0.03 * Math.sin(f * Math.PI) - 0.1 * (1 - smooth(near(s, lerp(a, b, f)), 0, 0.9))] as const);
      // With the other road beside it, this one's still shaped as it is by itself, so there's no crack where they part
      return both ? [...run(lo - 1.15, -ROAD_HALF - 1.15, lines).slice(0, -1), ...run(-ROAD_HALF - 1.15, hi + 1.35, lines)] : run(lo - 1.15, hi + 1.35, lines);
    };
    const wide = lay(from).length - 1;
    // Some have a floor of their own
    const fine = pits.length ? 0.4 : 2, sunk = trip.marks.find((o) => o.kind === 'reef' && to > o.from && from < o.to);
    // Light through the water comes and goes along the road, in from the shore
    const wet = (s: number) => (sunk ? smooth(Math.min(s - sunk.from, sunk.to - s), SHORE, SHORE + 66) : 0);
    const floored = room && room.kind !== 'lava' && !(sunk && Math.min(wet(from), wet(to)) < 1);
    if (floored) {
      const boards = room.kind === 'temple', plain = new THREE.Color(boards ? '#f2dcc8' : '#2f7fb4').multiplyScalar(0.5);
      plain.setRGB(Math.sqrt(plain.r), Math.sqrt(plain.g), Math.sqrt(plain.b));
      group.add(this.strip(from, to, fine, sunk ? (s) => lay(s).map(([d, y]) => [d, y + 0.012] as const) : lay, stuff.baked.flow, { pits, tint: (s, d) => dirt.copy(plain).multiplyScalar(0.96 + 0.06 * noise(s * 0.2, d * 0.4)), flow: (s, d) => (boards ? [d, s - room.from, 0.5 * Math.exp(-Math.min(room.to - s, s - room.from) / 22) * Math.exp(-((d / 9) ** 2)), FLOW.boards] : [0, 0, 1.4, FLOW.sea]) }));
    }
    const pure = (...of: Region[]) => Math.min(trip.much(from, ...of), trip.much(to, ...of)) > 0.99;
    if (!floored && !(pure('star') && !pits.length)) group.add(this.strip(from, to, fine, lay, stuff.asphalt, {
      pits,
      tint: (s, d, i) => this.shade(this.place(s, d, 0, spot).x, -spot.z, trees, white.clone().lerp(edging(s), Math.max(0.94 * (1 - smooth(near(s, d) + noise(s * 0.9, d * 0.9) * 2.6 + noise(s * 3.1, d * 3.1) - 1.7, -0.6, 2.1)), 1 - smooth(Math.min(i, wide - i) * (pits.length ? 0.5 : 1) + noise(s * 0.5, i) * 2 - 1, 0, 1.6), 0) * 0.9).multiplyScalar((0.94 + 0.12 * noise(s * 0.12, d * 0.3)) * under(s, d))),
    }));
    if (sunk && !floored) {
      const blue = new THREE.Color('#2f7fb4').multiplyScalar(0.5);
      blue.setRGB(Math.sqrt(blue.r), Math.sqrt(blue.g), Math.sqrt(blue.b));
      group.add(this.strip(from, to, fine, (s) => lay(s).map(([d, y]) => [d, y + 0.012] as const), stuff.baked.veil, { pits, tint: (s, d) => dirt.copy(blue).multiplyScalar(0.96 + 0.06 * noise(s * 0.2, d * 0.4)), flow: (s) => [0, 0, 1.4 * wet(s), FLOW.shore] }));
    }
    const starry = trip.much(from, 'star') + trip.much(to, 'star') > 0;
    if (starry) {
      const plain = new THREE.Color('#5a5e78');
      group.add(this.strip(from, to, fine, (s) => lay(s).map(([d, y]) => [d, y + 0.012] as const), stuff.baked.veil, { pits, tint: () => plain, flow: (s, d) => [d, s, trip.much(s, 'star'), FLOW.star + Math.max(-ROAD_HALF - left(s), 0) / 24] }));
    }
    if (trip.much(from, 'ice') + trip.much(to, 'ice') > 0) group.add(this.strip(from, to, fine, (s) => lay(s).map(([d, y]) => [d, y + 0.012] as const), stuff.baked.veil, {
      pits, tint: (s) => heading(road.at(s).h),
      flow: (s, d) => [d - left(s) - ROAD_HALF + (1 - this.glacier(s)) * 200, s, trip.much(s, 'ice') * smooth(Math.min(d - left(s), road.edges(s)[1] - d), -1.35, -0.75), FLOW.ice],
    }));
    const stand = (thing: THREE.Object3D, s: number, d: number, y = 0, turn = 0) => {
      this.place(s, d, y, thing.position);
      const lean = Math.atan((road.y(s + 2) - road.y(s - 2)) / 4);
      thing.rotation.set(lean, -road.at(s).h + turn, 0, 'YXZ');
      group.add(thing);
      return thing;
    };
    const mark = (d: (s: number) => number, half: number, a = from, b = to) => {
      if (b > a) group.add(this.strip(a, b, Math.min(pits.length ? 0.4 : 2, b - a), (s) => [[d(s) - half, 0.045], [d(s) + half, 0.045]], stuff.line, { pits, skip: (s, d) => noise(s * 1.7, d) > 0.93 }));
    };
    mark((s) => left(s) + 0.22, 0.09);
    mark((s) => road.edges(s)[1] - 0.22, 0.09);
    for (let s = Math.ceil(from / 8) * 8; s < to; s += 8) for (const side of [-1, 1]) {
      const [lo, hi] = road.edges(s);
      const d = (side * LANE) / 2;
      if (d - lo > 1.2 && hi - d > 1.2) mark(() => d, 0.07, s, Math.min(s + 3.2, to));
    }

    this.other(from, to, group, stand, glow, trees, roles);
    const span = trip.within(from + 1, 'bridge');
    if (span) {
      bridge(span, this, site, stuff.works);
      return finish();
    }
    if (room) {
      const more = halls[room.kind](room, this, site, stuff.works, stuff.baked, daylight(trip.light(room.from - 30).a));
      this.plant(group, more, from, random);
      for (const x of road.ramps) if (x.s >= from && x.s < to) stand(props.ramp(), x.s, x.x);
      for (const b of road.blocks) if (b.s >= from && b.s < to) this.obstacle(b, stand, group, random);
      return finish();
    }
    const empty = pure(...VOID);
    /** How much there is of what edges a road with nothing under it. It comes as the wall goes, or as the last kind goes. */
    const rim = (s: number) => {
      const { a, b } = trip.region(s), none = (r: Region) => VOID.some((v) => v === r);
      return none(a) && none(b) ? 1 : smooth(trip.much(s, ...VOID), 0.42, 0.8);
    };
    const dress = (what: typeof STREETS | typeof OPEN | typeof WILD) => {
      for (const [region, build] of Object.entries(what) as [Region, NonNullable<(typeof STREETS)['torii']>][]) if (trip.much(from, region) + trip.much(to, region) > 0) this.plant(group, build(this, site, stuff.works, stuff.baked, { much: (s) => trip.much(s, region) * (region === 'flowers' ? 1 - smooth(trip.span('tunnel', s, 100), 0.15, 0.6) : 1), rim, left, wall: (s) => this.glacier(s), meet: m, both: !!both }), from, random, region);
    };
    // Banks, finer than the hills they run into
    const banks = [[-1.5, -2, -2.7, -3.6, -4.8, -6.4, -8.4, -10.8, -13.4], [1.25, 1.7, 2.4, 3.4, 4.8, 6.4, 8.4, 10.8, 13.4]];
    if (!empty) for (const outs of banks) {
      const { mesh } = this.sheet(CHUNK / 2, outs.length - 1, (i, j) => {
        const s = from + i * 2;
        const out = outs[clamp(j, 0, outs.length - 1)]! + (j < 0 ? 0.3 : j >= outs.length ? 1 : 0) * -Math.sign(outs[0]!) * (j < 0 ? 1 : -1);
        const [lo, hi] = [left(s), road.edges(s)[1]];
        // With no wall it comes right up to the road
        const d = (out < 0 ? lo + out : hi + out) + (out < 0 && j < 1 ? 0.45 * trip.much(s, ...BARE) : 0);
        const p = road.at(s);
        return { x: p.x + Math.cos(p.h) * d, z: p.z - Math.sin(p.h) * d, s, d };
      }, (_i, j) => (j === outs.length - 1 ? 0.5 : 0), () => true, trees, outs[0]! > 0 ? pits : []);
      group.add(mesh);
    }

    if (!empty) group.add(this.strip(from, to, 3, (s) => {
      const lo = left(s);
      const wall = high?.(s) ?? this.lie(s).wall;
      const down = this.sunk(s, wall);
      return [[lo - 1.1, -0.3 - down], [lo - 1.15 - wall * 0.055, wall - 0.1 - down]];
    }, stuff.joint));
    const town = this.fence(from) + this.fence(to) < 0.02;
    if (!town) {
      const [plain, fine] = [this.wall(from, stuff.walls.plain, line, high), this.wall(from, stuff.walls.fine, line, high)];
      roles.set(plain, 'plain').set(fine, 'fine');
      group.add(plain, fine);
    }

    // The rail along the drop, gone where the road is
    const rail = (s: number) => road.edges(s)[1] + 0.75;
    const lost = (s: number) => inHole(s, rail(s));
    // It hangs down and out where what held it up has gone
    const hang = (s: number) => (1 - smooth(near(s, rail(s)), 0, 2.6)) ** 2;
    const beam = this.strip(from, to, pits.length ? 0.5 : 2, (s) => [[0.05, 0.5], [-0.07, 0.56], [0.02, 0.69], [-0.07, 0.82], [0.05, 0.88]].map(([d, y]) => [rail(s) + d! + hang(s) * 0.7, y! - hang(s) * 0.75 - (1 - this.fence(s)) * 1.1] as const), stuff.rail, { skip: lost });
    const posts = new THREE.InstancedMesh(stuff.post, stuff.rail, CHUNK / 4);
    for (let i = 0; i < CHUNK / 4; i++) posts.setMatrixAt(i, new THREE.Matrix4().setPosition(this.place(from + i * 4, rail(from + i * 4) + 0.12, near(from + i * 4, rail(from + i * 4)) < 0.5 ? -9 : 0.36 - (1 - this.fence(from + i * 4)) * 1.1)));
    if (!town) group.add(beam, posts);

    this.lawn(from, group, roles, random, inHole, trees, empty);

    const row = this.row(k), low: Plant[] = [];
    const put = (s: number, d: number, size: number, tones: Plant['tones']) => {
      const v = this.place(s, d);
      const y = this.height(s, d, v.x, -v.z);
      if (y < RIVER + 1.5 || road.apart(s, d, 1.3) || trip.much(s, ...VOID) > 0.3) return;
      low.push({ x: v.x, y: y - 0.05, z: v.z, size, turn: random() * 7, tones, leaf: FLORA[region].leaf, snow: trip.much(s, 'snow') });
    };
    let region: Region = 'maple';
    if (!empty) for (let s = from; s < to; s += 2 + random() * 4) {
      const land = trip.region(s);
      region = random() < land.t ? land.b : land.a;
      const { bushes } = FLORA[region];
      if (!bushes.length) continue;
      const tones = bushes[bushes.length > 2 && random() < 0.4 ? 2 + Math.floor(random() * (bushes.length - 2)) : Math.floor(random() * 2)]!;
      if (random() < 0.7) put(s, road.edges(s)[0] - 1.65 - random() * 0.9, 0.4 + random() * 0.45, tones);
      if (random() < 0.5) put(s, road.edges(s)[1] + 2.2 + random() * 9, 0.4 + random() * 0.5, tones);
    }
    const [canes, trees2] = [row.filter((p) => p.cane), row.filter((p) => !p.cane)];
    if (trees2.length) group.add(grow.crown('near', trees2), grow.trunks('near', trees2));
    if (canes.length) group.add(grow.crown('cane', canes), grow.trunks('cane', canes.filter((p) => !p.behind)));
    if (low.length) group.add(grow.crown('bush', low));

    // What stands beside the road
    const mine = (s: number) => s >= from && s < to;
    // Signs stand on top of the wall, or behind the rail and clear above it.
    const post = (thing: THREE.Object3D, s: number, side: number, turn = 0) => stand(thing, s, side < 0 ? road.edges(s)[0] - 2 : road.edges(s)[1] + 1.55, side < 0 ? this.lie(s).wall - 0.1 : 0, turn);
    for (let s = Math.ceil(from / 32) * 32; s < to; s += 32) {
      if (trip.much(s, ...BARE) > 0.5 || near(s, road.edges(s)[1] + 2.1) < 1.6) continue;
      stand(stuff.lantern.clone(), s, road.edges(s)[1] + 2.1, -0.15);
      const v = this.place(s - 0.7, road.edges(s)[1] + 1.95, 1.4);
      glow.disc(v, 1.7, '#ffe2a0', 1, true);
      glow.disc(v, 1.7, '#ffc870', 1, true);
      glow.disc(v, 7, '#ff9a3c', 0.6, true);
      glow.pool((x, y) => this.place(s + y * 6, road.edges(s)[1] - 0.2 + x * 5.5, 0.1), '#ff9440', 0.3, true);
    }
    if (trip.much(from, 'village') + trip.much(to, 'village') > 0) this.plant(group, village(this, site, stuff.works, (s) => trip.much(s, 'village')), from, random);
    if (Math.min(trip.much(from, 'cherry', 'bigsur'), trip.much(to, 'cherry', 'bigsur')) > 0.6) {
      const f = FLORA[trip.region(from).a];
      this.plant(group, { near: [], bush: [], far: coast(this, site, stuff.works, (s) => trip.sea(s), [...f.rock, f.grass[0]]) }, from, random);
    }
    dress(STREETS);
    dress(OPEN);
    dress(WILD);
    const drop = trip.within(from + CHUNK, 'fall') ?? trip.within(from + CHUNK / 2, 'fall') ?? trip.within(from, 'fall');
    if (drop && mine(drop.s)) this.plant(group, fall(drop, this, site, stuff.works), from, random);
    for (const b of road.corners) {
      for (let i = 0, s = b.start + 4; s < b.end - 6; s += 11, i++) if (mine(s)) post(props.chevron(b.blind, b.dir), s, -b.dir, -b.dir * 0.35);
      const s = b.start + 16;
      if (b.blind && mine(s)) post(props.mirror(), s, -b.dir, -b.dir * 0.5);
    }
    for (const n of road.narrows) {
      const edge = (s: number) => (n.side < 0 ? road.edges(s)[0] : road.edges(s)[1]);
      if (mine(n.start - 8)) post(props.narrow(n.side), n.start - 8, n.side);
      for (let s = n.start + 5; s < n.start + 42; s += 6) if (mine(s)) stand(props.cone(), s, edge(s) + n.side * 0.35);
    }
    for (const r of road.ramps) if (mine(r.s)) stand(props.ramp(), r.s, r.x);
    for (const b of road.blocks) if (mine(b.s)) this.obstacle(b, stand, group, random);
    for (const l of this.landmarks) if (mine(l.s)) this.build(l, group, roles);
    finish();
  }

  /** The road coming the other way: where it runs by itself, the line between the two, and what stands on it. */
  private other(from: number, to: number, group: THREE.Group, stand: (o: THREE.Object3D, s: number, d: number, y?: number, turn?: number) => void, glow: Glows, trees: Plant[], roles: Job['roles']) {
    const { stuff, road, props } = this;
    const m = road.meet(from) ?? road.meet(to);
    if (!m) return;
    const spot = new THREE.Vector3(), white = new THREE.Color('#ffffff'), dirt = new THREE.Color();
    const near = (s: number) => road.other(m, s);
    const rise = (s: number) => road.rise(m, s);
    const line = (d: (s: number) => number, half: number, a = from, b = to, up: (s: number) => number = () => 0, material: THREE.Material = stuff.line) => {
      [a, b] = [Math.max(a, from), Math.min(b, to)];
      if (b - a > 0.3) group.add(this.strip(a, b, Math.min(2, b - a), (s) => [[d(s) - half, 0.05 + up(s)], [d(s) + half, 0.05 + up(s)]], material, { skip: (s, d) => noise(s * 1.7, d) > 0.95 }));
    };
    const village = this.fence(from) + this.fence(to) < 0.02;
    const empty = Math.min(this.trip.much(from, ...VOID), this.trip.much(to, ...VOID)) > 0.99;
    for (const [a, b] of [[m.from - SEEN, m.from - PAINT], [m.to + PAINT, m.to + SEEN]] as const) {
      const [p, q] = [Math.max(a, from), Math.min(b, to)];
      if (q - p < 0.5) continue;
      const f = [0, 0.05, 0.12, 0.25, 0.4, 0.5, 0.6, 0.75, 0.88, 0.95, 1];
      group.add(this.strip(p, q, 2, (s) => f.map((k) => [lerp(near(s) - OTHER - 1.2, near(s) + 1.2, k), 0.02 + rise(s) - 0.12 * +(k === 0 || k === 1)] as const), stuff.asphalt, {
        tint: (s, d, i) => {
          const { a, b, t } = this.trip.region(s);
          return this.shade(this.place(s, d, 0, spot).x, -spot.z, trees, white.clone().lerp(dirt.copy(GROUND[a].dirt).lerp(GROUND[b].dirt, t), i < 2 || i > 8 ? 0.85 : 0)).clone();
        },
      }));
      if (this.trip.much(p, 'star') + this.trip.much(q, 'star') > 0) group.add(this.strip(p, q, 2, (s) => f.map((k) => [lerp(near(s) - OTHER - 1.2, near(s) + 1.2, k), 0.032 + rise(s)] as const), stuff.baked.veil, { tint: () => new THREE.Color('#5a5e78'), flow: (s, d) => [d - near(s) + near(m.from - PAINT), s, this.trip.much(s, 'star'), FLOW.star - 0.3] }));
      if (this.trip.much(p, 'ice') + this.trip.much(q, 'ice') > 0) group.add(this.strip(p, q, 2, (s) => f.map((k) => [lerp(near(s) - OTHER - 1.2, near(s) + 1.2, k), 0.032 + rise(s)] as const), stuff.baked.veil, { tint: (s) => heading(road.at(s).h), flow: (s, d) => [200, s, this.trip.much(s, 'ice') * smooth(Math.min(d - near(s) + OTHER, near(s) - d), -1.2, -0.6), FLOW.ice] }));
      line((s) => near(s) - 0.22, 0.09, a, b, rise);
      line((s) => near(s) - OTHER + 0.22, 0.09, a, b, rise);
      // Fine ground either side of it
      const outs = [[-1.3, -2, -2.7, -3.6, -4.8, -6.4, -8.4, -10.8, -13.4], [1, 1.7, 2.4, 3.4, 4.8, 6.4, 8.4]];
      if (!empty && (from < m.from - PAINT - 1 || to > m.to + PAINT + 1)) for (const list of outs) {
        const { mesh } = this.sheet(CHUNK / 2, list.length - 1, (i, j) => {
          const s = from + i * 2;
          const o = list[clamp(j, 0, list.length - 1)]! + (j < 0 ? 0.3 : j >= list.length ? 1 : 0) * -Math.sign(list[0]!) * (j < 0 ? 1 : -1);
          const edge = near(clamp(s, m.from - SEEN, m.to + SEEN));
          // No further than the bank by this road, where they're close
          const d = o < 0 ? edge - OTHER + o : Math.min(edge + o, Math.max(edge + 0.5, -ROAD_HALF - 1.5));
          const p = road.at(s);
          return { x: p.x + Math.cos(p.h) * d, z: p.z - Math.sin(p.h) * d, s, d };
        }, (_i, j) => (j === list.length - 1 ? 0.5 : 0), () => true, trees);
        group.add(mesh);
      }
      if (!village && (to <= m.from - PAINT + 1 || from >= m.to + PAINT - 1)) {
        const edge = (s: number) => near(clamp(s, m.from - SEEN, m.to + SEEN)) - OTHER;
        const high = (s: number) => this.high(m, s);
        const [plain, fine] = [this.wall(from, stuff.walls.plain, edge, high, rise), this.wall(from, stuff.walls.fine, edge, high, rise)];
        roles.set(plain, 'plain').set(fine, 'fine');
        group.add(plain, fine, this.strip(from, to, 3, (s) => [[edge(s) - 1.1, rise(s) - 0.3 - this.sunk(s, high(s))], [edge(s) - 1.15 - high(s) * 0.055, rise(s) + high(s) - 0.1 - this.sunk(s, high(s))]], stuff.joint));
      }
    }
    const [A, B] = [m.from, m.to];
    // Under the seam, where the road's width steps
    for (const s of [A - PAINT, B + PAINT]) if (s === from) group.add(this.strip(s - 1.5, s + 1.5, 1.5, () => [-ROAD_HALF - OTHER - 3, -ROAD_HALF, 0, ROAD_HALF].map((d) => [d, -0.012] as const), stuff.asphalt, { tint: () => white }));
    for (const [a, b] of [[A - PAINT, A - 8], [B + 8, B + PAINT]] as const) {
      line(() => -ROAD_HALF + 0.22, 0.09, a, b);
      line((s) => near(s) - 0.22, 0.09, a, b);
    }
    // Between the two: a pair in orange, and posts that give
    for (const o of [-0.17, 0.17]) line(() => -ROAD_HALF + o, 0.07, A - 8, B + 8, undefined, stuff.orange);
    for (let s = Math.ceil(from / 8) * 8; s < to; s += 8) if (s > A - SEEN && s < B + SEEN - 4) line((t) => near(t) - OTHER / 2, 0.07, s, s + 3.2, rise);
    // Stripes over the paint, the way each side should go
    for (let s = Math.ceil(from / 3) * 3; s < to; s += 3) if ((s > A - PAINT && s < A - 13) || (s > B + 13 && s < B + PAINT)) {
      const back = s < A ? 1 : -1, g = road.gap(m, s);
      for (const [a, b] of [[0.12, g / 2], [g / 2, g - 0.02]] as const) {
        const at = (d: number) => s + back * (g / 2 - Math.abs(d - g / 2)) * 0.9;
        const shape = new THREE.BufferGeometry();
        shape.setAttribute('position', new THREE.Float32BufferAttribute([[a, 0], [b, 0], [b, 0.55], [a, 0.55]].flatMap(([d, l]) => this.place(at(d!) + l!, -ROAD_HALF - d!, 0.052).toArray()), 3));
        shape.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
        shape.setIndex([0, 2, 1, 0, 3, 2]);
        shape.computeVertexNormals();
        group.add(new THREE.Mesh(shape, stuff.line));
      }
    }
    const shut = road.blocks.filter((b) => b.s > A && b.s < B && !b.ramp);
    for (let s = Math.ceil(from / 7) * 7; s < to; s += 7) if (s > A - 12 && s < B + 12 && !shut.some((b) => s > b.s - b.length / 2 - 48 && s < b.s + b.length / 2 + 26)) stand(props.wand(), s, -ROAD_HALF);
  }

  /** Puts in what grows on and round something that's built, as whatever grows here. */
  private plant(group: THREE.Group, more: { near: Plant[]; far: Plant[]; bush: Plant[] }, from: number, random: () => number, as?: Region) {
    const { a, b, t } = this.trip.region(from + CHUNK / 2);
    const [f, snow] = [FLORA[as ?? (t > 0.5 ? b : a)], this.trip.much(from + CHUNK / 2, 'snow')];
    for (const p of [...more.near, ...more.far]) [p.tones, p.leaf, p.snow] = [f.trees[Math.floor(random() * 5)]!, f.leaf, snow];
    for (const p of more.bush) [p.tones, p.leaf, p.snow] = [f.bushes[Math.floor(random() * f.bushes.length)]!, f.leaf, snow];
    const { grow } = this;
    if (more.near.length) group.add(grow.crown('near', more.near), grow.trunks('near', more.near));
    if (more.far.length) group.add(grow.crown('mid', more.far), grow.trunks('far', more.far));
    if (more.bush.length) group.add(grow.crown('bush', more.bush));
  }

  /** Snow on whatever faces up. */
  private whiten(group: THREE.Group, roles: Job['roles'], much: number) {
    if (much < 0.05) return;
    const { earth, asphalt, glow, works } = this.stuff;
    const not = new Set<unknown>([earth, asphalt, glow, works.bright, works.plain, works.water, works.mist, works.foam, works.tunnel.lining, works.tunnel.road, works.tunnel.plain, works.gallery.road, works.gallery.plain, ...Object.values(this.stuff.baked)]);
    const white = new THREE.Color('#e6effb'), c = new THREE.Color();
    for (const o of [...group.children]) {
      if (!(o instanceof THREE.Mesh) || o instanceof THREE.InstancedMesh || o.userData.template || not.has(o.material)) continue;
      const { color, normal } = o.geometry.attributes as Record<string, THREE.BufferAttribute>;
      if (!color || !normal) continue;
      const g = (o.geometry as THREE.BufferGeometry).clone();
      const list = g.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < list.count; i++) c.fromBufferAttribute(list, i).lerp(white, smooth(normal.getY(i), 0.35, 0.8) * 0.92 * much).toArray(list.array, i * 3);
      o.geometry = g;
    }
    void roles;
  }

  /** Makes one mesh of everything in a stretch that's made of the same thing. */
  private join(group: THREE.Group, roles: Job['roles']) {
    group.updateMatrixWorld(true);
    const alike = new Map<string, THREE.Mesh[]>();
    group.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || o instanceof THREE.InstancedMesh || o.userData.template || roles.has(o)) return;
      const key = [(o.material as THREE.Material).uuid, !!o.geometry.index, ...Object.keys(o.geometry.attributes).sort()].join();
      alike.set(key, [...(alike.get(key) ?? []), o]);
    });
    for (const list of alike.values()) {
      if (list.length < 2) continue;
      const shapes = list.map((o) => o.geometry.clone().applyMatrix4(o.matrixWorld));
      const whole = mergeGeometries(shapes);
      if (!whole) continue;
      const mesh = new THREE.Mesh(whole, list[0]!.material);
      for (const o of list) o.removeFromParent();
      group.add(mesh);
    }
  }


  private obstacle(b: Block, stand: (o: THREE.Object3D, s: number, d: number, y?: number, turn?: number) => void, group: THREE.Group, random: () => number) {
    const { props, road, grow } = this;
    const [lo, hi] = road.edges(b.s);
    const [from, to] = [Math.max(b.from, lo), Math.min(b.to, hi)];
    if (b.kind === 'hole') {
      const pit = this.holes(b.s, 0).find((p) => p.block === b)!;
      const { dirt, rock } = this.made(b.s);
      group.add(...pit.build(this, this.stuff, dirt, rock, this.trip.much(b.s, 'snow')));
      const n = Math.max(1, Math.round((to - from) / 2.6));
      if (!b.ramp) for (let i = 0; i < n; i++) stand(props.barrier(), b.s - b.length / 2 - 0.9, from + ((i + 0.5) / n) * (to - from), 0, (random() - 0.5) * 0.3);
      return;
    }
    if (b.kind === 'rocks') return void stand(props.slide(to - from, Math.floor(b.s) % 97), b.s, (from + to) / 2);
    const land = this.trip.region(b.s);
    const flora = FLORA[land.t > 0.5 ? land.b : land.a];
    const tones = flora.trees[Math.floor(random() * 4)]!;
    const leafy = (s: number, d: number, y: number, size: number): Plant => {
      const v = this.place(s, d, y);
      return { x: v.x, y: v.y, z: v.z, size, turn: random() * 7, tones, leaf: flora.leaf, snow: this.trip.much(b.s, 'snow') };
    };
    const inner = this.trip.within(b.s, ...HALLS), where = inner ? (inner.kind as Hall) : land.t > 0.5 ? land.b : land.a;
    if (b.kind === 'fallen') {
      const thing = where === 'islands' ? null : toppled(where, to - from, b.s);
      if (thing) {
        thing.scale(1, 1.75, 1.75);
        return void stand(new THREE.Mesh(thing, this.stuff.works.solid), b.s, (from + to) / 2);
      }
      stand(props.fallen(to - from, Math.floor(b.s) % 97), b.s, (from + to) / 2);
      // Its top, all in leaf, reaches as far as the line and no further
      group.add(grow.crown('bush', Array.from({ length: 13 }, (_, i) => {
        const k = i / 12, size = 1.25 - k * 0.45 + random() * 0.2;
        return leafy(b.s + (random() - 0.5) * 2.6, from + 1.7 + k * (to - from) * 0.5, 0.5 + random() * 1.3, size);
      })));
      return;
    }
    const roots = b.from < -ROAD_HALF + 0.1 ? -1 : 1;
    const thing = toppled(where, to - from, b.s);
    if (thing) return void stand(new THREE.Mesh(thing, this.stuff.works.solid), b.s, (from + to) / 2);
    // Its roots are still on the bank it came from
    const [a, z] = [from - (roots < 0 ? 0.8 : 0), to + (roots > 0 ? 1.4 : 0)];
    stand(props.log(z - a, roots, b.s), b.s, (a + z) / 2);
    const leaves: Plant[] = Array.from({ length: Math.round((z - a) * 1.3) }, (_, i) => leafy(b.s + (random() - 0.5) * 1.3, clamp(roots < 0 ? z - i * 0.72 : a + i * 0.72, from + 0.4, to - 0.4), 0.45 + random() * 0.4, 0.5 + random() * 0.35));
    group.add(grow.crown('bush', leaves));
  }

  private build(l: Landmark, group: THREE.Group, roles: Job['roles']) {
    const { stuff } = this;
    const h = this.road.at(l.s).h;
    const set = (mesh: THREE.Mesh, along: number, across: number, up: number, turn: number) => {
      const one = mesh.clone();
      one.position.set(l.x + Math.sin(h) * along + Math.cos(h) * across, l.y + up, -(l.z + Math.cos(h) * along - Math.sin(h) * across));
      one.rotation.y = -h + turn;
      roles.set(one, 'always');
      group.add(one);
    };
    const kind = l.far ? 0 : [2, 1, 0][Math.round(l.s / 7) % 3];
    if (kind !== 1) set(stuff.pagoda, kind === 2 ? 11 : 0, kind === 2 ? 7 : 0, 0.5, 0.35);
    if (kind) set(stuff.hall, kind === 2 ? -4 : 0, kind === 2 ? -9 : 0, 1.4, 0.4);
  }

  /** Grass and fallen leaves, thickest where one thing meets another. */
  private lawn(from: number, group: THREE.Group, roles: Job['roles'], random: () => number, inHole: (s: number, d: number) => boolean, trees: Plant[], empty: boolean) {
    const { road, grow } = this;
    const lush = (s: number) => { const { a, b, t } = this.trip.region(s); return lerp(FLORA[a].lush ?? 1, FLORA[b].lush ?? 1, t); };
    const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), v = new THREE.Vector3(), size = new THREE.Vector3();
    const [q, spin, m, color] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];
    const make = (shape: THREE.BufferGeometry, material: THREE.Material, max: number) => {
      const mesh = new THREE.InstancedMesh(shape, material, max);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
      return mesh;
    };
    const finish = (mesh: THREE.InstancedMesh, count: number) => {
      mesh.count = count;
      roles.set(mesh, 'thin');
      if (count) group.add(mesh);
    };
    if (!empty) for (const shape of grow.tufts) {
      const mesh = make(shape, grow.grass, TUFTS);
      let count = 0;
      for (let i = 0; i < TUFTS; i++) {
        const s = from + random() * CHUNK;
        const [lo, hi] = road.edges(s);
        const left = i % 2 === 0;
        const out = left ? 1.55 + random() ** 1.7 * 11 : 1.2 + random() ** 1.4 * 13;
        const d = left ? lo - out : hi + out;
        this.place(s, d, 0, v);
        const thick = fbm(v.x * 0.3, -v.z * 0.3, 2);
        // It thins to nothing instead of stopping
        const full = smooth(thick, 0.24, 0.6) * (1 - 0.55 * this.trip.much(s, 'snow')) * lush(s) * (1 - smooth(this.trip.much(s, ...VOID), 0.2, 0.5));
        if (full < 0.12 || road.apart(s, d, 0.9)) continue;
        const y = this.height(s, d, v.x, -v.z);
        const [a, b] = [this.height(s, d, v.x + 0.6, -v.z) - y, this.height(s, d, v.x, -v.z + 0.6) - y];
        n.set(-a / 0.6, 1, b / 0.6).normalize();
        if (n.y < 0.5) continue;
        v.y = y;
        const big = (0.36 + random() * 0.36) * (0.45 + 0.75 * full) * (left ? 1 : 0.6 + 0.4 * smooth(out, 1.2, 3));
        this.soil(s, v.x, -v.z, y, Math.sqrt(1 - n.y * n.y) / n.y, out, color);
        this.shade(v.x, -v.z, trees, color).multiplyScalar(0.96 + random() * 0.12);
        q.setFromUnitVectors(up, n).multiply(spin.setFromAxisAngle(up, random() * 7));
        mesh.setMatrixAt(count, m.compose(v, q, size.set(big * 1.25, big * 1.25, big * 1.25)));
        mesh.setColorAt(count++, color);
      }
      finish(mesh, count);
    }
    const euler = new THREE.Euler();
    for (const shape of grow.leaves) {
      const mesh = make(shape, grow.litter, LITTER);
      let count = 0;
      for (let i = 0; i < LITTER; i++) {
        const s = from + random() * CHUNK;
        const land = this.trip.region(s);
        const { leaves } = FLORA[random() < land.t ? land.b : land.a];
        if (random() < this.trip.much(s, 'ice') * 1.4) continue;
        const [lo, hi] = road.edges(s);
        const where = random();
        const deep = fbm(s * 0.16 + (where < 0.5 ? 0 : 40), 2, 3);
        const f = random() ** 1.8;
        // Heaped against the wall, blown along the kerb, scattered over the road and the grass
        const d = where < 0.5 ? lo - 0.85 + f * (0.4 + deep * 1.6) : where < 0.78 ? hi + 1.5 - f * (0.6 + deep * 1.7) : lo + random() * (hi - lo);
        if (inHole(s, d) || (empty && (where < 0.78 || i % 3)) || (where < 0.78 && this.trip.much(s, ...VOID) > 0.35)) continue;
        const heap = where < 0.5 ? (1 - f) ** 2 * deep * 0.45 * random() : 0;
        this.place(s, d, 0.05 + heap, v);
        q.setFromEuler(euler.set(-Math.PI / 2 + (random() - 0.5) * 0.9, (random() - 0.5) * 0.9, random() * 7, 'YXZ'));
        const big = 0.11 + random() * 0.09;
        mesh.setMatrixAt(count, m.compose(v, q, size.set(big, big, big)));
        mesh.setColorAt(count++, color.set(leaves[Math.floor(random() * leaves.length)]!).multiplyScalar(0.8 + random() * 0.25));
      }
      finish(mesh, count);
    }
  }

  /** Buildings are sited well before the land under them is made. */
  private site(to: number) {
    while (this.sited < to) {
      const s = this.sited;
      const far = this.kinds++ % 2 === 1;
      const { trip } = this;
      this.sited += 210 + wave(s, 50, 8) * 130;
      // Not where there's no ground for one, or something else to look at
      if (trip.much(s, 'bigsur', ...BARE.filter((r) => r !== 'torii')) > 0 || HALLS.some((k) => trip.span(k, s, 90) > 0) || (far && trip.sea(s) > 0) || trip.span('bridge', s, 90) > 0 || trip.span('tunnel', s, 40) > 0 || trip.span('gallery', s, 40) > 0 || (!far && trip.span('fall', s, 60) > 0) || (far && trip.marks.some((m) => m.kind === 'train' && s > m.from - 60 && s < m.to + 60))) continue;
      if (!far && [-60, 0, 60].some((o) => this.road.meet(s + o))) continue;
      const [lo, hi] = this.road.edges(s);
      const d = far ? hi + 122 : lo - 44;
      const p = this.road.at(s);
      const y = far ? 4 + wave(s, 90, 3) * 12 : this.road.y(s) + 25 + wave(s, 90, 3) * 6;
      this.landmarks.push({ s, d, x: p.x + Math.cos(p.h) * d, z: p.z - Math.sin(p.h) * d, y, r: far ? 24 : 17, wide: far ? 2.6 : 1.7, far });
    }
  }

  /** Works out what's wanted from here, and says what isn't any more. */
  plan(s: number) {
    const here = (this.here = this.road.at(s));
    const away = (x: number, z: number) => Math.hypot(x - here.x, z - here.z);
    this.site(s + 960);
    this.landmarks = this.landmarks.filter((l) => l.s > s - 250);
    const want = (key: string, at: Spot, make: (job: Job) => void) => {
      if (this.jobs.has(key)) return;
      const job: Job = { at, group: new THREE.Group(), roles: new Map(), make: () => make(job) };
      this.jobs.set(key, job);
      this.spots.set(key, at);
    };
    const first = Math.floor((s - BEHIND) / CHUNK);
    for (let k = first; k * CHUNK < s + 700; k++) {
      const { x, z } = this.road.at((k + 0.5) * CHUNK);
      if (away(x, z) < REACH) want(`c${k}`, { x, z, from: k * CHUNK }, (job) => this.chunk(k, job));
    }
    // By how far off it is, not how far along: a bend brings the land beside a later stretch into view.
    const wanted = new Set<string>();
    for (let a = s - 60; a < s + 1000; a += 24) {
      const p = this.road.at(a);
      for (let d = -140; d <= 230; d += 28) {
        const [tx, tz] = [Math.floor((p.x + Math.cos(p.h) * d) / TILE), Math.floor((p.z - Math.sin(p.h) * d) / TILE)];
        const at = { x: (tx + 0.5) * TILE, z: (tz + 0.5) * TILE };
        if (away(at.x, at.z) > REACH) continue;
        wanted.add(`t${tx},${tz}`);
        want(`t${tx},${tz}`, at, (job) => this.tile(tx, tz, job.group));
      }
    }
    // A railway goes its own way.
    for (const m of this.trip.marks) if (m.kind === 'train' && m.s + 20 < s + 1000) {
      const line = this.trip.line(m);
      for (let u = 0; u < line.long - BAY * 3; u += BAY * 3) {
        const p = line.at(u + BAY * 1.5);
        const key = `v${m.id},${u}`;
        if (p.z < here.z - 110 || away(p.x, p.z) > REACH) continue;
        wanted.add(key);
        want(key, { x: p.x, z: p.z }, (job) => {
          job.group.add(viaduct(line, u, this.stuff.works));
          this.whiten(job.group, job.roles, this.trip.much(m.s, 'snow'));
        });
      }
    }
    const gone = [...this.spots].filter(([key, at]) => (at.from === undefined ? !wanted.has(key) && at.z + TILE < here.z - 90 : at.from < first * CHUNK)).map(([key]) => key);
    for (const key of gone) {
      this.jobs.delete(key);
      this.spots.delete(key);
    }
    for (const k of this.rows.keys()) if (k < first - 1) this.rows.delete(k);
    for (const key of this.woods.keys()) if ((Number(key.split(',')[1]) + 3) * TILE < here.z - 90) this.woods.delete(key);
    return gone;
  }

  /** Makes the nearest thing still wanted. */
  next() {
    let [best, key]: [Job | null, string] = [null, ''];
    let least = Infinity;
    for (const [k, job] of this.jobs) {
      if (!job) continue;
      const far = Math.hypot(job.at.x - this.here.x, job.at.z - this.here.z);
      if (far < least) [best, key, least] = [job, k, far];
    }
    if (!best) return null;
    this.jobs.set(key, null);
    try {
      best.make();
    } catch (e) {
      // Better a gap in the land than none from here on
      console.error(e);
    }
    const { at, group, roles } = best;
    return { key, at, group, role: (o: THREE.Object3D) => roles.get(o) };
  }
}
