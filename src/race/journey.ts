import { ROAD_HALF, SEEN, seeded, type Road } from './game';

/** Where a run goes: which country it passes through, in what light, and what stands along the way. It all follows
 * from the road and its number, so the thread that draws and the one that lays the land agree. It changes nothing
 * about how the road drives: whatever is built goes where the road is clear anyway. */
export type Region = 'maple' | 'bamboo' | 'village' | 'snow' | 'cherry' | 'bigsur' | 'clouds' | 'torii' | 'flowers' | 'palm' | 'desert' | 'festival' | 'neon' | 'star' | 'islands' | 'ice' | 'jungle';
export type Light = 'day' | 'golden' | 'dusk' | 'night' | 'dawn' | 'bamboo' | 'snow' | 'cherry' | 'bigsur' | 'clouds' | 'torii' | 'flowers' | 'palm' | 'desert' | 'festival' | 'neon' | 'star' | 'islands' | 'ice' | 'jungle' | Hall;
/** Great indoor places, driven right through. */
export type Hall = 'lava' | 'temple' | 'reef';
export const HALLS = ['lava', 'temple', 'reef'] as const;
/** Two of them are underground. The road goes down to them in a cutting, which closes over once it's deep enough: how deep
 * it goes, over how many metres, and how far in there's a roof. */
export const DOWN = { deep: 30, way: 170, shut: 104 };
export const deep = (k: Kind) => k === 'lava' || k === 'reef';
type Leg = { from: number; region: Region; light: Light };
export type Kind = 'tunnel' | 'bridge' | 'gallery' | 'fall' | 'train' | Hall;
/** `from` and `to` are whole stretches for what's driven through. `s` is the middle of a waterfall, or where a railway leaves the road. */
export type Mark = { id: number; kind: Kind; from: number; to: number; s: number };
/** One region giving way to the next: `t` is how far, 0 to 1. */
export type Blend<T> = { a: T; b: T; t: number };

export const CHUNK = 48;
/** The time of day goes round, with a choice of places for each. How likely each is to begin with, and how likely in the
 * end; the rarer ones aren't met before `from` metres, and are as likely as they get `EASE` metres after that. */
type Place = { region: Region; light: Light; odds: readonly [number, number]; from?: number };
const HOURS: Place[][] = [
  [
    { region: 'maple', light: 'day', odds: [1, 0.3] }, { region: 'bamboo', light: 'bamboo', odds: [1, 0.5] }, { region: 'cherry', light: 'cherry', odds: [1, 0.5] }, { region: 'snow', light: 'snow', odds: [1, 0.6] },
    { region: 'torii', light: 'torii', odds: [0, 1.2], from: 2600 }, { region: 'flowers', light: 'flowers', odds: [0, 1.2], from: 2600 }, { region: 'palm', light: 'palm', odds: [0, 1.3], from: 3600 },
    { region: 'jungle', light: 'jungle', odds: [1.2, 1.2], from: 2700 },
  ],
  [{ region: 'maple', light: 'golden', odds: [1, 0.35] }, { region: 'bigsur', light: 'bigsur', odds: [1, 0.7] }, { region: 'desert', light: 'desert', odds: [0, 1.5], from: 5000 }],
  [{ region: 'maple', light: 'dusk', odds: [1, 0.35] }, { region: 'village', light: 'dusk', odds: [1, 0.7] }, { region: 'festival', light: 'festival', odds: [0, 1.5], from: 5000 }],
  [{ region: 'maple', light: 'night', odds: [1, 0.35] }, { region: 'ice', light: 'ice', odds: [0.5, 1.4], from: 8000 }, { region: 'neon', light: 'neon', odds: [0, 1.4], from: 7000 }, { region: 'star', light: 'star', odds: [0, 1.4], from: 11000 }],
  [{ region: 'clouds', light: 'clouds', odds: [1, 0.8] }, { region: 'maple', light: 'dawn', odds: [0.8, 0.3] }, { region: 'islands', light: 'islands', odds: [0, 1.7], from: 14000 }],
];
const EASE = 7000;
/** The halls, from where on, and how many stretches long. */
const INDOORS: Record<Hall, { from: number; long: number[] }> = { temple: { from: 3600, long: [7, 6] }, reef: { from: 7000, long: [14, 12] }, lava: { from: 10500, long: [14, 12] } };
/** Metres from one of those to the next. */
const APART = 2600;
const [NOON, NIGHT] = [0, 3];
/** Metres over which the land changes, and the light. */
const [LAND, AIR] = [260, 420];
const SEA = new Set<Region>(['cherry', 'bigsur', 'clouds', 'palm', 'star', 'islands', 'ice']);
/** Where there's a sea of cloud below. */
export const ALOFT = ['clouds', 'star', 'islands'] as const;
/** Where there's no wall by the road, nor a hill over it. */
export const BARE = ['village', 'festival', 'torii', 'flowers', 'palm', 'desert', 'star', 'neon', 'islands', 'ice', 'jungle'] as const;
/** Down to the beach, or up among the stars: how far, and how much of the usual ups and downs is left. */
const LIFT: Partial<Record<Region, readonly [up: number, rolls: number]>> = { palm: [-15.2, 0.3], star: [17, 0.7], islands: [9, 0.9], neon: [3, 0.6], desert: [0, 0.7], ice: [-14.2, 0.25], jungle: [0, 0.7] };
const CLIMB = 560;
const WHERE: Record<Kind, Region[]> = {
  tunnel: ['maple', 'bamboo', 'snow', 'desert', 'flowers'], bridge: ['maple', 'bamboo', 'snow', 'cherry', 'bigsur'], gallery: ['maple', 'snow', 'cherry', 'bigsur', 'clouds'],
  fall: ['maple', 'snow', 'cherry'], train: ['maple', 'snow'],
  temple: ['maple', 'bamboo', 'cherry', 'snow', 'torii'], reef: ['cherry', 'bigsur', 'palm', 'maple'], lava: ['maple', 'bamboo', 'snow', 'desert', 'bigsur'],
};
const smooth = (t: number) => ((t = Math.min(Math.max(t, 0), 1)), t * t * (3 - 2 * t));

