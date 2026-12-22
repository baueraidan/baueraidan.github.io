import { animate, calm, canvas, seen, svg, wait, type Screen } from './util';

const paint = {
  red: ['#ff6673', '#ee4060', '#ffb0b7'],
  blue: ['#5ca8ff', '#3b93ea', '#a9d1ff'],
  yellow: ['#ffd93b', '#f3c22e', '#ffec9d'],
} as const;
type Color = keyof typeof paint;
type Cell = readonly [number, number];
/** A peg or hole: its first cell, and how many cells it runs along the first axis. */
type Piece = readonly [Color, Cell, number?];
/** Each swipe moves every peg as far as it goes: [peg, where it ends up]. */
interface Level { board: Cell[]; pegs: Piece[]; holes: Piece[]; swipes: (readonly [number, Cell])[][]; origin: Cell; size: number }

const third: Level = {
  board: [[0, 0], [0, -1], [0, -2], [1, -1], [1, -2], [1, -3]],
  pegs: [['red', [0, -2]], ['blue', [1, -3]]],
  holes: [['blue', [0, 0]], ['red', [1, -1]]],
  swipes: [[[0, [1, -2]]], [[0, [1, -1]], [1, [1, -2]]], [[1, [0, -2]]], [[1, [0, 0]]]],
  origin: [103.5, 400],
  size: 1,
};
const fourth: Level = {
  board: [0, 1, 2, 3, 4, 5].map((a) => [a, 0] as const),
  pegs: [['red', [0, 0], 2], ['blue', [2, 0]]],
  holes: [['blue', [3, 0]], ['red', [4, 0], 2]],
  swipes: [[[1, [3, 0]], [0, [1, 0]]], [[0, [4, 0]]]],
  origin: [88, 310],
  size: 1,
};
const STAR = 'M0-40.2 12.3-14.2 40.2-10.8 19.6 9.3 25 37.2 0 23.5-25 37.2-19.6 9.3-40.2-10.8-12.3-14.2Z';
const PEG = 0.403; // radius, in cells

const levels = [third, fourth];

