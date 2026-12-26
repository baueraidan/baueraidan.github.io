import { Road, seeded } from '../game';
import { Journey } from '../journey';
import { pack, type Piece } from './pack';
import { nursery } from './plants';
import { props } from './props';
import { materials, World, type Spot } from './world';

/** The other thread: lays the land ahead, so the one that draws never has to stop for it. */
export type Ask = { id: number; seed?: number; s?: number; stop?: true };
export type Told = { id: number; gone?: string[]; all?: number; key?: string; at?: Spot; pieces?: Piece[] };

// In the same order as the view makes them
const [grow, stuff, things] = [nursery(), materials(), props()];
const worlds = new Map<number, { road: Road; trip: Journey; world: World; s: number; told: boolean }>();
let busy = false;

self.onmessage = ({ data }: MessageEvent<Ask>) => {
  if (data.stop) return void worlds.delete(data.id);
  if (data.seed !== undefined) {
    const road = new Road(seeded(data.seed), data.seed < 0);
    const trip = new Journey(road, data.seed);
    worlds.set(data.id, { road, trip, world: new World(road, grow, stuff, things, trip), s: 0, told: false });
  }
  const w = worlds.get(data.id);
  if (!w || data.s === undefined) return;
  w.s = data.s;
  w.told = false;
  w.road.extend(w.s - 40, w.s + 1100);
  w.trip.extend(w.s);
  const gone = w.world.plan(w.s);
  if (gone.length) self.postMessage({ id: data.id, gone });
  if (!busy) work();
};

// Lets in whatever's been asked meanwhile, but at once: a timer would wait a few milliseconds each time
const turn = new MessageChannel();
turn.port1.onmessage = work;

function work() {
  busy = true;
  // The run being driven comes before the one after it.
  for (const [id, w] of [...worlds].sort(([a], [b]) => a - b)) {
    const made = w.world.next();
    if (!made) {
      if (!w.told) self.postMessage({ id, all: w.s });
      w.told = true;
      continue;
    }
    const { pieces, moved } = pack(made.group, made.role);
    self.postMessage({ id, key: made.key, at: made.at, pieces }, { transfer: moved });
    turn.port2.postMessage(0);
    return;
  }
  busy = false;
}