export class Journey {
  marks: Mark[] = [];
  private legs: Leg[] = [];
  private ends = -600; // the last leg's
  private hour: number;
  private second = false; // two places are passed in the middle of the day, and later at night
  private past: Place[] = [];
  private home: boolean;
  private random: () => number;
  /** Of its own, since how far ahead the legs are asked for isn't always the same. */
  private luck: () => number;
  private indoors = 0; // where the last hall ended
  private seen = 0; // corners up to here have been looked at
  private free = 380; // nothing's built before here
  private used: Kind[] = [];
  private ids = 0;
  private road: Road;
  private lines = new Map<number, Line>();

  constructor(road: Road, seed: number) {
    this.road = road;
    this.random = seeded(seed ^ 0x5bd1e995);
    // Some seeds start at home: autumn, in the middle of a clear day.
    this.home = seed % 8 === 0;
    this.luck = seeded(seed ^ 0x2f6e2b1);
    this.hour = this.home ? NOON : Math.floor(this.luck() * HOURS.length);
    road.lie = (s, y) => this.lift(s, y);
    // From where a boulder breaks loose to where it's met
    road.flat = (s) => [s - 100, s - 50, s].some((at) => this.much(at, ...BARE) > 0.2);
    road.settle(0);
  }

  /** How high the road is, given how high it would be. */
  private lift(s: number, y: number) {
    const { a, b, t } = this.blend(s, 'region', CLIMB);
    const [p, q] = [LIFT[a] ?? [0, 1], LIFT[b] ?? [0, 1]];
    return p[0] + (q[0] - p[0]) * t + y * (p[1] + (q[1] - p[1]) * t) - this.dip(s);
  }
  /** How far the road's below the land, on its way down to somewhere. */
  dip(s: number) {
    for (const m of this.marks) if (deep(m.kind) && s > m.from && s < m.to) return DOWN.deep * smooth(Math.min(s - m.from, m.to - s) / DOWN.way);
    return 0;
  }
  /** Whether it's under a roof in one of the halls, 0 to 1. */
  roofed(s: number) {
    const m = this.within(s, ...HALLS);
    return m && deep(m.kind) ? smooth((Math.min(s - m.from, m.to - s) - DOWN.shut + 30) / 34) : this.span('temple', s, 14);
  }

