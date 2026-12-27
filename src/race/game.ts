/** The rules of the road: what's on it, and how the car moves along it. Draws nothing and
 * reads no input or clock, so it can be played by a bot. Distances in metres, times in
 * seconds, `s` is distance along the middle of the road and `x` is across it, right positive. */

/** Add one whenever it gets harder or easier, or coins are worth more or less: best scores are kept for each, so
 * everyone starts afresh. */
export const DIFFICULTY = 7;

/** Everything worth adjusting by feel. */
export const TUNING = {
  speed: { start: 52.5, top: 92.5, /** metres to cover most of the difference */ ramp: 4000 },
  steer: {
    /** Fastest the car follows a thumb, and how eagerly. */
    thumb: 22, follow: 13,
    /** Fastest across with a key held. A press jumps to a share of it at once, more if it's a flick back the
     * other way, then swells to the rest; letting go glides to a stop. Seconds for each. */
    key: 16.5, snap: 0.6, flick: 0.9, swell: 0.13, glide: 0.085,
    /** How quickly a thumb is answered. */
    grip: 80,
  },
  drift: {
    /** Seconds held for each boost: the longer, the bigger. */
    tiers: [0.8, 1.8, 3],
    /** Held past the last, each second adds this much to the boost. */
    longer: 0.7,
    /** How far a thumb pulls in, or how long a key is held, to break into one. */
    pull: 0.9, hold: 0.1,
    /** Pushed out this fast if not drifting. */
    push: 7,
    /** In a drift the car roughly follows the curve by itself. The key gains on it slowly,
     * the other key gives way, and a thumb moves it less than usual while it eases out. */
    tighten: 0.4, widen: 5, thumb: 4.5, follow: 5, gain: 0.55, ease: 0.8, /** low is heavy */ grip: 16,
    /** With the key for a corner held on the way in, or still held on the way out, the car only edges across. */
    edge: 2.5,
    /** How long past the corner it holds before letting go by itself. */
    linger: 0.5,
    /** Within this long of the end, not drifting no longer pushes the car out. */
    exit: 0.5,
  },
  /** One for each tier, then a ramp's, then a ramp's when already boosting. Coins are worth double in any of them, and triple in the last, but nothing gets out of the way. */
  boost: [{ time: 1, speed: 0.22 }, { time: 1.8, speed: 0.3 }, { time: 3, speed: 0.38 }, { time: 1.4, speed: 0.25 }, { time: 3.2, speed: 0.48 }],
  ramp: { length: 9, height: 1.7, width: 3.2, /** in the air */ time: 1.15, /** and with a flip */ flip: 1.5, gravity: 14, /** aside, off the side of one */ shove: 6 },
  /** A lorry with its bed let down behind it, to be driven up and off over its cab: how long and wide the bed is, how
   * high its top, and how long the whole of it is. Chances at first and at the hardest that a jump is one of these, and
   * of a car on one side of it, then on both. */
  haul: { length: 9.4, height: 2.3, width: 2.7, whole: 12.2, time: 1.4, flip: 1.75, chance: 0.4, beside: [0.4, 1], both: [0, 0.8] },
  /** Its speed as a share of the car's. */
  traffic: 0.35,
  /** Seconds from one pack, or block, to the next, at first and at the hardest. */
  gap: [2.2, 1.5],
  pack: {
    /** Seconds from one row to the next, and more for each lane past the first the way through moves. */
    row: [1.2, 0.62], across: 0.28,
    /** Chances, at first and at the hardest: two cars in a row, one of them about to change lanes, a truck. */
    pair: [0.15, 0.85], change: [0.05, 0.5], truck: [0.05, 0.2],
  },
  /** Seconds before it's met that a car signals, starts across, and is across. */
  change: { signal: 2.3, start: 1.35, end: 0.65 },
  /** How high the road rolls, slowly and quickly, and over how far. */
  hills: [[5, 210], [1.1, 84]],
  /** Metres to lose a lane, or get it back. */
  taper: 50,
  /** How far in the road is half as hard as it gets, more or less. */
  harder: 2200,
  /** Past here, about 80 seconds in, it goes on getting harder, most of the way over the next `over` metres:
   * faster, tighter, and with more jumps one straight after another. */
  late: {
    from: 6000, over: 12000, speed: 24, gap: 0.55, row: 0.15, across: 0.05, pair: 0.15, change: 0.35, truck: 0.15, rows: 3,
    /** How far the way through swings: less chance of stopping in the middle. */
    swing: 0.35,
    /** Chance that a jump leads to another, and seconds from one to the next, at first and at the hardest. */
    again: [0.2, 0.75], hop: [3.2, 2.65],
    /** Chance of a car in a corner, on top of the usual. */
    corner: 0.4,
  },
  /** And past here it never stops: the time between things goes on shrinking, by `most` in the end, half of that `half` metres on. */
  endless: { from: 30000, half: 60000, most: 0.25 },
  /** Boulders off the hill, from about three minutes in and more of them over the next `over` metres. One lands `land`
   * seconds before it's reached, after `fall` in the air, then bounds along its lane or across to the one on its right. */
  rocks: {
    from: 14500, over: 14000, size: [1.6, 1.95], land: 0.95, fall: 1.5, high: 19, straight: 0.35, gravity: 17,
    /** How near it stays, as a share of how far off the place it's met is. Like the traffic, or it'd be too far off to see. */
    near: 0.5,
    /** Chances, at first and at the hardest: a fall in place of a pack, a car beside one, one among the cars. Seconds from one to the next. */
    chance: [0.3, 0.45], car: [0, 0.6], among: [0, 0.4], apart: [1.55, 1.05],
    /** Seconds till the next row after one, so that no car drives through it. */
    room: 0.56,
  },
  /** A second road that comes alongside, its traffic coming the other way. Not before `first` metres, then with so many
   * sections between. This side is shut so many times, so many seconds apart, at first and at the hardest. */
  meet: {
    first: 2600, rest: [2, 4], shut: [1.3, 4], apart: [2.8, 1.75], ahead: [2.1, 1.3],
    /** Their speed as a share of the car's. */
    speed: 0.5,
    /** How far short of the paint what shuts this side stops, and how much of the car can catch it without that being the end. */
    short: 0.5, clip: 1.1,
    /** Chances, at first and at the hardest: the far lane being the clear one, a car in the clear lane before the next, two in a row. */
    far: [0, 0.45], between: [0, 0.8], pair: [0, 0.5],
  },
  /** Metres between coins, how many to a run of them, and how many are left out before the next. How near counts: across, up and along. A little more than it looks. */
  coins: {
    apart: 8, run: [5, 11], rest: [4, 10], wide: 2, high: 2.3, along: 2.6,
    /** Chance that they lead to the next way through, at first and at the hardest. Otherwise they're in any lane, and stop short. */
    shows: [0.75, 0.35],
    /** Seconds left clear before something in their lane, and after it, and more of each for every lane between them and the way through. */
    before: [0.15, 0.34], after: [0, 0.28],
  },
  /** How much of the car has to be over a hole as it gets there to go down it. */
  hole: 1.4,
  /** Seconds the outer barrier holds. */
  barrier: 0.8,
} as const;
const T = TUNING;

