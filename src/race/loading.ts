/** The bar that fills while the game gets ready. */
const BLOCKS = 12;
let [from, to, began, long] = [0, 0, 0, 1];

/** Fills up to so many blocks, one at a time over so many milliseconds, or at once. It's all told in advance, as the
 * page is often too busy to move it along itself. */
export function fill(blocks: number, ms = 0) {
  const bar = document.querySelector<HTMLElement>('[data-bar]');
  blocks = Math.min(Math.floor(blocks), BLOCKS);
  if (!bar || blocks <= to) return;
  const now = performance.now();
  // Where it's got to
  from += Math.floor((to - from) * Math.min((now - began) / long, 1));
  [to, began, long] = [blocks, now, Math.max(ms, 1)];
  const n = to - from;
  const place = (k: number) => ({ transform: `translateX(${((from + k) / BLOCKS - 1) * 100}%)` });
  // Each stays put, then jumps: written out, since some browsers won't move things in steps by themselves
  const frames = Array.from({ length: n }, (_, k) => [{ ...place(k), offset: k / n }, { ...place(k), offset: (k + 0.999) / n }]).flat();
  bar.animate([...frames, { ...place(n), offset: 1 }], { duration: long, fill: 'forwards' });
}