  private leg() {
    const { hour, past, ends, luck } = this;
    const first = !this.legs.length && this.home;
    // Likelier the longer it is since it was last met
    const odds = HOURS[hour]!.map((p) => {
      const since = past.lastIndexOf(p) < 0 ? 9 : past.slice(past.lastIndexOf(p) + 1).filter((o) => HOURS[hour]!.includes(o)).length;
      const [a, b] = p.odds, late = smooth((ends - (p.from ?? 1500)) / EASE);
      return ends < (p.from ?? -Infinity) ? 0 : (a + (b - a) * late || 0.05) * [0, 0.45, 1][Math.min(since, 2)]!;
    });
    let at = luck() * odds.reduce((sum, o) => sum + o, 0);
    let i = odds.findIndex((o) => o > 0 && (at -= o) <= 0);
    // The only one there is
    if (i < 0 || first) i = 0;
    const { region, light } = HOURS[hour]![i]!;
    past.push(HOURS[hour]![i]!);
    this.legs.push({ from: ends, region, light });
    this.ends += (past.length === 1 ? 1500 : 1250) + luck() * 450;
    if ((hour === NOON || (hour === NIGHT && ends > 9000)) && !this.second) this.second = true;
    else [this.hour, this.second] = [(hour + 1) % HOURS.length, false];
  }

  private blend<K extends 'region' | 'light'>(s: number, key: K, over: number): Blend<Leg[K]> {
    while (this.ends < s + over) this.leg();
    let i = this.legs.length - 1;
    while (i > 0 && this.legs[i]!.from > s) i--;
    const [leg, next] = [this.legs[i]!, this.legs[i + 1]];
    if (next && s > next.from - over / 2) return { a: leg[key], b: next[key], t: smooth((s - next.from + over / 2) / over) };
    if (i && s < leg.from + over / 2) return { a: this.legs[i - 1]![key], b: leg[key], t: smooth((s - leg.from + over / 2) / over) };
    return { a: leg[key], b: leg[key], t: 0 };
  }
  region(s: number) {
    return this.blend(s, 'region', LAND);
  }
  light(s: number): Blend<Light> {
    const hall = this.within(s, ...HALLS);
    const { a, b, t } = this.blend(s, 'light', AIR);
    // It changes once the way in is all there is to see of outside, and back before the way out
    return hall ? { a, b: hall.kind as Hall, t: smooth((Math.min(s - hall.from - 4, hall.to - (hall.kind === 'lava' ? 64 : 22) - s) - (deep(hall.kind) ? DOWN.shut - 44 : 0)) / (deep(hall.kind) ? 56 : 34)) } : { a, b, t };
  }
  /** How much of a region there is at a place, 0 to 1. */
  much(s: number, ...of: Region[]) {
    const { a, b, t } = this.region(s);
    return (of.includes(a) ? 1 - t : 0) + (of.includes(b) ? t : 0);
  }
  /** How much of the open sea, or a sea of cloud, there is in place of the river's far side. */
  sea(s: number) {
    const { a, b, t } = this.region(s);
    return (SEA.has(a) ? 1 - t : 0) + (SEA.has(b) ? t : 0);
  }

  /** 1 where there's one of these, easing to 0 over `ease` metres either side. */
  span(kind: Kind, s: number, ease: number) {
    let most = 0;
    for (const m of this.marks) if (m.kind === kind && s > m.from - ease && s < m.to + ease) most = Math.max(most, smooth(Math.min(s - m.from + ease, m.to + ease - s) / ease));
    return most;
  }
  within(s: number, ...kinds: Kind[]) {
    return this.marks.find((m) => kinds.includes(m.kind) && s >= m.from && s < m.to) ?? null;
  }

  /** Finds places for what's built, once the road past them is known, and forgets what's behind. */
  extend(from: number) {
    const { corners } = this.road;
    for (let i = 0; i + 1 < corners.length; i++) {
      const c = corners[i]!;
      if (c.end <= this.seen) continue;
      const since = this.seen;
      this.seen = c.end;
      this.site(c, since, corners[i + 1]!.start);
    }
    if (this.marks.some((m) => m.to < from - 700)) {
      for (const m of this.marks) if (m.to < from - 700) this.lines.delete(m.id);
      this.marks = this.marks.filter((m) => m.to >= from - 700);
    }
    while (this.legs.length > 2 && this.legs[2]!.from < from - 900) this.legs.shift();
  }

