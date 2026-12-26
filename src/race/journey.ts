import { ROAD_HALF, SEEN, seeded, type Road } from './game';

/** Where a run goes: which country it passes through, in what light, and what stands along the way. It all follows
 * from the road and its number, so the thread that draws and the one that lays the land agree. It changes nothing
 * about how the road drives: whatever is built goes where the road is clear anyway. */
export type Region = 'maple' | 'bamboo' | 'village' | 'snow' | 'cherry' | 'bigsur' | 'clouds';
export type Light = 'day' | 'golden' | 'dusk' | 'night' | 'dawn' | 'bamboo' | 'snow' | 'cherry' | 'bigsur' | 'clouds';
type Leg = { from: number; region: Region; light: Light };
export type Kind = 'tunnel' | 'bridge' | 'gallery' | 'fall' | 'train';
/** `from` and `to` are whole stretches for what's driven through. `s` is the middle of a waterfall, or where a railway leaves the road. */
export type Mark = { id: number; kind: Kind; from: number; to: number; s: number };
/** One region giving way to the next: `t` is how far, 0 to 1. */
export type Blend<T> = { a: T; b: T; t: number };

export const CHUNK = 48;
/** The time of day goes round, with a choice of places for each. */
const HOURS: [Region, Light][][] = [
  [['maple', 'day'], ['bamboo', 'bamboo'], ['cherry', 'cherry'], ['snow', 'snow']],
  [['maple', 'golden'], ['bigsur', 'bigsur']],
  [['maple', 'dusk'], ['village', 'dusk']],
  [['maple', 'night']],
  [['clouds', 'clouds'], ['maple', 'dawn']],
];
const NOON = 0;
/** Metres over which the land changes, and the light. */
const [LAND, AIR] = [260, 420];
const SEA = new Set<Region>(['cherry', 'bigsur', 'clouds']);
const WHERE: Record<Kind, Region[]> = {
  tunnel: ['maple', 'bamboo', 'snow'], bridge: ['maple', 'bamboo', 'snow', 'cherry', 'bigsur'], gallery: ['maple', 'snow', 'cherry', 'bigsur', 'clouds'],
  fall: ['maple', 'snow', 'cherry'], train: ['maple', 'snow'],
};
const smooth = (t: number) => ((t = Math.min(Math.max(t, 0), 1)), t * t * (3 - 2 * t));

export class Journey {
  marks: Mark[] = [];
  private legs: Leg[] = [];
  private ends = -600; // the last leg's
  private hour: number;
  private second = false; // two places are passed in the middle of the day
  private bags: [Region, Light][][] = HOURS.map(() => []);
  private random: () => number;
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
    const home = seed % 8 === 0;
    this.hour = home ? NOON : Math.floor(this.random() * HOURS.length);
    if (home) this.bags[NOON] = [HOURS[NOON]![0]!, ...this.shuffled(HOURS[NOON]!.slice(1))];
  }

  private shuffled<T>(list: T[]) {
    const left = [...list];
    return Array.from({ length: left.length }, () => left.splice(Math.floor(this.random() * left.length), 1)[0]!);
  }

  private leg() {
    const { hour } = this;
    if (!this.bags[hour]!.length) this.bags[hour] = this.shuffled(HOURS[hour]!);
    const [region, light] = this.bags[hour]!.shift()!;
    this.legs.push({ from: this.ends, region, light });
    this.ends += (this.legs.length === 1 ? 1500 : 1250) + this.random() * 450;
    if (hour === NOON && !this.second) this.second = true;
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
  light(s: number) {
    return this.blend(s, 'light', AIR);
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
      ...road.ramps.map((r) => [r.s - 70, r.s + 210] as const), ...road.blocks.map((b) => [b.s - 40, b.s + 40] as const),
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
    const pick = could.map((m) => [age(m), m] as const).sort((a, b) => b[0] - a[0])[0]![1];
    this.used.push(pick.kind);
    this.marks.push({ ...pick, id: ++this.ids });
    this.free = pick.to + 180;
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
