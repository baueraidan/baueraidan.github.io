import { DIFFICULTY, Game, LIMIT, type Controls, type Event } from './game';
import { listen } from './input';
import { fill } from './loading';
import { Score } from './score';
import { View } from './art/view';

const find = <E extends HTMLElement>(name: string) => document.querySelector<E>(`[data-${name}]`)!;
const canvas = find<HTMLCanvasElement>('road');
const [digits, best] = [find('score'), find('best')];
const score = new Score(digits);
const still = matchMedia('(prefers-reduced-motion: reduce)');
// The page is stuck while this is made
fill(6, 700);
const view = new View(canvas, still);

const KEY = `race.coins.${DIFFICULTY}`;
let record = 0;
try {
  // Scores from before the difficulty last changed don't compare, nor do the seconds that were counted before coins
  for (const old of Object.keys(localStorage)) if (/^race\.(best|coins)/.test(old) && old !== KEY) localStorage.removeItem(old);
  record = Number(localStorage.getItem(KEY)) || 0;
} catch {} // private windows may refuse

const controls: Controls = { left: false, right: false, thumb: false };
/** The first run starts at home, in autumn on a clear day (see Journey), as in the picture shown until then; after that,
 * anywhere. */
let game = new Game(controls, null, globalThis.headStart?.seed ?? -8);
/** The next run's road, made in spare moments so that going again is instant. */
let next: Game | null = null;
view.show(game);
let state: 'ready' | 'driving' | 'paused' | 'over' = 'ready';
let since = 0; // when the run ended
let shown = false;
/** They've asked to go, before it could. */
let eager = globalThis.headStart?.pressed ?? false;

const write = (el: HTMLElement, text: string) => {
  if (el.textContent !== text) el.textContent = text;
};

const JOLTS: Partial<Record<Event['type'], number>> = { tier: 0.3, ramp: 0.4, flip: 0.9, land: 0.5, bump: 0.8, scrape: 0.6, crash: 1.2 };
function hear(e: Event) {
  if (e.type === 'coin') {
    view.collect(e.coin, e.worth);
    // The number jumps for each
    if (!still.matches) score.pop();
    return;
  }
  view.jolt(e.type === 'boost' ? 0.3 + e.tier * 0.2 : (JOLTS[e.type] ?? 0));
  if (e.type === 'crash') end();
}

function end() {
  state = 'over';
  since = performance.now();
  score.tell();
  document.body.dataset.state = state;
  if (game.coins <= record) return;
  record = game.coins;
  digits.dataset.record = '';
  try {
    localStorage.setItem(KEY, String(record));
  } catch {}
}

/** Starts or carries on, if that's what a press would do now. It counts as steering too. */
function press() {
  if (state === 'driving') return;
  if (!view.ready) return void (eager = true);
  if (view.blind) return;
  if (state === 'over') {
    // Not so soon that a last-moment move skips the crash
    if (performance.now() - since < 500) return;
    game = next ?? new Game(controls);
    next = null;
    view.show(game);
  }
  state = 'driving';
  document.body.dataset.state = state;
  delete digits.dataset.record;
}

listen(canvas, controls, {
  press,
  touch: () => game.touch(),
  drag: (pixels) => {
    if (state !== 'driving') return;
    // Edge to edge in half the screen's width, or a comfortable sweep of the thumb
    game.drag((pixels * 2 * LIMIT) / Math.min(Math.max(canvas.clientWidth * 0.5, 160), 300));
  },
});

function pause() {
  if (state !== 'driving') return;
  state = 'paused';
  document.body.dataset.state = state;
}
document.addEventListener('visibilitychange', () => document.hidden && pause());
canvas.addEventListener('webglcontextlost', pause);

addEventListener('resize', () => view.resize());

let last = performance.now();
/** Seconds between frames when none is late, and what's been left out or put in by counting in whole ones. */
let beat = 1 / 60, owed = 0;
const gaps: number[] = [];
/** How far to move on: a whole number of the screen's beats. The times given wander by a millisecond or two, which at
 * speed is enough to make the road judder. */
function pace(took: number) {
  if (took > 0.1) return (owed = 0), 0.05;
  gaps.push(took);
  if (gaps.length > 40) {
    // The middle one of those not late
    beat = gaps.sort((a, b) => a - b)[14]!;
    gaps.length = 0;
  }
  const whole = Math.max(Math.round(took / beat), 1) * beat;
  owed += took - whole;
  const back = owed * 0.08;
  owed -= back;
  return Math.min(whole + back, 0.05);
}

/** Everything's ready: the picture clears, and they're off if they've already asked. */
function begin() {
  shown = true;
  fill(12);
  const wait = find('wait');
  wait.dataset.done = '';
  // Nothing should be fading over the game while it's driven
  setTimeout(() => {
    wait.remove();
    if (eager) press();
  }, 220);
}

function frame(now: number) {
  requestAnimationFrame(frame);
  const dt = pace(Math.max(now - last, 1) / 1000);
  last = now;
  if (state === 'driving') {
    const steps = Math.ceil(dt * 120);
    for (let i = 0; i < steps; i++) game.step(dt / steps);
    for (const e of game.events.splice(0)) hear(e);
  }
  const idle = view.draw(game, state === 'paused' ? 0 : dt);
  if (!view.ready) fill(6 + 5 * view.progress);
  else if (!shown) begin();
  if (idle && view.ready) view.prepare((next ??= new Game(controls)));
  score.set(game.coins);
  score.step(dt);
  write(best, record ? String(record) : '');
}
requestAnimationFrame(frame);
