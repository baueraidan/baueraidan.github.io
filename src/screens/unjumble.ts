import { calm, rand, seen, svg, wait, type Screen } from './util';

// Round tiles in a honeycomb, each carrying pieces of rings. A ring of radius R
// around one tile passes through its six neighbours, entering and leaving each
// where it touches the next.
const D = 91, R = (D * Math.sqrt(3)) / 2;
const inks = { pink: '#fb2f6e', yellow: '#ffd400', blue: '#1f6bf5' };
type Ring = [x: number, y: number, ink: keyof typeof inks];
const levels: { name: string; rings: Ring[] }[] = [
  { name: 'CIRCLE', rings: [[214, 380, 'pink']] },
  { name: 'THREE RINGS', rings: [[135, 334.5, 'yellow'], [213.8, 380, 'blue'], [292.6, 425.5, 'pink']] },
];
const rad = Math.PI / 180;

export const screen: Screen = (host) => {
  const root = svg('svg', { viewBox: '0 0 427.5 760', class: 'fill uj' }, host);
  const board = svg('g', {}, root);
  const card = document.createElement('div');
  card.className = 'uj-card';
  host.append(card);

  interface Tile { el: SVGGElement; turns: number }
  let tiles: Tile[] = [];
  function build(rings: Ring[], jumble = true) {
    board.innerHTML = '';
    const spots: { x: number; y: number; arcs: [number, string][] }[] = [];
    for (const [cx, cy, ink] of rings)
      for (let k = 0; k < 6; k++) {
        const x = cx + D * Math.cos((30 + k * 60) * rad), y = cy + D * Math.sin((30 + k * 60) * rad);
        let spot = spots.find((s) => Math.hypot(s.x - x, s.y - y) < 4);
        if (!spot) spots.push((spot = { x, y, arcs: [] }));
        spot.arcs.push([210 + k * 60, inks[ink]]); // the way back to the ring's middle
      }
    tiles = spots.map(({ x, y, arcs }) => {
      const el = svg('g', { transform: `translate(${x.toFixed(2)} ${y.toFixed(2)})` }, board);
      const spin = svg('g', { class: 'spin' }, el);
      arcs.forEach(([inward, ink], i) => {
        const end = (d: number) => `${((D / 2) * Math.cos((inward + d) * rad)).toFixed(2)} ${((D / 2) * Math.sin((inward + d) * rad)).toFixed(2)}`;
        const d = `M${end(-60)}A${R} ${R} 0 0 0 ${end(60)}`;
        // A band of background where one strand crosses over another
        if (i) svg('path', { d, class: 'gap', 'stroke-width': 17, 'stroke-dasharray': '0 14 54.5 200' }, spin);
        svg('path', { d, class: 'ink', style: `--ink:${ink}`, 'stroke-width': 11 }, spin);
      });
      return { el: spin, turns: jumble ? 1 + rand(5) : 0 };
    });
    tiles.forEach(turn);
  }
  const turn = (t: Tile) => (t.el.style.transform = `rotate(${t.turns * 60}deg)`);
  let n = 0;
  build(levels[n]!.rings, !calm);

  const run = (el: Element, frames: Keyframe[], duration: number, easing: string) => el.animate(frames, { duration, easing, fill: 'forwards' }).finished;
  const rise = 'cubic-bezier(0.15, 0.6, 0.3, 1)', leave = 'cubic-bezier(0.6, 0, 0.9, 0.55)';
  /** Night falls, the rings lift off, the next title passes through, and the next puzzle rises. */
  async function done() {
    await wait(350);
    host.classList.add('night');
    await wait(1150);
    await run(board, [{ transform: 'none' }, { transform: 'translateY(-700px)' }], 560, leave);
    n = (n + 1) % levels.length;
    card.innerHTML = `<b>${n + 1}</b>${levels[n]!.name}`;
    await wait(800);
    await run(card, [{ translate: '0 62%', rotate: '-9deg' }, { translate: '0 0', rotate: '0deg' }], 620, rise);
    await wait(950);
    await run(card, [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -70%', rotate: '15deg' }], 560, leave);
    build(levels[n]!.rings);
    await wait(420);
    host.classList.remove('night');
    await wait(1000);
    await run(board, [{ transform: 'translateY(620px)' }, { transform: 'none' }], 680, rise);
    board.getAnimations().forEach((a) => a.cancel());
  }

  if (calm) return;
  (async () => {
    for (;;) {
      await wait(900);
      for (const t of [...tiles].sort(() => Math.random() - 0.5))
        while (t.turns % 6) {
          await seen(host);
          t.turns++;
          turn(t);
          await wait(260);
        }
      await done();
    }
  })();
};