export const LANE = 3.7;
export const ROAD_HALF = LANE * 1.5 + 0.5;
export const CAR = { length: 4, width: 1.7 };
/** As far across as the car goes. */
export const LIMIT = ROAD_HALF - CAR.width / 2 - 0.1;

/** How wide the road coming the other way is, and the middles of its lanes: the near one, then the far one. */
export const OTHER = LANE * 2 + 0.6;
export const ONCOMING = [-(ROAD_HALF + 0.3 + LANE / 2), -(ROAD_HALF + 0.3 + LANE * 1.5)] as const;
/** How far before and after the two roads run together the other can be seen, and over how much of that there's only paint between. */
export const SEEN = 200;
export const PAINT = 40;

export type Controls = { left: boolean; right: boolean; thumb: boolean };
export type Vehicle = {
  /** Where on the road the car will draw level with it. It's placed by this, so what's met where is known in advance. */
  meet: number;
  lane: number;
  s: number; x: number; y: number;
  width: number; length: number; height: number;
  /** Which of its row: they go single file round things. */
  order: number;
  /** The lane it starts in, if it's going to change. */
  from: number | null;
  /** Which way it's signalling, if it is. */
  signal: -1 | 0 | 1;
  beside: boolean; /** already touched */ bumped: boolean;
  /** Coming the other way. */
  oncoming: boolean;
  /** Its bed's a ramp. */
  haul: boolean;
};
/** Where another road runs alongside on the left, with nothing between. After `close` the car's brought back to its own side. */
export type Meet = { from: number; to: number; close: number };
/** Across the road from `from` to `to`.  */
export type Block = { /** a landslide, where there's a hill for it: see Road.settle */ slide?: boolean; s: number; from: number; to: number; kind: 'tree' | 'hole' | 'rocks' | 'fallen'; length: number; /** the ramp over it, if it's all the way across */ ramp: Ramp | null; /** where there's a way past */ open: number; beside: boolean };
/** `s` is its foot. */
export type Ramp = { s: number; x: number };
/** A lorry that's a ramp. `s` is where the car's got to when it reaches its foot, which moves. */
export type Haul = { s: number; x: number; car: Vehicle };
/** A boulder: `x` is where it is when the car gets there, and `land` where it comes down. */
/** With no hill there for it to come off it's `flat`: nothing falls, and there's a car in its place. */
export type Rock = { s: number; x: number; land: number; size: number; beside: boolean; flat: boolean };
export type Corner = { start: number; end: number; /** 1 right, -1 left */ dir: 1 | -1; /** the hill hides what's round it */ blind: boolean };
/** A stretch without its left (-1) or right (1) lane, closing from `start` and open again a taper after `end`. */
export type Narrow = { start: number; end: number; side: -1 | 1 };
/** To be driven through. `y` is how high it hangs, over a jump. */
export type Coin = { s: number; x: number; y: number };
export type Event =
  | { type: 'drift' | 'short' | 'bump' | 'scrape' | 'ramp' | 'flip' | 'land' }
  | { type: 'tier'; tier: number }
  | { type: 'coin'; coin: Coin; worth: number }
  | { type: 'boost'; tier: number }
  | { type: 'crash'; why: string };

/** 0 for the first 80 seconds or so, then towards 1. */
export const lateness = (s: number) => 1 - Math.exp(-Math.max(s - T.late.from, 0) / T.late.over);
export const baseSpeed = (s: number) => T.speed.top - (T.speed.top - T.speed.start) * Math.exp(-Math.max(s, 0) / T.speed.ramp) + T.late.speed * lateness(s);
/** 0 to 1. */
export const hardness = (s: number) => 1 - Math.exp(-Math.max(s, 0) / T.harder);
/** What the time between things is cut to. It never settles. */
export const squeeze = (s: number) => {
  const { from, half, most } = T.endless, d = Math.max(s - from, 0);
  return 1 - (most * d) / (d + half);
};
/** 0 until there are boulders, then towards 1. */
export const rockiness = (s: number) => 1 - Math.exp(-Math.max(s - T.rocks.from, 0) / T.rocks.over);
/** Where a boulder is so many seconds before it's reached: along the road and across it, how far its foot is off the
 * ground, how far it has turned, and how long since it landed, which is less than none while it's in the air. Null before
 * it falls. */
