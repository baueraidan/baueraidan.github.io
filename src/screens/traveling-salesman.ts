import { calm, html, seen, wait, type Screen } from './util';

type Point = readonly number[];
type Line = { a: Point; b: Point; from?: [number[], number[]]; start: number };
const dist = (a: Point, b: Point) => Math.hypot(a[0]! - b[0]!, a[1]! - b[1]!);
/** Stops spread evenly over the whole screen: of many random spots, each takes the one farthest from the rest. */
function scatter(count: number) {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const found: Point[] = [];
  while (found.length < count) {
    let best: Point = [0, 0], room = -1;
    for (let k = 0; k < 14; k++) {
      const p = [34 + random() * 472, 34 + random() * 892];
      const near = Math.min(...found.map((q) => dist(p, q)), 1e4);
      if (near > room) [best, room] = [p, near];
    }
    if (room > 0) found.push(best);
  }
  return found;
}

// Tangles the route, then makes the best 2-opt swap until none help. Each swap trades
// two lines for two others, and they glide from one to the other. Green means solved.
export const screen: Screen = (host) => {
  html(host, '<svg class="fill ts" viewBox="0 0 540 960"><path /><g></g></svg>');
  const map = host.querySelector('svg')!;
  const route = scatter(70);
  for (const [x, y] of route) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('cx', String(x));
    c.setAttribute('cy', String(y));
    map.querySelector('g')!.append(c);
  }
  const n = route.length;
  // lines[i] joins stop i to the next one
  let lines: Line[] = route.map((a, i) => ({ a, b: route[(i + 1) % n]!, start: 0 }));
  const TIME = 380;
  const ends = (l: Line, now: number): [number[], number[]] => {
    const t = l.from ? Math.min(1, (now - l.start) / TIME) : 1;
    if (t === 1) return [[...l.a], [...l.b]];
    const e = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
    const mix = (p: Point, q: Point) => [p[0]! + (q[0]! - p[0]!) * e, p[1]! + (q[1]! - p[1]!) * e];
    return [mix(l.from![0], l.a), mix(l.from![1], l.b)];
  };
  const path = map.querySelector('path')!;
  const draw = (now: number) => path.setAttribute('d', lines.map((l) => { const [p, q] = ends(l, now); return `M${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)}L${q[0]!.toFixed(1)} ${q[1]!.toFixed(1)}`; }).join(''));
  /** Reverses the stops from i + 1 to j, so lines i and j become two new ones. */
  function swap(i: number, j: number) {
    const now = performance.now();
    const [first, second] = [ends(lines[i]!, now), ends(lines[j]!, now)];
    const [a, b, c, d] = [route[i]!, route[i + 1]!, route[j]!, route[(j + 1) % n]!];
    route.splice(i + 1, j - i, ...route.slice(i + 1, j + 1).reverse());
    const inside = lines.slice(i + 1, j).reverse().map((l): Line => ({ a: l.b, b: l.a, from: l.from && [l.from[1], l.from[0]], start: l.start }));
    lines = [...lines.slice(0, i), { a, b: c, from: first, start: now }, ...inside, { a: b, b: d, from: second, start: now }, ...lines.slice(j + 1)];
  }
  function best() {
    let gain = 0.01, at: [number, number] | undefined;
    for (let i = 0; i < n - 1; i++)
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        const g = dist(route[i]!, route[i + 1]!) + dist(route[j]!, route[(j + 1) % n]!) - dist(route[i]!, route[j]!) - dist(route[i + 1]!, route[(j + 1) % n]!);
        if (g > gain) [gain, at] = [g, [i, j]];
      }
    return at;
  }
  const tangle = () => {
    const i = Math.floor(Math.random() * (n - 4));
    swap(i, Math.min(n - 1, i + 2 + Math.floor(Math.random() * n * 0.6)));
  };
  for (let at = best(); at; at = best()) swap(...at);
  // It opens unsolved, unless nothing's going to move
  if (!calm) for (let k = 0; k < 22; k++) tangle();
  lines.forEach((l) => (l.from = undefined));
  draw(0);
  host.classList.toggle('solved', calm);
  if (calm) return;
  let moving = false;
  const frame = (now: number) => {
    draw(now);
    if (moving) requestAnimationFrame(frame);
  };
  (async () => {
    for (let first = true; ; first = false) {
      await wait(first ? 700 : 2600);
      await seen(map);
      moving = true;
      requestAnimationFrame(frame);
      if (!first) {
        host.classList.remove('solved');
        for (let k = 0; k < 22; k++) {
          tangle();
          await wait(45);
        }
        await wait(TIME + 250);
      }
      for (let at = best(); at; at = best()) {
        swap(...at);
        await wait(130);
      }
      await wait(TIME + 60);
      host.classList.add('solved');
      moving = false;
    }
  })();
};
