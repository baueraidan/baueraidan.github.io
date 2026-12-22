import { calm, html, rand, seen, svg, wait, type Screen } from './util';

// The untitled game: two islands of googly tiles. Slide a line, and three or more of a kind pop.
const hues = [['#ffd736', '#f3bd2a'], ['#4fb0f5', '#3a98e2'], ['#fd5f6e', '#ea4058'], ['#2fdf85', '#22c26e'], ['#a964ee', '#9049dc']] as const;
const cells = [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, 1], [1, 3], [2, 3], [0, 4], [1, 4], [2, 4], [3, 4]] as const;
const P = 60.3;
const at = (i: number) => [135.7 + cells[i]![0] * P, 259.5 + cells[i]![1] * P] as const;
// What slides together, and what falls together (top first)
const lines = [[0, 1, 2, 3], [4, 5], [6, 7], [8, 9, 10, 11], [1, 4], [2, 5], [6, 9], [7, 10]];
const stacks = [[0], [3], [1, 4], [2, 5], [8], [11], [6, 9], [7, 10]];
const near = cells.map(([x, y]) => cells.flatMap(([a, b], j) => (Math.abs(x - a) + Math.abs(y - b) === 1 ? [j] : [])));

export const screen: Screen = (host) => {
  const root = svg('svg', { viewBox: '85 60 282 611', class: 'fill gt' }, host);
  // The board: a dark well with the two islands standing in it
  html(
    root,
    `<rect x="105.5" y="291" width="241.5" height="180" rx="8" fill="#1a2954"/>
     <g fill="#243870"><path d="M166 285h120v62a8 8 0 0 1-8 8H174a8 8 0 0 1-8-8z"/><path d="M174 411h104a8 8 0 0 1 8 8v60H166v-60a8 8 0 0 1 8-8z"/></g>`,
  );
  html(root, `<clipPath id="gt-isles"><path d="M100 230H352V292H288V353H164V292H100zM164 409H288V470H352V534H100V470H164z"/></clipPath>`);
  const layer = svg('g', { 'clip-path': `url(#gt-isles)` }, root);
  interface Tile { hue: number; el: SVGGElement; eyes: SVGGElement }
  const grid: Tile[] = [];
  function make(i: number, hue: number) {
    const el = svg('g', { class: 'gt-tile' }, layer);
    const [main, edge] = hues[hue]!;
    el.innerHTML = `<g class="body"><rect x="-25" y="-27" width="50" height="55" rx="11" fill="${edge}"/><rect x="-25" y="-27" width="50" height="51" rx="11" fill="${main}"/><rect x="-17" y="-21" width="19" height="4.5" rx="2.2" fill="#fff" opacity=".4"/>
      <g class="lids"><circle cx="-9.3" cy="8" r="9.2" fill="#fff"/><circle cx="9.3" cy="8" r="9.2" fill="#fff"/><g class="eyes"><circle cx="-9.3" cy="8" r="5.2"/><circle cx="9.3" cy="8" r="5.2"/></g></g></g>`;
    grid[i] = { hue, el, eyes: el.querySelector('.eyes')! };
    show(i);
    return grid[i]!;
  }
  const show = (i: number) => (grid[i]!.el.style.transform = `translate(${at(i)[0]}px, ${at(i)[1]}px)`);
  function group(i: number, hue = (j: number) => grid[j]!.hue) {
    const found = [i];
    for (const a of found) for (const j of near[a]!) if (!found.includes(j) && hue(j) === hue(i)) found.push(j);
    return found;
  }
  const matches = (hue?: (j: number) => number) => [...new Set(cells.flatMap((_, i) => { const g = group(i, hue); return g.length > 2 ? g : []; }))];
  type Slide = readonly [line: number[], step: 1 | -1];
  const slid = <T>(all: T[], [line, step]: Slide) => {
    const next = [...all];
    line.forEach((i, k) => (next[line[(k + step + line.length) % line.length]!] = all[i]!));
    return next;
  };
  /** Every slide that would pop something. */
  const options = (hues = grid.map((t) => t.hue)) =>
    lines.flatMap((line) => ([1, -1] as const).map((step): Slide => [line, step])).filter((s) => { const next = slid(hues, s); return matches((k) => next[k]!).length; });
  [0, 1, 1, 3, 0, 0, 2, 1, 0, 4, 2, 4].forEach((hue, i) => make(i, hue));

  /** Slides a line one along. The tile pushed off one end shrinks away and grows back at the other. */
  async function slide([line, step]: Slide) {
    const last = step > 0 ? line.at(-1)! : line[0]!;
    const first = step > 0 ? line[0]! : line.at(-1)!;
    const across = cells[line[0]!]![1] === cells[line[1]!]![1];
    const by = (k: number) => (across ? `translate(${k * P}px, 0)` : `translate(0, ${k * P}px)`);
    const wrap = grid[last]!;
    const next = slid(grid, [line, step]);
    line.forEach((i) => (grid[i] = next[i]!));
    line.filter((i) => i !== first).forEach(show);
    await wrap.el.firstElementChild!.animate([{ transform: 'none' }, { transform: `${by(step * 0.62)} scale(0)` }], { duration: 120, fill: 'forwards' }).finished;
    wrap.el.style.transition = 'none';
    show(first);
    wrap.el.firstElementChild!.animate([{ transform: `${by(-step * 0.62)} scale(0)` }, { transform: 'none' }], { duration: 150, fill: 'forwards', easing: 'ease-out' });
    await wait(170);
    wrap.el.style.transition = '';
  }
  /** Pops the matches, lets what's above fall, and fills in from the top. */
  async function settle() {
    for (let hit = matches(); hit.length; hit = matches()) {
      for (const i of hit) {
        const t = grid[i]!;
        const [x, y] = at(i);
        t.el.firstElementChild!.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.3)', opacity: 0.35 }], { duration: 170, fill: 'forwards', easing: 'ease-in' });
        const mark = svg('g', { transform: `translate(${x} ${y})`, class: 'gt-mark' }, root);
        mark.innerHTML = `<rect x="-27" y="-27" width="54" height="55" rx="11" fill="none" stroke="${hues[t.hue]![0]}" stroke-width="2"/><text class="lob" y="7" font-size="21">5</text>`;
        mark.firstElementChild!.animate([{ transform: 'scale(.95)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 0.6, offset: 0.4 }, { transform: 'scale(1.24)', opacity: 0 }], { duration: 420, fill: 'forwards' });
        mark.lastElementChild!.animate([{ opacity: 0 }, { opacity: 0.7, offset: 0.25 }, { opacity: 0.6, offset: 0.7 }, { opacity: 0 }], { duration: 900, fill: 'forwards' }).onfinish = () => mark.remove();
      }
      await wait(170);
      // What falls where; then deal new tiles that leave something to do and nothing already matched.
      const kept = stacks.map((s) => s.filter((i) => !hit.includes(i)).map((i) => grid[i]!));
      hit.forEach((i) => grid[i]!.el.remove());
      const now: number[] = [];
      for (let tries = 0; tries < 400; tries++) {
        stacks.forEach((s, k) => {
          const fresh = s.length - kept[k]!.length;
          s.forEach((i, j) => (now[i] = j < fresh ? rand(5) : kept[k]![j - fresh]!.hue));
        });
        if (options(now).length && !matches((k) => now[k]!).length) break;
      }
      stacks.forEach((s, k) => {
        const fresh = s.length - kept[k]!.length;
        s.forEach((i, j) => {
          const old = kept[k]![j - fresh];
          const from = old ? (j - (s.indexOf(grid.indexOf(old)))) * -P : -P;
          const t = old ?? make(i, now[i]!);
          if (old && !from) return;
          t.el.style.transition = 'none';
          t.el.style.transform = `translate(${at(i)[0]}px, ${at(i)[1]}px)`;
          const drop = t.el.firstElementChild!.animate([{ transform: `translateY(${from}px)`, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' }, { transform: 'none', offset: 0.68, easing: 'ease-out' }, { transform: 'translateY(-3.5px)', offset: 0.84, easing: 'ease-in' }, { transform: 'none' }], { duration: 330, delay: old ? 0 : 70 + (fresh - 1 - j) * 110, fill: 'backwards' });
          drop.onfinish = () => (t.el.style.transition = '');
        });
      });
      // Only now move the survivors, once every old position has been read.
      stacks.forEach((s, k) => kept[k]!.forEach((t, j) => (grid[s[s.length - kept[k]!.length + j]!] = t)));
      await wait(560);
    }
    if (!options().length) {
      // Nothing left to slide, so deal a fresh board
      const now = grid.map((t) => t.hue);
      do now.forEach((_, i) => (now[i] = rand(5)));
      while (!options(now).length || matches((k) => now[k]!).length);
      now.forEach((hue, i) => { grid[i]!.el.remove(); make(i, hue); });
    }
  }

  // Eyes wander and blink.
  const look = (t: Tile, x: number, y: number) => (t.eyes.style.transform = `translate(${x}px, ${y}px)`);
  if (!calm)
    (async () => {
      for (;;) {
        await wait(320);
        await seen(host);
        const t = grid[rand(grid.length)]!;
        if (Math.random() < 0.35) t.el.querySelector('.lids')!.animate([{ transform: 'none' }, { transform: 'scaleY(.08)' }, { transform: 'none' }], 170);
        else look(t, rand(7) - 3, rand(6) - 2);
      }
    })();

  if (calm) return;
  (async () => {
    for (;;) {
      await wait(1100);
      await seen(host);
      const can = options();
      await slide(can[rand(can.length)]!);
      await settle();
    }
  })();
};