export function tumble({ s: met, x, land }: Pick<Rock, 's' | 'x' | 'land'>, away: number) {
  const { land: at, fall, high, gravity, near } = T.rocks;
  const s = met - away * baseSpeed(met) * (1 - near);
  const since = at - away;
  if (since < -fall) return null;
  if (since < 0) {
    const f = since / fall + 1;
    const start = -ROAD_HALF - 11;
    return { s, x: start + (land - start) * f, y: high * (1 - f * f), turn: f * 7, since };
  }
  // On at a steady pace to where it's met, and a little further
  const pace = (x - land) / at;
  const on = Math.min(since, at) + 0.45 * (1 - Math.exp(-Math.max(since - at, 0) / 0.45));
  let y = 0, t = since;
  for (const hop of [0.5, 0.36, 0.26, 0.18]) {
    if (t < hop) {
      y = (gravity / 2) * t * (hop - t);
      break;
    }
    t -= hop;
  }
  return { s, x: land + pace * on, y, turn: 7 + since * 9, since };
}
const mix = ([a, b]: readonly [number, number], t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
const smooth = (t: number) => t * t * (3 - 2 * t);
const approach = (from: number, to: number, by: number) => (from < to ? Math.min(from + by, to) : Math.max(from - by, to));

type Bend = { start: number; end: number; k: number };
const STEP = 2;
/** How the first run after loading starts. If this or anything near the start changes, so must public/race/*.avif. */
const OPENING = 5;
export const TREE = 1;

/** The same numbers every time for the same seed. */
export function seeded(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Metres of road that are planned past what's laid. */
const PLANNED = 4000;

export class Road {
  blocks: Block[] = [];
  ramps: Ramp[] = [];
  hauls: Haul[] = [];
  traffic: Vehicle[] = [];
  corners: Corner[] = [];
  narrows: Narrow[] = [];
  coins: Coin[] = [];
  meets: Meet[] = [];
  rocks: Rock[] = [];
  private due = 0; // sections before the next of those
  /** Where the way through is, as it's laid. */
  private way: { s: number; x: number; /** a jump: the way up it, and the flight */ ramp?: { length: number; height: number; time: number } }[] = [];
  /** Of their own, so that they change nothing else. */
  private luck = seeded(7);
  private bends: Bend[] = [];
  private points: { x: number; z: number; h: number }[] = [];
  private first = -300; // s of points[0]
  private built = 0; // rules are laid down to here
  private sections = 0;
  private heading = 0; // once every bend so far is done
  private hills: number;
  private random: () => number;

  private rest: (() => number) | null = null;

  /** With `known`, the first section is always the same, and only what comes after is new. */
  constructor(random: () => number, known = false) {
    this.random = known ? seeded(OPENING) : random;
    if (known) this.rest = random;
    this.hills = this.random() * 1000;
    this.points.push({ x: 0, z: this.first, h: 0 });
  }

  /** Where the middle of the road is, and which way it faces. */
  at(s: number) {
    const i = clamp((s - this.first) / STEP, 0, this.points.length - 1.001);
    const a = this.points[Math.floor(i)]!;
    const b = this.points[Math.floor(i) + 1] ?? a;
    const f = i % 1;
    return { x: a.x + (b.x - a.x) * f, z: a.z + (b.z - a.z) * f, h: a.h + (b.h - a.h) * f };
  }

  /** What the country it's in makes of its ups and downs, once that's known: see Journey. */
  lie: ((s: number, y: number) => number) | null = null;

  /** Whether there's no hill by the road, once that's known: see Journey. */
  flat: ((s: number) => boolean) | null = null;

  /** Goes over what comes down hills from `from` on, so that it's only where there are any. The rest of the road is as it
   * was, since the thread that lays the land has to agree on it. */
  settle(from: number) {
    const { flat } = this;
    if (!flat) return;
    for (const r of this.rocks) if (r.s > from && !r.flat && flat(r.s)) {
      r.flat = true;
      this.car(r.s, r.x / LANE, { order: 1, from: r.land === r.x ? null : r.land / LANE });
    }
    for (const b of this.blocks) if (b.slide && b.s > from) [b.kind, b.length] = flat(b.s) ? ['fallen', 5] : ['rocks', 8];
  }

  /** How high the road is. */
  y(s: number) {
    const roll = (at: number) => {
      const i = Math.floor(at);
      const [a, b] = [i, i + 1].map((k) => Math.abs(Math.sin(k * 127.1 + this.hills) * 43758.5453) % 1) as [number, number];
      return a + (b - a) * smooth(at - i) - 0.5;
    };
    const y = T.hills.reduce((sum, [high, long]) => sum + 2 * high * roll(s / long), 0);
    return this.lie ? this.lie(s, y) : y;
  }

  /** The edges of the road, left and right. */
  edges(s: number): [number, number] {
    let [lo, hi] = [-ROAD_HALF, ROAD_HALF];
    for (const n of this.narrows) {
      const f = LANE * smooth(clamp(Math.min(s - n.start, n.end + T.taper - s) / T.taper, 0, 1));
      if (n.side < 0) lo += f;
      else hi -= f;
    }
    const m = this.meet(s);
    if (m && s > m.from - PAINT && s < m.to + PAINT) lo = this.other(m, s) - OTHER;
    return [lo, hi];
  }

  /** The road alongside, if it can be seen from here. */
  meet(s: number) {
    return this.meets.find((m) => s > m.from - SEEN && s < m.to + SEEN) ?? null;
  }
  /** Metres between the two roads. */
  gap(m: Meet, s: number) {
    return (Math.max(m.from - s, s - m.to, 0) / 21) ** 2;
  }
  /** Its near edge. */
  other(m: Meet, s: number) {
    return -ROAD_HALF - this.gap(m, s);
  }
  /** How far it is above this one: it comes down out of the hills. */
  rise(m: Meet, s: number) {
    return Math.max(this.gap(m, s) - 4, 0) * 0.07;
  }
  /** On that road, or within so much of it, where it's a road of its own. */
  apart(s: number, d: number, by = 0) {
    const m = d < 0 && this.meet(s);
    if (!m || (s > m.from - PAINT && s < m.to + PAINT)) return false;
    return Math.abs(d - this.other(m, s) + OTHER / 2) < OTHER / 2 + by;
  }

  /** The edges of where the car can go. They never jump. */
  bounds(s: number): [number, number] {
    const [lo, hi] = this.edges(s);
    const m = this.meet(s);
    if (!m) return [lo, hi];
    const open = smooth(clamp((s - m.from + 30) / 36, 0, 1)) * (1 - smooth(clamp((s - m.close) / (m.to - m.close), 0, 1)));
    return [-ROAD_HALF - OTHER * open, hi];
  }

  /** The nearest place on the road to a point, and how far to its side. It never doubles back, so there's only one worth finding. */
  near(x: number, z: number) {
    const { points } = this;
    let [a, b] = [0, points.length - 1];
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (points[m]!.z < z) a = m;
      else b = m;
    }
    const away = (i: number) => (points[i]!.x - x) ** 2 + (points[i]!.z - z) ** 2;
    let best = a;
    for (const step of [16, 4, 1]) {
      const from = best;
      const reach = step === 16 ? 8 : 4;
      for (let k = -reach; k <= reach; k++) {
        const i = clamp(from + k * step, 0, points.length - 1);
        if (away(i) < away(best)) best = i;
      }
    }
    const p = points[best]!;
    const [dx, dz] = [x - p.x, z - p.z];
    return { s: this.first + best * STEP + dx * Math.sin(p.h) + dz * Math.cos(p.h), d: dx * Math.cos(p.h) - dz * Math.sin(p.h) };
  }

  /** Makes sure there's road from `from` to `to`, and forgets what's behind. */
  extend(from: number, to: number) {
    // Traffic is seen well before the place it's met. What the road goes through has to be settled before any of it's
    // laid, and that takes knowing the corner after next, which late in a run is a long way on. See Journey.site.
    while (this.built < to + PLANNED) this.section();
    while (this.first + (this.points.length - 1) * STEP < to) {
      const s = this.first + (this.points.length - 0.5) * STEP;
      const { x, z, h } = this.points.at(-1)!;
      const turn = this.curve(s) * STEP;
      this.points.push({ x: x + Math.sin(h + turn / 2) * STEP, z: z + Math.cos(h + turn / 2) * STEP, h: h + turn });
    }
    // The land off to the side still goes by where the road was.
    const gone = Math.floor((from - 300 - this.first) / STEP);
    if (gone > 50) {
      this.points.splice(0, gone);
      this.first += gone * STEP;
      this.narrows = this.narrows.filter((n) => n.end + T.taper > from);
      this.blocks = this.blocks.filter((o) => o.s + o.length > from);
      this.ramps = this.ramps.filter((o) => o.s > from - 20);
      this.hauls = this.hauls.filter((o) => o.s > from - 20);
      this.corners = this.corners.filter((c) => c.end > from);
      this.bends = this.bends.filter((b) => b.end > from);
      this.meets = this.meets.filter((m) => m.to + SEEN + 60 > from);
      this.rocks = this.rocks.filter((r) => r.s > from);
    }
  }

  /** 0 to 1: how far into a bend's full curve this is. */
  static ease({ start, end }: { start: number; end: number }, s: number) {
    const t = (s - start) / (end - start);
    return smooth(clamp(Math.min(t, 1 - t) / 0.2, 0, 1));
  }

  private curve(s: number) {
    let k = 0;
    for (const b of this.bends) k += b.k * Road.ease(b, s);
    return k;
  }

  /** `angle` in radians, right positive. The eased ends take a fifth off. */
  private bend(start: number, end: number, angle: number) {
    this.bends.push({ start, end, k: angle / ((end - start) * 0.8) });
    this.heading += angle;
  }

  /** In the middle of its lane: it only leaves it to change lanes, or to get round something. See Game.move. */
  private car(meet: number, lane: number, { truck = false, order = 0, from = null as number | null } = {}) {
    const x = lane * LANE;
    this.traffic.push({ meet, lane: x, s: meet, x, y: 0, width: truck ? 2.3 : 1.75, length: truck ? 9 : 4.2, height: truck ? 3.8 : 1.4, order, from: from === null ? null : from * LANE, signal: 0, beside: false, bumped: false, oncoming: false, haul: false });
  }

  private facing(meet: number, lane: 0 | 1, hard: number) {
    this.car(meet, 0, { truck: this.random() < 0.12 + 0.16 * hard });
    Object.assign(this.traffic.at(-1)!, { lane: ONCOMING[lane], oncoming: true });
  }

  /** Another road comes alongside, its traffic coming the other way, and this side is shut now and then. Ends where the next corner can start. */
  private meeting(from: number, hard: number, late: number) {
    const { random } = this;
    const v = baseSpeed(from);
    const M = T.meet;
    const first = !this.meets.length && from < M.first * 2;
    let s = this.pack(from + v * 1.6, 2, hard, [-1, 0, 1], false);
    // The land's built in lengths of 48, and the two are joined for a whole number of them.
    const a = Math.ceil(Math.max(from + 170, s - 20) / 48) * 48 + PAINT;
    const hardest = first ? 0 : Math.min(Math.max(hard - 0.65, 0) * 1.1 + late * 0.75, 1);
    const shut = Math.floor(mix(M.shut, hardest) + random() * 0.99);
    // Some to be seen before there's any need to be among them
    for (let at = a - 130; at < a + v * 0.5; at += v * (0.7 + random() * 0.6)) this.facing(at, random() < 0.5 ? 0 : 1, hard);
    s = a + v * mix(M.ahead, hardest);
    let was = 0;
    const kinds = (['hole', 'rocks', 'fallen'] as const).map((k) => [random(), k] as const).sort((p, q) => p[0] - q[0]);
    for (let i = 0; i < shut; i++) {
      const kind = kinds[i % 3]![1];
      const length = { hole: 13, rocks: 8, fallen: 5 }[kind];
      // The near lane first: it's a long way to the far one from the other side of the road
      const clear = i && random() < mix(M.far, hardest) ? 1 : 0;
      s += length / 2;
      if (i) {
        // Someone in the way that was clear: over to the other lane, or back to this side
        const middle = s - length / 2 - v * mix(M.apart, hardest) * 0.5;
        if (random() < mix(M.between, hardest) && was === clear) {
          this.facing(middle, was as 0 | 1, hard);
          this.way.push({ s: middle, x: -LANE });
        } else if (was === clear) this.facing(middle, clear ? 0 : 1, hard);
      }
      this.blocks.push({ s, from: M.short - ROAD_HALF, to: ROAD_HALF, kind, length, ramp: null, open: ONCOMING[clear]!, beside: false, slide: kind === 'rocks' });
      this.settle(s - 1);
      this.way.push({ s: s - length / 2 - 14, x: ONCOMING[clear]! }, { s: s + length / 2 + 6, x: ONCOMING[clear]! });
      const by = s + (random() - 0.5) * (length + 8);
      this.facing(by, clear ? 0 : 1, hard);
      if (random() < mix(M.pair, hardest)) this.facing(by + 16 + random() * 8, clear ? 0 : 1, hard);
      was = clear;
      s += length / 2 + v * mix(M.apart, hardest);
    }
    const end = this.blocks.at(-1)!;
    const past = end.s + end.length / 2;
    const b = Math.ceil((past + v * 1.15 + PAINT) / 48) * 48 - PAINT;
    this.way.push({ s: past + v * 0.75, x: 0 });
    this.meets.push({ from: a, to: b, close: past + v * 0.35 });
    // More, going by on their own road
    for (let at = b + 10; at < b + 150; at += v * (0.6 + random() * 0.5)) this.facing(at, random() < 0.5 ? 0 : 1, hard);
    // Cars going this way start well past what they'd have had to go round
    s = this.pack(Math.max(b + 70, end.s + 185), 2, hard, [-1, 0, 1], false);
    return Math.max(s, b + SEEN - v * 1.5);
  }

  /** Rows of traffic with one lane through, which moves. Ends where the last row is. */
  private pack(s: number, rows: number, hard: number, lanes: number[], falling = true) {
    const { random } = this;
    const v = baseSpeed(s);
    const late = lateness(s);
    const any = (of: number[]) => of[Math.floor(random() * of.length)]!;
    const tight = squeeze(s), rocky = falling && lanes.length > 2 ? rockiness(s) : 0;
    let open = any(lanes), room = 0;
    for (let i = 0; i < rows; i++) {
      const was = open;
      if (i) {
        const others = lanes.filter((l) => l !== was);
        // From the side, the middle is likelier: the far side is a long way.
        open = was && lanes.includes(0) && random() < 0.8 - 0.3 * hard - T.late.swing * late ? 0 : any(others);
        s += v * Math.max(tight * (mix(T.pack.row, hard) - T.late.row * late + random() * 0.12) + (Math.abs(open - was) - 1) * (T.pack.across - T.late.across * late), room);
        room = 0;
      }
      // One is always where the last way through was.
      const shut = i ? was : any(lanes.filter((l) => l !== open));
      const other = -shut - open;
      this.way.push({ s, x: open * LANE });
      // It starts in what will be the way through, and leaves it.
      const change = Math.abs(shut - open) === 1 && random() < mix(T.pack.change, hard) + T.late.change * late;
      const truck = !change && random() < mix(T.pack.truck, hard) + T.late.truck * late;
      if (truck && i) s += v * 0.12;
      this.car(s, shut, { truck, from: change ? open : null });
      if (lanes.length > 2 && random() < mix(T.pack.pair, hard) + T.late.pair * late) {
        if (rocky && !truck && random() < mix(T.rocks.among, rocky)) {
          this.rock(s, other);
          room = T.rocks.room;
        } else this.car(s + (random() - 0.5) * 3, other, { order: 1 });
      }
      if (truck) s += v * 0.1;
    }
    return s;
  }

  /** A boulder that's in a lane when it's reached. */
  private rock(s: number, lane: number) {
    const { random } = this;
    const straight = lane < 0 || random() < T.rocks.straight;
    this.rocks.push({ s, x: lane * LANE, land: (straight ? lane : lane - 1) * LANE, size: mix(T.rocks.size, random()), beside: false, flat: false });
    this.settle(s - 1);
    return straight;
  }

  /** Boulders, one after another. The way past one that's crossing is behind it. Ends where the last is. */
  private rockfall(s: number, rocky: number) {
    const { random } = this;
    const v = baseSpeed(s);
    const count = 1 + Math.floor(rocky * 2.2 + random() * 0.8);
    let open = Math.floor(random() * 3) - 1;
    for (let i = 0; i < count; i++) {
      if (i) s += v * squeeze(s) * (mix(T.rocks.apart, rocky) + random() * 0.2);
      // Mostly where the last way past was
      const lane = random() < 0.7 ? open : Math.floor(random() * 3) - 1;
      const straight = this.rock(s, lane);
      open = lane ? 0 : straight && random() < 0.5 ? 1 : -1;
      this.way.push({ s, x: open * LANE });
      if (random() < mix(T.rocks.car, rocky)) this.car(s, -lane - open);
    }
    return s;
  }

  /** From one edge across one or two lanes, or with a ramp before it, across the whole road. `narrow` is the side of a lane that's gone. */
  private block(s: number, lanes: 1 | 2 | 3, narrow: Narrow['side'] | 0) {
    const { random } = this;
    const side = random() < 0.5 ? -1 : 1;
    // With two lanes, only one is ever shut: the outer, or the middle along with the one that's gone.
    if (narrow && lanes < 3) lanes = side === narrow ? 2 : 1;
    const kind = random() < 0.5 ? 'tree' : 'hole';
    const length = kind === 'tree' ? 1.2 : lanes === 3 ? 14 : 9;
    const far = lanes === 3 ? -side * ROAD_HALF : side * (lanes === 1 ? LANE / 2 : -LANE / 2);
    let ramp: Ramp | null = null;
    if (lanes === 3) {
      ramp = this.leap(s, narrow);
      s += T.ramp.length + 16;
    }
    const open = ramp ? ramp.x : lanes === 1 ? 0 : -side * LANE;
    if (!ramp) this.way.push({ s: s - 6, x: open }, { s: s + length + 6, x: open });
    this.blocks.push({ s: s + length / 2, from: Math.min(side * ROAD_HALF, far), to: Math.max(side * ROAD_HALF, far), kind, length, ramp, open, beside: false });
  }

  private leap(s: number, narrow: Narrow['side'] | 0) {
    // Never the same lane as one it's just come off
    const last = this.ramps.at(-1);
    const lanes = [-1, 0, 1].filter((l) => (!narrow || l !== narrow) && !(last && s - last.s < 4 * baseSpeed(s) && last.x === l * LANE));
    const ramp = { s, x: lanes[Math.floor(this.random() * lanes.length)]! * LANE };
    this.ramps.push(ramp);
    this.way.push({ s, x: ramp.x, ramp: T.ramp });
    return ramp;
  }

  /** A lorry to drive up and over, with others beside it: later on on both sides, so there's no other way. Ends where
   * the car leaves the top of it. */
  private haul(s: number, hard: number, narrow: Narrow['side'] | 0) {
    const { random } = this;
    const { length, height, width, whole, time, beside, both } = T.haul;
    const lanes = [-1, 0, 1].filter((l) => !narrow || l !== narrow);
    const lane = lanes[Math.floor(random() * lanes.length)]!;
    // It's caught up with, so getting to the top of it takes longer than if it stood still
    const on = 1 / (1 - T.traffic), meet = s + (whole / 2) * on;
    this.car(meet, lane);
    const car = Object.assign(this.traffic.at(-1)!, { haul: true, width: width - 0.2, length: whole, height });
    this.hauls.push({ s, x: car.x, car });
    const others = lanes.filter((l) => l !== lane).sort(() => random() - 0.5);
    others.forEach((l, i) => random() < mix(i ? both : beside, hard) && this.car(meet + (random() - 0.5) * 3, l));
    this.way.push({ s, x: car.x, ramp: { length: length * on, height, time } });
    return s + length * on;
  }

  /** A stretch with a few things on it, then a corner to drift. */
  private section() {
    const n = this.sections++;
    if (n && this.rest) [this.random, this.rest] = [this.rest, null];
    const { random } = this;
    const from = this.built;
    const v = baseSpeed(from);
    const hard = hardness(from);
    const late = lateness(from);
    const back = -Math.sign(this.heading);
    const side = () => (random() < 0.5 ? -1 : 1);
    const rocky = rockiness(from);
    const gap = () => v * squeeze(from) * (mix(T.gap, hard) - T.late.gap * late + random() * 0.4);

    let s = from + v * (n === 0 ? 3.2 : 1.6);
    if (n === 0) {
      this.car(s, 0);
      this.way.push({ s: from, x: 0 }, { s, x: this.luck() < 0.5 ? -LANE : LANE });
      s = this.pack(s + v * 1.8, 3, 0, [-1, 0, 1]);
    } else if (from > T.meet.first && --this.due < 0) {
      const [least, most] = T.meet.rest;
      this.due = least + Math.floor(random() * (most - least + 1));
      s = this.meeting(from, hard, late);
    } else {
      const count = 2 + Math.floor(random() * 0.8 + hard * 1.4);
      const narrow = n === 2 || (n > 3 && random() < 0.3) ? side() : 0;
      const lanes = [-1, 0, 1].filter((l) => !narrow || l !== narrow);
      // One jump at least. Often it's first, to be reached with the boost from the corner before.
      const jump = n === 1 ? 1 : random() < 0.5 ? 0 : Math.floor(random() * count);
      for (let i = 0; i < count; i++) {
        if (i) s += gap();
        if (i === jump || random() < 0.12 + 0.12 * hard) {
          if (n > 2 && random() < T.haul.chance) {
            s = this.haul(s, hard, narrow) + v * 2.2;
            continue;
          }
          // The first is there to try, with nothing to jump yet.
          if (n > 1 && random() < 0.85) this.block(s, 3, narrow);
          else this.leap(s, narrow);
          // Then straight off that into the next, in another lane
          if (late > 0) for (let hops = 0; hops < 3 && random() < mix(T.late.again, late) - hops * 0.2; hops++) {
            s += v * mix(T.late.hop, late);
            this.block(s, 3, narrow);
          }
          s += v * 2; // to come down
        } else if (rocky && !narrow && random() < mix(T.rocks.chance, rocky)) s = this.rockfall(s, rocky);
        else if (random() < 0.22) this.block(s, random() < 0.3 + 0.5 * hard ? 2 : 1, narrow);
        else s = this.pack(s, 3 + Math.floor(random() * 2 + hard * 2.5 + T.late.rows * late), hard, lanes);
      }
      if (narrow) this.narrows.push({ start: from + v * 0.3, end: s + 8, side: narrow });
    }
    const start = s + v * 1.5;
    // Gentle, and never so much that it could pass for a corner
    if (n > 0) this.bend(from, start, (Math.abs(this.heading) > 0.45 ? back : side()) * (0.1 + random() * 0.25));

    // Sweeping, and now and then a long one that's worth the full boost. It swings from side to side but never
    // turns back on itself, so the land has room.
    const blind = n === 2 || (n > 3 && random() < 0.35);
    const dir = (Math.abs(this.heading) > 0.2 ? -Math.sign(this.heading) : side()) as 1 | -1;
    const to = dir * (n === 0 || random() < 0.4 ? 1 + random() * 0.15 : 0.4 + random() * 0.45);
    const angle = Math.abs(to - this.heading);
    const time = Math.max(angle / (0.41 + hard * 0.05 + random() * 0.05 + (blind ? 0.04 : 0)), 2.6);
    const end = start + v * time;
    this.bend(start, end, dir * angle);
    this.corners.push({ start, end, dir, blind });
    // Corners are for drifting. Later on a few have one car in them, in plain sight, and it keeps to the outside.
    if (n > 5 && time > 3.5 && !blind && random() < 0.25 + T.late.corner * late) this.car(start + (end - start) * 0.6, -dir);
    this.scatter(from, end, v);
    this.built = end;
  }

  /** Whether anything in this lane is too near for a coin there to be worth going for: there has to be time to get back
   * to where the way through is, `lanes` off. */
  private risky(s: number, x: number, lanes: number, v: number) {
    const { before, after } = T.coins;
    const from = s - v * (after[0]! + after[1]! * lanes) - 6, to = s + v * (before[0]! + before[1]! * lanes) + 6;
    return this.traffic.some((c) => c.meet > from && c.meet < to && Math.abs(c.lane - x) < 2.4)
      || this.rocks.some((r) => !r.flat && r.s > from && r.s < to && Math.abs(r.x - x) < 2.6)
      || this.blocks.some((b) => b.s + b.length / 2 > from && b.s - b.length / 2 < to && x > b.from - 1 && x < b.to + 1);
  }

  /** Runs of coins, and over the jumps. Now and then they lead along the way through, but not so often that it's enough
   * to follow them: the rest of the time they're in some other lane, and stop in time to look for it. Round a corner
   * they keep to the middle. */
  private scatter(from: number, end: number, v: number) {
    const { luck } = this;
    const { apart, run, rest, shows } = T.coins;
    const { gravity } = T.ramp;
    const corner = this.corners.at(-1)!;
    const way = [this.way[0] ?? { s: from, x: 0 }, ...this.way.slice(1), { s: corner.start, x: 0 }, { s: end, x: 0 }];
    // Where the last left off
    this.way = [{ s: end, x: 0 }];
    const any = ([a, b]: readonly [number, number]) => a + Math.floor(luck() * (b - a + 1));
    // The lane they're in at each of those. The first section shows the way: it's how to play.
    const show = mix(shows, hardness(from));
    const line = way.map((w, k) => (this.sections === 1 || !k || w.ramp || k > way.length - 3 || luck() < show ? w.x : LANE * (Math.floor(luck() * 3) - 1)));
    let left = any(run), i = 0, missed = 0;
    for (let s = from + (this.sections === 1 ? v : 0); s < end; s += apart) {
      while (i < way.length - 2 && way[i + 1]!.s < s) i++;
      const [a, b] = [way[i]!, way[i + 1]!];
      const jump = [a, b].find((w) => w.ramp && s > w.s && s < w.s + w.ramp.length + v * w.ramp.time);
      if (!jump && left-- <= 0) {
        // Less of a rest if some have been left out already
        const wait = any(rest), less = Math.min(missed, wait);
        missed -= less;
        s += (wait - less) * apart;
        left = any(run);
        continue;
      }
      let y = 0, { x } = a;
      if (jump) {
        // As the car flies
        ({ x } = jump);
        const { length, height, time } = jump.ramp!;
        const t = (s - jump.s - length) / v;
        y = t < 0 ? ((s - jump.s) / length) * height : height + ((gravity * time) / 2 - height / time) * t - (gravity * t * t) / 2;
      } else {
        // Across once it's past the one, and there well before the other
        const [p, q] = [a.s + (a.ramp ? a.ramp.length + v * a.ramp.time : 4), b.s - (b.ramp ? 4 : 6)];
        const f = smooth(clamp((s - p) / Math.max(q - p, 1), 0, 1));
        const safe = x + (b.x - a.x) * f;
        x = line[i]! + (line[i + 1]! - line[i]!) * f;
        // As far as it'd be to the nearer of the two
        const lanes = Math.abs(x - (s - a.s < b.s - s ? a.x : b.x)) / LANE;
        if (Math.abs(x - safe) > 0.6 && (this.risky(s, x, lanes, v) || (b.ramp && b.s - s < v * 0.34 * lanes + 6))) {
          missed++;
          left++;
          continue;
        }
      }
      const [lo, hi] = this.bounds(s);
      this.coins.push({ s, x: clamp(x, lo + 1.3, hi - 1.3), y: Math.max(y, 0) });
    }
  }
}

export class Game {
  road: Road;
  s = 0;
  speed: number = T.speed.start;
  x = 0;
  /** Speed across the road. */
  vx = 0;
  y = 0;
  /** What the coins picked up come to. */
  coins = 0;
  time = 0;
  over = false;
  /** It ended down a hole. */
  fell = false;
  /** How it ended, and what it hit if that was another car. */
  why = '';
  struck: Vehicle | null = null;
  events: Event[] = [];
  /** The corner being drifted round. */
  drifting: Corner | null = null;
  charge = 0;
  /** Turning over in the air, and how far through the jump it is, 0 to 1. */
  flip = false;
  flight = 0;
  /** Which way it's turning over, if something decided that: 1 right, -1 left. */
  roll: -1 | 0 | 1 = 0;
  /** On the way up a ramp. */
  ramp: Ramp | Haul | null = null;
  private hang = 1; // seconds this jump lasts
  /** Seconds of it left, how long it was, and how strongly it's felt. */
  boost = 0;
  boostTier = 0;
  boostLevel = 0;
  scraping = 0;

  private controls: Controls;
  private aim = 0; // where the thumb wants the car
  private pull = 0; // how far the thumb has gone into the corner
  private held = 0; // how long the key into the corner has been down
  private keys = 0; // which way they were going
  private eased = false; // the key held is for the corner, not for steering
  private slow = 0; // 0 to 1, after a knock
  private vy = 0;
  private airborne = false;

  /** Which road it is: the same number lays the same one. Below zero they all start alike. */
  readonly seed: number;

  constructor(controls: Controls, random: (() => number) | null = null, seed = Math.floor(Math.random() * 1e9)) {
    this.seed = seed;
    this.controls = controls;
    this.road = new Road(random ?? seeded(seed), !random && seed < 0);
    this.road.extend(-40, 1100);
    this.move();
  }

  /** How many boosts' worth is charged, 0 to 3. */
  get tier() {
    return T.drift.tiers.filter((t) => this.charge >= t).length;
  }

  /** As far left and right as the car can go. */
  private get limits() {
    const [lo, hi] = this.road.bounds(this.s);
    const half = CAR.width / 2 + 0.1;
    return [lo + half, hi - half] as const;
  }

  /** The thumb has moved this far across, in metres of road. */
  drag(by: number) {
    if (this.drifting) by *= T.drift.gain;
    this.aim = clamp(this.aim + by, ...this.limits);
    const c = this.corner(0.8);
    this.pull = c ? Math.max(this.pull + by * c.dir, 0) : 0;
  }

  /** The thumb has just gone down. */
  touch() {
    this.aim = this.x;
    this.pull = 0;
  }

  /** The corner being gone round, or reached within `early` seconds. */
  private corner(early = 0) {
    return this.road.corners.find((c) => this.s > c.start - early * this.speed && this.s < c.end) ?? null;
  }

  step(dt: number) {
    if (this.over) return;
    this.time += dt;
    this.boost = Math.max(this.boost - dt, 0);
    this.slow = Math.max(this.slow - dt * 0.9, 0);
    this.boostLevel = approach(this.boostLevel, this.boost > 0 ? 1 : 0, dt * (this.boost > 0 ? 7 : 2.2));
    this.speed = baseSpeed(this.s) * (1 + T.boost[this.boostTier]!.speed * this.boostLevel) * (1 - 0.35 * this.slow);
    this.s += this.speed * dt;
    this.road.extend(this.s - 40, this.s + 1100);
    this.move();

    this.air(dt);
    this.drift(dt);
    this.steer(dt);
    this.collect();
    this.collide();
  }

  /** What a coin's worth just now: going faster has to pay. */
  get worth() {
    return this.boost <= 0 ? 1 : this.boostTier === 4 ? 3 : 2;
  }

  private collect() {
    const { wide, high, along } = T.coins;
    this.road.coins = this.road.coins.filter((c) => {
      if (c.s < this.s - 12) return false;
      if (Math.abs(c.s - this.s) > along || Math.abs(c.x - this.x) > wide || Math.abs(c.y - this.y) > high) return true;
      this.coins += this.worth;
      this.events.push({ type: 'coin', coin: c, worth: this.worth });
      return false;
    });
  }

  /** Where a ramp's foot is just now. */
  private foot(r: Ramp | Haul) {
    return 'car' in r ? r.car.s - r.car.length / 2 : r.s;
  }
  /** How steep what it's on the way up is. */
  get climb() {
    if (!this.ramp) return 0;
    const { length, height } = 'car' in this.ramp ? T.haul : T.ramp;
    return Math.atan(height / length);
  }

  /** Traffic keeps a share of the car's own speed, so it's always met where it was meant to be. */
  private move() {
    for (const v of this.road.traffic) {
      // Too far off to be anywhere yet
      if (v.meet > this.s + 2400) continue;
      if (v.oncoming) {
        v.s = v.meet + (v.meet - this.s) * T.meet.speed;
        const m = this.road.meet(v.s);
        v.x = v.lane - (m ? this.road.gap(m, v.s) : 0);
        v.y = m ? this.road.rise(m, v.s) : 0;
        continue;
      }
      const away = (v.meet - this.s) / baseSpeed(v.meet);
      v.s = v.meet - (v.meet - this.s) * T.traffic;
      v.x = v.lane;
      v.signal = 0;
      if (v.from !== null) {
        const { signal, start, end } = T.change;
        v.x = v.from + (v.lane - v.from) * smooth(clamp((start - away) / (start - end), 0, 1));
        if (away < signal && away > end) v.signal = v.lane > v.from ? 1 : -1;
      }
      v.y = 0;
      // It gives up a lane that's gone, the second of a row dropping back to make room.
      for (const n of this.road.narrows) {
        const near = smooth(clamp(Math.min(v.s - n.start + 50, n.end + T.taper + 40 - v.s) / 50, 0, 1));
        v.s -= v.order * 7 * near;
        if (v.lane * n.side > 1) v.x -= v.x * near;
      }
      // On the way there it goes round things, or over the ramp.
      for (const b of this.road.blocks) {
        const away = b.s - v.s;
        if (away > 60 || away < -40) continue;
        const near = smooth(clamp(away > 0 ? (60 - away) / 30 : (40 + away) / 30, 0, 1));
        v.s -= v.order * 7 * near;
        if (b.ramp || (v.lane > b.from - 1.3 && v.lane < b.to + 1.3)) v.x += (b.open - v.x) * near;
        if (!b.ramp) continue;
        const up = (v.s - b.ramp.s) / T.ramp.length;
        if (up > 0) v.y = up < 1 ? up * T.ramp.height : Math.max(T.ramp.height + (up - 1) * 1.575 - (up - 1) ** 2 * 0.5, 0);
      }
    }
  }

  private air(dt: number) {
    const { gravity } = T.ramp;
    if (!this.airborne && !this.ramp) {
      const touches = (o: Ramp | Haul) => {
        const { length, width } = 'car' in o ? T.haul : T.ramp;
        const on = this.s - this.foot(o);
        return on > 0 && on < length && Math.abs(this.x - o.x) < (width + CAR.width) / 2;
      };
      const near = this.road.ramps.find(touches) ?? this.road.hauls.find(touches);
      const { length, width } = near && 'car' in near ? T.haul : T.ramp;
      // Up it with the car's middle on it. Its side throws the near wheels up, and the car over, away from it.
      if (near && this.s < this.foot(near) + length * 0.5 && Math.abs(this.x - near.x) < width / 2) {
        this.ramp = near;
        this.flip = this.boost > 0;
        this.roll = 0;
      } else if (near) {
        this.roll = this.x > near.x ? 1 : -1;
        this.flip = this.airborne = true;
        this.hang = T.ramp.flip;
        this.vy = (gravity * this.hang) / 2;
        this.flight = 0;
        this.vx = this.roll * T.ramp.shove;
        this.aim = clamp(this.x + this.roll * 1.2, ...this.limits);
        this.events.push({ type: 'flip' });
      }
    }
    if (this.ramp) {
      const { length, height, time, flip } = 'car' in this.ramp ? T.haul : T.ramp;
      const on = this.s - this.foot(this.ramp);
      this.y = clamp(on / length, 0, 1) * height;
      if (on < length) return;
      this.ramp = null;
      this.airborne = true;
      this.hang = this.flip ? flip : time;
      this.vy = (gravity * this.hang) / 2 - height / this.hang;
      this.flight = 0;
      // Faster still if it was already flying
      if (this.flip) this.boost = 0;
      this.push(this.flip ? 4 : 3);
      this.events.push({ type: this.flip ? 'flip' : 'ramp' });
    }
    if (!this.airborne) return;
    this.flight = Math.min(this.flight + dt / this.hang, 1);
    this.vy -= gravity * dt;
    this.y += this.vy * dt;
    if (this.y > 0) return;
    this.y = 0;
    this.airborne = this.flip = false;
    this.events.push({ type: 'land' });
  }

  /** A small boost never cuts a big one short. */
  private push(kind: number, extra = 0) {
    const time = T.boost[kind]!.time + extra;
    if (this.boost >= time) return;
    this.boost = time;
    this.boostTier = kind;
  }

  private drift(dt: number) {
    const { thumb, left, right } = this.controls;
    const into = (c: Corner) => (c.dir > 0 ? right : left);

    if (!this.drifting) {
      const c = this.corner(0.35);
      this.held = c && into(c) ? this.held + dt : 0;
      if (!c || this.s > c.end - 0.3 * this.speed) return;
      if (this.held < T.drift.hold && !(thumb && this.pull > T.drift.pull)) return;
      this.drifting = c;
      this.charge = 0;
      // However hard the pull was, the drift starts from here.
      this.aim = this.x;
      this.events.push({ type: 'drift' });
      return;
    }

    const c = this.drifting;
    if (!this.airborne && this.s < c.end) {
      const before = this.tier;
      this.charge += dt;
      if (this.tier > before) this.events.push({ type: 'tier', tier: this.tier });
    }
    const past = (this.s - c.end) / this.speed;
    const letGo = !thumb && !into(c);
    if (!letGo && past < T.drift.linger) return;

    this.drifting = null;
    this.pull = this.held = 0;
    const { tier } = this;
    const extra = Math.max(this.charge - T.drift.tiers[2], 0) * T.drift.longer;
    this.charge = 0;
    if (!tier) {
      this.events.push({ type: 'short' });
      return;
    }
    this.push(tier - 1, extra);
    this.events.push({ type: 'boost', tier });
  }

  private steer(dt: number) {
    const { thumb, left, right } = this.controls;
    const keys = Number(right) - Number(left);
    const c = this.corner();
    let push = 0;
    let want: number;

    if (this.drifting && !thumb) {
      // The key into the corner holds the drift; the other widens it.
      const { dir } = this.drifting;
      want = dir * (left && right ? -T.drift.widen : T.drift.tighten);
    } else if (thumb) want = this.drifting
        ? clamp((this.aim - this.x) * T.drift.follow, -T.drift.thumb, T.drift.thumb)
        : clamp((this.aim - this.x) * T.steer.follow, -T.steer.thumb, T.steer.thumb);
    else want = keys * T.steer.key;

    if (this.drifting && thumb) push = -this.drifting.dir * T.drift.ease;
    // Letting go near the end is what's wanted, so there it's let off.
    else if (c && !this.drifting && !this.airborne && this.s < c.end - T.drift.exit * this.speed) push = -c.dir * T.drift.push * Road.ease(c, this.s + 0.25 * this.speed);

    if (thumb || this.drifting) this.vx = approach(this.vx, want, (this.drifting ? T.drift.grip : T.steer.grip) * (thumb ? 3 : 1) * dt);
    else {
      const { key, snap, flick, swell, glide } = T.steer;
      const near = this.corner(0.75);
      if (near && keys === near.dir && !this.airborne && this.s < near.end - T.drift.exit * this.speed) this.eased = true;
      else if (keys !== this.keys) this.eased = false;
      if (this.eased) want = keys * T.drift.edge;
      else if (keys && keys !== this.keys) {
        const jump = keys * key * (this.vx * keys < -2 ? flick : snap);
        if (jump * keys > this.vx * keys) this.vx = jump;
      }
      this.vx += (want - this.vx) * (1 - Math.exp(-dt / (keys ? swell : glide)));
    }
    if (this.drifting && !thumb) this.eased = true;
    this.keys = keys;
    const limits = this.limits;
    this.x = clamp(this.x + (this.vx + push) * dt, ...limits);
    // The thumb has to make up for the push, not have it made up for.
    this.aim = thumb ? clamp(this.aim + push * dt, ...limits) : this.x;

    if (push && !this.drifting && (push > 0 ? this.x >= limits[1] - 0.01 : this.x <= limits[0] + 0.01)) {
      if (!this.scraping) {
        this.events.push({ type: 'scrape' });
      }
      this.scraping += dt;
      this.slow = Math.min(this.slow + dt * 2.5, 0.7);
      if (this.scraping > T.barrier) this.crash('Ran wide');
    } else this.scraping = Math.max(this.scraping - dt * 2, 0);
  }

  private collide() {
    for (const v of this.road.traffic) {
      // The bed of one of these is for driving up, and past that there's only its side to touch
      if (v.haul && (this.ramp || this.airborne || this.s < v.s - v.length / 2 + T.haul.length)) {
        v.beside = true;
        continue;
      }
      const room = Math.abs(v.x - this.x) - (v.width + CAR.width) / 2;
      if (Math.abs(v.s - this.s) > (v.length + CAR.length) / 2 - 0.2 || this.y > v.y + v.height) {
        v.beside = false;
        continue;
      }
      if (room < 0 && !v.beside && room < -0.6) {
        this.struck = v;
        this.crash('Hit traffic');
        return;
      } else if (room < 0) {
        // A clipped corner or a lean into its side: shoved off, and slowed
        const away = this.x < v.x ? -1 : 1;
        this.x = clamp(v.x + away * ((v.width + CAR.width) / 2 + 0.05), ...this.limits);
        this.vx = away * 7;
        this.aim = clamp(this.x + away * 0.7, ...this.limits);
        if (!v.bumped) this.events.push({ type: 'bump' });
        v.bumped = true;
        this.slow = Math.max(this.slow, 0.5);
      }
      v.beside = true;
    }
    this.road.traffic = this.road.traffic.filter((v) => v.s > this.s - 30);

    for (const r of this.road.rocks) {
      if (r.flat) continue;
      const at = tumble(r, (r.s - this.s) / baseSpeed(r.s));
      // Not there yet, or over it, or under it
      if (!at || Math.abs(at.s - this.s) > r.size * 0.85 + CAR.length / 2 - 0.2 || this.y > at.y + r.size * 1.7 || at.y > this.y + 1.45) {
        r.beside = false;
        continue;
      }
      const wide = r.size * 0.85 + CAR.width / 2;
      const room = Math.abs(at.x - this.x) - wide;
      if (room < -0.7 && !r.beside) return this.crash('Hit rocks');
      if (room < 0) {
        // Clipped, and shoved off
        const away = this.x < at.x ? -1 : 1;
        this.x = clamp(at.x + away * (wide + 0.05), ...this.limits);
        this.vx = away * 7;
        this.aim = clamp(this.x + away * 0.7, ...this.limits);
        if (!r.beside) this.events.push({ type: 'bump' });
        this.slow = Math.max(this.slow, 0.5);
      }
      r.beside = true;
    }

    for (const o of this.road.blocks) {
      const tree = o.kind === 'tree';
      // A hole only counts once the car's middle is over it.
      const reach = o.length / 2 + (o.kind === 'hole' ? 0 : CAR.length / 2 - 0.2);
      if (Math.abs(o.s - this.s) > reach || this.y > (tree ? 0.8 : o.kind === 'hole' ? 0.1 : 9)) {
        o.beside = false;
        continue;
      }
      const over = Math.min(this.x + CAR.width / 2 - o.from, o.to - this.x + CAR.width / 2);
      if (o.kind === 'rocks' || o.kind === 'fallen') {
        if (over <= 0) continue;
        if (over > T.meet.clip) return this.crash(o.kind === 'rocks' ? 'Hit rocks' : 'Hit a tree');
        // Clipped, and thrown off to the way past: quickly, but not all at once
        const past = o.from - CAR.width / 2 - 0.05;
        this.x = Math.max(past, this.x - 0.13);
        this.vx = -7;
        this.aim = past - 0.7;
        if (!o.beside) this.events.push({ type: 'bump' });
        o.beside = true;
        this.slow = Math.max(this.slow, 0.5);
        continue;
      }
      if (!tree && !o.ramp) {
        // Only going in with most of the car ends it. Its edge, or drifting into it from beside, throws the car back out
        if (over <= 0) continue;
        if (over > T.hole && !o.beside) {
          this.fell = true;
          return this.crash('Fell in a hole');
        }
        const right = o.open > (o.from + o.to) / 2 ? 1 : -1;
        const past = right > 0 ? o.to + CAR.width / 2 + 0.05 : o.from - CAR.width / 2 - 0.05;
        this.x = clamp(approach(this.x, past, 0.13), ...this.limits);
        this.vx = right * 7;
        this.aim = clamp(past + right * 0.5, ...this.limits);
        if (!o.beside) this.events.push({ type: 'bump' });
        o.beside = true;
        this.slow = Math.max(this.slow, 0.4);
        continue;
      }
      if (over > (tree ? 0.6 : CAR.width * 0.5) && !(tree && o.beside)) {
        this.fell = !tree;
        return this.crash(tree ? 'Hit a tree' : 'Fell in a hole');
      }
      if (over > 0 && tree && !o.beside) {
        this.events.push({ type: 'bump' });
        this.slow = Math.max(this.slow, 0.4);
      }
      o.beside = true;
    }
  }

  private crash(why: string) {
    this.over = true;
    this.why = why;
    this.events.push({ type: 'crash', why });
  }
}