  private pure(from: number, to: number) {
    const [a, b] = [this.region(from), this.region(to)];
    return !a.t && !b.t && a.a === b.a ? a.a : null;
  }

  private site(c: { start: number; end: number; dir: number }, since: number, known: number) {
    const { road, random } = this;
    // What a roof or a bridge can't have in it: anything jumped, anything lying across or falling on it, or a lane gone. Traffic's welcome.
    const things = [
      ...road.ramps.map((r) => [r.s - 70, r.s + 210] as const), ...road.hauls.map((h) => [h.s - 70, h.s + 230] as const), ...road.blocks.map((b) => [b.s - 40, b.s + 40] as const),
      ...road.narrows.map((n) => [n.start - 30, n.end + 90] as const), ...road.rocks.map((r) => [r.s - 170, r.s + 45] as const),
    ].sort((a, b) => a[0] - b[0]);
    const clear: [number, number][] = [];
    // Only from the corner before: anything earlier may have been forgotten already.
    let at = Math.max(this.free, since);
    for (const [a, b] of [...things, [known, known] as const]) {
      if (a - at > 200 && at < c.end) clear.push([at, Math.min(a, known)]);
      at = Math.max(at, b);
    }
    const could: Mark[] = [];
    this.hall(c, since, known, could);
    const add = (kind: Kind, from: number, to: number, s = (from + to) / 2, around = 90) => {
      // Nor anywhere near where another road comes alongside
      if (road.meets.some((m) => from < m.to + SEEN + 70 && to > m.from - SEEN - 70)) return;
      const region = this.pure(from - around, to + around);
      if (region && WHERE[kind].includes(region)) could.push({ id: 0, kind, from, to, s });
    };
    for (const [a, b] of clear) {
      const [first, last] = [Math.ceil(a / CHUNK), Math.floor(b / CHUNK)];
      for (const [kind, long] of [['tunnel', 5], ['bridge', 5], ['gallery', 4], ['tunnel', 4], ['bridge', 4]] as const) {
        if (last - first < long || could.some((m) => m.kind === kind && m.from > a)) continue;
        // A bridge is best straight, and a gallery round a bend
        let best = first, least = Infinity;
        for (let k = first; k + long <= last; k++) {
          const lap = Math.max(Math.min((k + long) * CHUNK, c.end) - Math.max(k * CHUNK, c.start), 0) * (kind === 'gallery' ? -1 : 1);
          if (lap < least) [best, least] = [k, lap];
        }
        if (kind === 'bridge' && least > 90) continue;
        add(kind, best * CHUNK, (best + long) * CHUNK);
      }
    }
    const middle = c.start + (c.end - c.start) * 0.55;
    if (c.dir > 0 && middle - 40 > this.free) add('fall', middle - 26, middle + 26, middle);
    if (c.dir < 0 && c.start - 420 > this.free - 150) add('train', c.start - 420, c.start + 430, c.start, 0);
    if (!could.length) return;
    // Whatever hasn't been seen for longest
    const age = (m: Mark) => (this.used.lastIndexOf(m.kind) < 0 ? 99 : this.used.length - this.used.lastIndexOf(m.kind)) + random() * 1.5;
    const pick = could.find((m) => (HALLS as readonly Kind[]).includes(m.kind)) ?? could.map((m) => [age(m), m] as const).sort((a, b) => b[0] - a[0])[0]![1];
    if ((HALLS as readonly Kind[]).includes(pick.kind)) this.indoors = pick.to;
    this.used.push(pick.kind);
    this.marks.push({ ...pick, id: ++this.ids });
    this.free = pick.to + 180;
  }