// Each swipe slides every peg at once, until each drops into the hole of its own colour.
export const screen: Screen = (host) => {
  // Everything that moves is a layer of its own, so the browser can slide it without redrawing it.
  const layer = (parent: Element, cls = '') => svg('svg', { viewBox: '0 0 350.7 760', class: `fill sl ${cls}` }, parent);
  const field = document.createElement('div');
  field.className = 'fill sl-field';
  host.append(field);
  const row = (opacity: number) =>
    [-103, 0, 103].map((x) => {
      const el = layer(host, 'star');
      el.style.transformOrigin = `${175.35 + x}px 331px`;
      el.innerHTML = `<path d="${STAR}" transform="translate(${175.35 + x} 331) scale(.88)" fill="#fff" stroke="#fff" opacity="${opacity}" stroke-width="6" stroke-linejoin="round"/>`;
      return el;
    });
  const ghosts = row(0.18);
  const stars = row(1);

  type Peg = { el: SVGSVGElement; cell: Cell; hole: Cell; color: Color; sunk: boolean };
  let pegs: Peg[] = [];
  let at = (_: Cell): Cell => [0, 0];
  function build(level: Level) {
    const { origin, size, board } = level;
    const U = 36 * size, V = 25.5 * size, deep = 8 * size;
    at = ([a, b]) => [origin[0] + (a - b) * U, origin[1] + (a + b) * V];
    // A shape drawn flat in board space becomes the right one on screen.
    const iso = `matrix(${U} ${V} ${-U} ${V} 0 0)`;
    const has = (a: number, b: number) => board.some((c) => c[0] === a && c[1] === b);
    const top = board
      .map(([a, b]) => `<circle cx="${a}" cy="${b}" r=".51"/>${has(a + 1, b) ? `<rect x="${a}" y="${b - 0.51}" width="1" height="1.02"/>` : ''}${has(a, b + 1) ? `<rect x="${a - 0.51}" y="${b}" width="1.02" height="1"/>` : ''}`)
      .join('');
    const place = `translate(${origin[0]} ${origin[1]})`;
    const capsule = (n: number) => `<rect x="${-PEG}" y="${-PEG}" width="${n - 1 + 2 * PEG}" height="${2 * PEG}" rx="${PEG}" transform="${iso}"/>`;
    field.innerHTML = '';
    layer(field).innerHTML = `<g transform="${place}"><g transform="translate(0 ${5.5 * size})" fill="#d7dbea"><g transform="${iso}">${top}</g></g><g transform="${iso}" fill="#fff">${top}</g></g>
      ${level.holes
        .map(([color, cell, n = 1], i) => {
          const [x, y] = at(cell);
          return `<g transform="translate(${x} ${y})"><clipPath id="sl-h${i}">${capsule(n)}</clipPath><g clip-path="url(#sl-h${i})"><g fill="${paint[color][1]}">${capsule(n)}</g><g fill="#150b4d" transform="translate(0 ${4.5 * size})">${capsule(n)}</g></g></g>`;
        })
        .join('')}`;
    const rx = PEG * Math.SQRT2 * U;
    pegs = level.pegs.map(([color, cell, n = 1], i) => {
      const el = layer(field, 'peg');
      const [ex, ey] = [(n - 1) * U, (n - 1) * V];
      const side = `<path d="M${-rx} ${-deep}V0L${ex + rx} ${ey}v${-deep}z"/>`;
      const lid = capsule(n).replace(iso, `translate(0 ${-deep}) ${iso}`);
      // Sinking, it's cut to its resting outline: whatever drops below the surface is out of sight
      const id = `sl-p${i}`;
      el.innerHTML = `<clipPath id="${id}">${capsule(n)}${side}${lid}</clipPath><g clip-path="url(#${id})"><g class="body" style="--deep:${deep}px"><g fill="${paint[color][1]}">${capsule(n)}${side}</g><g class="cap" fill="${paint[color][0]}">${lid}</g></g></g>`;
      const p: Peg = { el, cell, color, sunk: false, hole: level.holes.find((h) => h[0] === color)![1] };
      show(p);
      return p;
    });
    sort();
  }
  function show(p: Peg) {
    const [x, y] = at(p.cell);
    p.el.style.transform = `translate(${x}px, ${y}px)`;
  }
  // Nearer pegs overlap farther ones, and any peg slides over a filled hole.
  function sort() {
    for (const p of pegs) p.el.style.zIndex = String(p.sunk ? 0 : 10 + p.cell[0] + p.cell[1]);
  }

  const pop = (el: Element, delay: number) => el.animate([{ scale: 0 }, { scale: 1 }], { duration: 520, delay, fill: 'both', easing: 'cubic-bezier(0.3, 1.5, 0.5, 1)' });

  // Coins and gems burst up from below; little stars drift down from above.
  interface Bit { kind: 'coin' | 'gem' | 'star'; x: number; y: number; vx: number; vy: number; t: number; spin: number; wait: number }
  let bits: Bit[] = [];
  if (!calm) {
    const { el, ctx } = canvas(host, 350.7, 760);
    el.style.pointerEvents = 'none';
    const star = new Path2D(STAR);
    animate(host, (_, dt) => {
      if (!bits.length && !el.dataset.used) return;
      el.dataset.used = bits.length ? '1' : '';
      ctx.clearRect(0, 0, 351, 760);
      bits = bits.filter((b) => {
        if ((b.wait -= dt) > 0) return true;
        b.t += dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.kind !== 'star') b.vy += 620 * dt;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin * (1 + b.t * 2));
        if (b.kind === 'star') {
          ctx.globalAlpha = Math.max(0, Math.min(1, 2.3 - b.t));
          ctx.scale(0.115, 0.115);
          ctx.fillStyle = '#ff6673';
          ctx.fill(star);
        } else if (b.kind === 'gem') {
          ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(b.t * 5 + b.spin)));
          ctx.fillStyle = '#2ee690';
          ctx.fillRect(-4.6, -4.6, 9.2, 9.2);
        } else {
          ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.cos(b.t * 6 + b.spin)));
          ctx.fillStyle = '#d9a928';
          ctx.beginPath();
          ctx.ellipse(0, 1.6, 6.6, 6.6, 0, 0, 7);
          ctx.fill();
          ctx.fillStyle = '#ffd93b';
          ctx.beginPath();
          ctx.ellipse(0, 0, 6.6, 6.6, 0, 0, 7);
          ctx.fill();
        }
        ctx.restore();
        return b.kind === 'star' ? b.t < 2.3 : b.y < 790;
      });
    });
  }
  function celebrate() {
    const r = (a: number, b: number) => a + Math.random() * (b - a);
    for (let i = 0; i < 26; i++) bits.push({ kind: i % 2 ? 'coin' : 'gem', x: r(10, 340), y: 735, vx: r(-55, 55), vy: -r(330, 560), t: 0, spin: r(0, 6), wait: r(0.95, 1.75) });
    // They come in little bunches
    for (let k = 0; k < 7; k++) {
      const x = r(20, 335), when = r(0.7, 2.6);
      for (let i = 0; i < 4; i++) bits.push({ kind: 'star', x: x + r(-26, 26), y: r(48, 66), vx: r(-9, 9), vy: r(62, 92), t: 0, spin: r(-0.4, 0.4), wait: when + r(0, 0.5) });
    }
  }

  /** Slides everything, then drops whichever pegs have reached their holes. */
  async function swipe(moves: Level['swipes'][number]) {
    const slides = moves.map(([i, cell]) => {
      const p = pegs[i]!;
      const cells = Math.abs(cell[0] - p.cell[0]) + Math.abs(cell[1] - p.cell[1]);
      const from = p.el.style.transform;
      p.cell = cell;
      show(p);
      // Farther takes longer, but not in proportion: a flick, then a soft stop
      return p.el.animate([{ transform: from }, { transform: p.el.style.transform }], { duration: 260 + 75 * cells, easing: 'cubic-bezier(0.45, 0, 0.15, 1)' }).finished;
    });
    sort();
    await Promise.all(slides);
    const landed = pegs.filter((p) => !p.sunk && p.cell[0] === p.hole[0] && p.cell[1] === p.hole[1]);
    for (const p of landed) {
      p.sunk = true;
      p.el.classList.add('sunk');
      p.el.querySelector<SVGElement>('.cap')!.style.fill = paint[p.color][2];
    }
    if (landed.length) await wait(260);
    sort();
  }

  let n = 0;
  build(levels[0]!);
  if (calm) return;
  const slow = { fill: 'forwards' } as const;
  (async () => {
    for (;;) {
      await wait(500);
      for (const moves of levels[n]!.swipes) {
        await seen(host);
        await swipe(moves);
        await wait(130);
      }
      // The board blurs away behind the stars
      const soft = { easing: 'cubic-bezier(0.4, 0, 0.2, 1)', ...slow };
      field.animate([{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0.14, filter: 'blur(4.5px)' }], { duration: 620, ...soft });
      ghosts.forEach((s, i) => pop(s, 60 + i * 90));
      stars.forEach((s, i) => pop(s, 560 + i * 120));
      celebrate();
      await wait(2700);
      ghosts.forEach((s) => s.animate({ opacity: 0 }, { duration: 1, ...slow }));
      stars.forEach((s, i) => s.animate([{ scale: 1 }, { scale: 0 }], { duration: 300, delay: i * 45, easing: 'cubic-bezier(0.5, 0, 0.8, 0.4)', ...slow }));
      await wait(160);
      // …clears a little as it leaves, and the next one glides in
      await field.animate([{ opacity: 0.14, filter: 'blur(4.5px)', transform: 'translateX(0)' }, { opacity: 0.6, filter: 'blur(2px)', transform: 'translateX(-105%)' }], { duration: 460, easing: 'cubic-bezier(0.55, 0, 0.85, 0.5)', ...slow }).finished;
      n = (n + 1) % levels.length;
      build(levels[n]!);
      const enter = field.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'translateX(100%)' }, { opacity: 1, filter: 'blur(0px)', transform: 'translateX(0)' }], { duration: 820, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', ...slow });
      await enter.finished;
      [field, ...ghosts, ...stars].forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    }
  })();
};
