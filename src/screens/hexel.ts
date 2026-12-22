import { calm, html, rand, seen, svg, wait, type Screen } from './util';

const colors = ['', '#ff6673', '#ff9f4a', '#ffd93b', '#2fe08e', '#4fb0f5', '#b066ee', '#ff8ad4', '#50586a'];
const edges = ['', '#ee4060', '#f5893a', '#f3c22e', '#22c377', '#3795e0', '#9548d8', '#ee6cc0', '#353c4b'];
const cells: { x: number; y: number }[] = [];
[3, 4, 5, 4, 3].forEach((n, c) => {
  for (let i = 0; i < n; i++) cells.push({ x: 62 + c * 56.75, y: 345 + (i - (n - 1) / 2) * 66.2 });
});
const near = cells.map((a) => cells.flatMap((b, j) => (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < 70 ? [j] : [])));

// Dots of a kind join up, and merge into one of the next colour.
export const screen: Screen = (host) => {
  const root = svg('svg', { viewBox: '0 0 350.7 760', class: 'fill hx' }, host);
  let score = 34;
  html(
    root,
    `<g class="cap"><text x="75" y="81">SCORE</text><text x="276" y="81">BEST</text></g>
     <text class="big" x="75" y="115" data-score>34</text><text class="big" x="276" y="115">2,384</text>
     <g data-level></g><circle cx="269" cy="128" r="4.6" fill="#b066ee"/><circle cx="284" cy="128" r="4.6" fill="#b066ee"/>
     <g data-plus opacity="0"><rect x="53" y="37.5" width="32" height="17" rx="8.5"/><text x="69" y="50" class="plus">+5</text></g>`,
  );
  const board = svg('g', {}, root);
  cells.forEach((c) => svg('circle', { cx: c.x, cy: c.y, r: 22.6, class: 'slot' }, board));
  const links = svg('g', { class: 'links' }, board);
  const dots = svg('g', {}, board);

  type Dot = { tier: number; el: SVGGElement };
  const grid: (Dot | undefined)[] = cells.map(() => undefined);
  const paint = (d: Dot) => {
    // The base sits centred in its slot, and the face rises above it
    d.el.innerHTML = `<g class="pop"><circle cy="-2" r="28" fill="${colors[d.tier]}" opacity=".2"/><rect x="-23" y="-27" width="46" height="50" rx="23" fill="${edges[d.tier]}"/><circle cy="-4" r="23" fill="${colors[d.tier]}"/></g>`;
  };
  const place = (d: Dot, i: number) => (d.el.style.transform = `translate(${cells[i]!.x}px, ${cells[i]!.y}px)`);
  function add(i: number, tier: number) {
    const d: Dot = { tier, el: svg('g', { class: 'dot' }, dots) };
    grid[i] = d;
    paint(d);
    place(d, i);
  }
  function link() {
    links.innerHTML = '';
    grid.forEach((d, i) =>
      near[i]!.forEach((j) => {
        if (j < i || !d || grid[j]?.tier !== d.tier) return;
        const [a, b] = [cells[i]!, cells[j]!];
        svg('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: colors[d.tier]! }, links);
      }),
    );
  }
  function group(i: number) {
    const found = [i];
    for (const at of found) for (const j of near[at]!) if (!found.includes(j) && grid[j]?.tier === grid[i]!.tier) found.push(j);
    return found;
  }
  async function merge(at: number, them: number[]) {
    links.innerHTML = '';
    const gone = them.filter((i) => i !== at).map((i) => {
      const d = grid[i]!;
      grid[i] = undefined;
      d.el.classList.add('going');
      place(d, at);
      return d;
    });
    await wait(210);
    gone.forEach((d) => d.el.remove());
    const d = grid[at]!;
    const gain = them.length * d.tier + 2;
    d.tier = Math.min(8, d.tier + 1);
    paint(d);
    dots.append(d.el);
    score += gain;
    root.querySelector('[data-score]')!.textContent = score.toLocaleString('en-US');
    const plus = root.querySelector<SVGGElement>('[data-plus]')!;
    plus.querySelector('text')!.textContent = `+ ${gain}`;
    plus.querySelector('rect')!.setAttribute('fill', colors[d.tier]!);
    plus.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none', offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], 1100);
    await wait(240);
  }
  function spawn(n: number) {
    for (; n > 0; n--) {
      const free = grid.flatMap((d, i) => (d ? [] : [i]));
      if (free.length) add(free[rand(free.length)]!, Math.random() < 0.72 ? 1 : 2);
    }
    link();
  }
  function start() {
    dots.innerHTML = '';
    grid.fill(undefined);
    // As the original opens: (column, row) to tier
    for (const [i, tier] of [[0, 1], [1, 1], [3, 3], [4, 1], [7, 2], [8, 2], [9, 1], [12, 1]] as const) add(i, tier);
    link();
    level();
  }
  function level() {
    const best = Math.max(...grid.map((d) => d?.tier ?? 0));
    const n = grid.filter((d) => d?.tier === best).length;
    root.querySelector('[data-level]')!.innerHTML = Array.from({ length: Math.min(4, n) }, (_, i) => `<circle cx="${75 + (i - (Math.min(4, n) - 1) / 2) * 15}" cy="128" r="4.6" fill="${colors[best]}"/>`).join('');
  }
  start();

  let busy = false;
  async function turn(at: number) {
    const them = group(at);
    if (busy || them.length < 3) return false;
    busy = true;
    await merge(at, them);
    level();
    spawn(2);
    busy = false;
    return true;
  }
  if (calm) return;
  (async () => {
    for (;;) {
      await wait(1000);
      await seen(host);
      const ready = grid.flatMap((d, i) => (d && group(i).length > 2 ? [i] : []));
      if (ready.length) await turn(ready[rand(ready.length)]!);
      else if (grid.every(Boolean)) start();
      else spawn(1);
    }
  })();
};
