import type { Ask, Told } from './art/builder';
import { fill } from './loading';

/** Small enough to come with the page, so that nothing waits its turn: the land for the first run is on its way before
 * what's to draw it has even arrived. See land.ts and main.ts for who picks this up. */
export type Start = { seed: number; builder: Worker; /** What it's said so far */ told: Told[]; /** Whether they've already asked to go */ pressed: boolean };
declare global {
  var headStart: Start | undefined;
}

const builder = new Worker(new URL('./art/builder.ts', import.meta.url), { type: 'module' });
/** Below zero, a road always opens the same way (see Road), just as in the blurred picture that's shown until it's drawn. */
const start: Start = { seed: -8 * Math.ceil(Math.random() * 1e8), builder, told: [], pressed: false };
globalThis.headStart = start;
builder.onmessage = ({ data }) => start.told.push(data);
builder.postMessage({ id: 1, seed: start.seed, s: 0 } satisfies Ask);
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => (start.pressed = true), { once: true });
fill(3, 900);
void import('./main');