  /** Room for one of the great indoor places. They're high enough to be jumped in, so only what falls off a hill, or a
   * road that widens or narrows, is in the way. */
  private hall(c: { end: number }, since: number, known: number, could: Mark[]) {
    const { road } = this;
    const start = Math.max(this.free, since, this.indoors + APART);
    const kinds = HALLS.filter((k) => start > INDOORS[k].from).map((k) => [this.used.lastIndexOf(k), k] as const).sort((a, b) => a[0] - b[0]).map(([, k]) => k);
    const shut = [
      ...road.narrows.map((n) => [n.start - 60, n.end + 110] as const), ...road.rocks.map((r) => [r.s - 200, r.s + 60] as const), ...road.meets.map((m) => [m.from - SEEN - 90, m.to + SEEN + 90] as const),
      // Nor a jump right at either end, where it's lowest
      ...road.blocks.filter((b) => b.kind === 'fallen' || b.kind === 'rocks').map((b) => [b.s - 40, b.s + 40] as const),
    ].sort((a, b) => a[0] - b[0]);
    for (const kind of kinds) for (const long of INDOORS[kind].long) {
      let at = start;
      for (const [a, b] of [...shut, [known, known] as const]) {
        const [first, last] = [Math.ceil(at / CHUNK), Math.floor(Math.min(a, known) / CHUNK)];
        for (let k = first; k + long <= last && k * CHUNK < c.end; k++) {
          const [from, to] = [k * CHUNK, (k + long) * CHUNK];
          const region = this.pure(from - 90, to + 90);
          if (!region || !WHERE[kind].includes(region) || this.blend(from - 20, 'light', AIR).t || this.blend(to + 20, 'light', AIR).t) continue;
          return void could.push({ id: 0, kind, from, to, s: (from + to) / 2 });
        }
        at = Math.max(at, b);
      }
    }
  }

  /** The line of a railway: alongside the road, then straight on where it bends away. Every 6 m or so. */
  line(m: Mark) {
    let line = this.lines.get(m.id);
    if (!line) this.lines.set(m.id, (line = new Line(this.road, m)));
    return line;
  }
}

export class Line {
  points: { x: number; z: number; u: number }[] = [];
  /** How high the rails are, and how far along the line it leaves the road. */
  readonly y: number;
  readonly leaves: number;

  constructor(road: Road, m: Mark) {
    this.y = road.y(m.s) - 0.6;
    let raw: [number, number][] = [];
    for (let s = m.from; s < m.s; s += 6) {
      const p = road.at(s);
      // Out of the far hillside, over the river and up beside the road
      const d = ROAD_HALF + 23 + 92 * (1 - smooth((s - m.from) / 300));
      raw.push([p.x + Math.cos(p.h) * d, p.z - Math.sin(p.h) * d]);
    }
    const away = raw.length;
    const p = road.at(m.s), h = p.h + 0.12;
    const [x, z] = [p.x + Math.cos(p.h) * (ROAD_HALF + 23), p.z - Math.sin(p.h) * (ROAD_HALF + 23)];
    for (let u = 0; u < 430; u += 6) raw.push([x + Math.sin(h) * u, z + Math.cos(h) * u]);
    for (let n = 0; n < 12; n++) raw = raw.map((q, i) => (i && i < raw.length - 1 ? [(raw[i - 1]![0] + q[0] * 2 + raw[i + 1]![0]) / 4, (raw[i - 1]![1] + q[1] * 2 + raw[i + 1]![1]) / 4] : q));
    let u = 0;
    raw.forEach(([x, z], i) => {
      if (i) u += Math.hypot(x - raw[i - 1]![0], z - raw[i - 1]![1]);
      this.points.push({ x, z, u });
    });
    this.leaves = this.points[Math.min(away, this.points.length - 1)]!.u;
  }
  get long() {
    return this.points.at(-1)!.u;
  }
  at(u: number) {
    const { points } = this;
    let i = 1;
    while (i < points.length - 1 && points[i]!.u < u) i++;
    const [a, b] = [points[i - 1]!, points[i]!];
    const f = (u - a.u) / (b.u - a.u);
    return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, h: Math.atan2(b.x - a.x, b.z - a.z) };
  }
  /** How far a point is from the line. */
  away(x: number, z: number) {
    let least = Infinity;
    for (const p of this.points) least = Math.min(least, (p.x - x) ** 2 + (p.z - z) ** 2);
    return Math.sqrt(least);
  }
}
