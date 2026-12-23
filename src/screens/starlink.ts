import { canvas, html, wait, type Screen } from './util';

// The floor and its light, fitted to the app's own pixels.
type Pair = [number, number];
/** Brightness down the middle of the screen: [y, level]. */
const FLOOR: Pair[] = [[0, 1.64], [60, 6], [120, 6.92], [160, 8.39], [200, 10.7], [230, 13.4], [260, 16.5], [280, 21.6], [300, 29.7], [320, 37.4], [340, 47.2], [360, 55.7], [380, 66], [400, 68.3], [420, 71.9], [440, 73.4], [460, 67.8], [480, 60.3], [500, 52.1], [520, 40.3], [540, 30.4], [565, 21.1], [600, 11], [633, 6.5], [667, 4], [874, 2]];
/** Light falls off as a sum of exponentials: [strength, reach]. */
const BEAM: Pair[] = [[111, 3.94], [160, 6.64], [49.3, 21.3]];
const CABLE: Pair[] = [[117, 2.31], [96.7, 5.4], [28.7, 15.3]];
/** Soft shadows: x, y, angle, two radii, and how dark. */
const SHADOWS = [[255.8, 332.1, -0.6745, 42.31, 13.27, 0.9734], [259, 380.5, 0.2844, 18.14, 6.493, 1], [316.8, 361.4, -0.3127, 181.5, 57.2, -0.3], [63.29, 431.8, -0.01179, 13.23, 8.112, 0.4978], [247.6, 456.9, -0.329, 41.78, 5.324, 0.5657], [342.1, 438.1, 0.1942, 456.2, 28.49, 0.1602], [198.9, 465.6, -1.01, 9.029, 12.96, 0.7838], [-1825, 367, -3.068, 79280, 25.32, 0.04933], [283, 437, -0.2, 13, 7, 0.36], [188, 353, 0.3, 14, 9, 0.09]] as const;

const away = (x: number, y: number, a: number, b: number, c: number, d: number) => {
  const dx = c - a, dy = d - b;
  const t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - a - t * dx, y - b - t * dy);
};
/** A function of 0 to `end`, looked up instead of worked out for every pixel. */
const table = (end: number, f: (x: number) => number) => {
  const N = 4096;
  const values = Float32Array.from({ length: N + 1 }, (_, i) => f((i / N) * end));
  return (x: number) => (x < end ? values[Math.round((x / end) * N)]! : 0);
};
const falloff = (pairs: Pair[]) => table(130, (d) => pairs.reduce((sum, [a, reach]) => sum + a * Math.exp(-d / reach), 0));

/** Paints the lit floor, from `top` down. In slices, so that scrolling never waits for it. */
async function floor(host: HTMLElement, top: number) {
  const { el, ctx } = canvas(host, 402, 874);
  const { width, height } = el;
  const u = 402 / width;
  const [beam, cable, shade] = [falloff(BEAM), falloff(CABLE), table(16, (m) => Math.exp(-m / 2))];
  const shadows = SHADOWS.map(([x, y, a, rx, ry, k]) => ({ x, y, k, c: Math.cos(a) / rx, s: Math.sin(a) / rx, d: -Math.sin(a) / ry, e: Math.cos(a) / ry }));
  const SLICE = 8;
  let since = performance.now();
  for (let start = 0; start < height; start += SLICE) {
    const image = ctx.createImageData(width, Math.min(SLICE, height - start));
    const pixels = new Uint32Array(image.data.buffer);
    for (let i = 0; i < pixels.length; ) {
      const y = top + (start + i / width + 0.5) * u;
      const k = Math.max(1, FLOOR.findIndex(([at]) => at > y));
      const [[y0, a], [y1, b]] = y > 873 ? [[0, 2], [1, 2]] : [FLOOR[k - 1]!, FLOOR[k]!];
      const base = a! + (b! - a!) * Math.min(1, (y - y0!) / (y1! - y0!));
      const lit = y < 570;
      for (let col = 0; col < width; col++, i++) {
        const x = (col + 0.5) * u;
        let v = base;
        if (lit) {
          v *= 1 - 0.262 * ((x - 210.0) / 200) ** 2;
          for (const o of shadows) {
            const p = x - o.x, q = y - o.y;
            const m = (p * o.c + q * o.s) ** 2 + (p * o.d + q * o.e) ** 2;
            if (m < 16) v *= 1 - o.k * shade(m);
          }
          v += beam(away(x, y, 346.6, -17, 277, 346));
          v += cable(Math.min(away(x, y, 250, 369.9, 96, 417.5), away(x, y, 80.4, 428, 173.4, 474.4), away(x, y, 173.4, 474.4, 197, 466.7)));
          // A little noise keeps the dark gradients from banding
          v += Math.random() - 0.5;
        }
        const level = v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
        pixels[i] = 0xff000000 | (level * 0x010101);
      }
    }
    ctx.putImageData(image, 0, start);
    if (performance.now() - since > 4) {
      await wait(0);
      since = performance.now();
    }
  }
}

/** The Starlink app's home screen, measured from a screenshot at 402 × 874. */
export const screen: Screen = (host) => {
  // The app sets D-DIN a little narrower than it's drawn. A negative x aligns to the right.
  const text = (x: number, y: number, size: number, words: string, cls = '') =>
    `<text transform="translate(${Math.abs(x)} ${y}) scale(.873 1)" font-size="${size}" ${x < 0 ? 'text-anchor="end"' : ''} class="${cls}">${words}</text>`;
  const chevron = (x: number, y: number, h: number, color = '#fff', w = 1.1) => `<path d="M${x} ${y - h}l${h} ${h}l${-h} ${h}" stroke="${color}" stroke-width="${w}"/>`;
  const row = (y: number, name: string, note: string) => text(63.9, y + 13.5, 19.8, name, 'b') + text(64.2, y + 36.8, 15.55, note, 'dim') + chevron(362, y + 19.3, 7);
  // The status bar's room, less a margin
  const top = 28;
  void floor(host, top);
  html(
    host,
    `<svg class="fill sx" viewBox="0 ${top} 402 874" fill="none" stroke-linejoin="round">
    <defs>
      <filter id="sl-soft" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation=".5"/></filter>
      <clipPath id="sl-cut"><path d="M202 325.9L268.5 307.2Q274 305.6 279.6 309.4L359.2 365.7Q364 369.3 356.2 371.8L290.5 393.1Q282.6 395.8 276.5 392.2L197.1 333.8Q191 329.3 198.6 326.9z"/></clipPath>
      <linearGradient id="sl-dish" x1=".3" y1="0" x2=".7" y2="1"><stop stop-color="#f9f9f9"/><stop offset=".5" stop-color="#f8f8f8"/><stop offset="1" stop-color="#f4f4f4"/></linearGradient>
      <linearGradient id="sl-lip" gradientUnits="userSpaceOnUse" x1="272" x2="292" y1="0" y2="0"><stop stop-color="#e8e8e8"/><stop offset="1" stop-color="#d6d6d6"/></linearGradient>
      <linearGradient id="sl-edge"><stop stop-color="#454545"/><stop offset=".12" stop-color="#2c2c2c"/><stop offset=".88" stop-color="#2c2c2c"/><stop offset="1" stop-color="#3c3c3c"/></linearGradient>
      <linearGradient id="sl-pin" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="245" y2="345"><stop stop-color="#404040"/><stop offset=".6" stop-color="#474747"/><stop offset="1" stop-color="#525252"/></linearGradient>
    </defs>
    <path d="M280 394.2Q283 396 288 394.6L357.4 372.2Q361 370.9 361.2 368.8" stroke="#101010" stroke-width="2.2" filter="url(#sl-soft)"/>
    <g clip-path="url(#sl-cut)"><path d="M202 325.9L268.5 307.2Q274 305.6 279.6 309.4L359.2 365.7Q364 369.3 356.2 371.8L290.5 393.1Q282.6 395.8 276.5 392.2L197.1 333.8Q191 329.3 198.6 326.9z" fill="url(#sl-lip)"/><path d="M202 325.9L268.5 307.2Q274 305.6 279.6 309.4L359.2 365.7Q364 369.3 356.2 371.8L290.5 393.1Q282.6 395.8 276.5 392.2L197.1 333.8Q191 329.3 198.6 326.9z" transform="translate(0 -1)" fill="#f1f1f1"/><path d="M202 325.9L268.5 307.2Q274 305.6 279.6 309.4L359.2 365.7Q364 369.3 356.2 371.8L290.5 393.1Q282.6 395.8 276.5 392.2L197.1 333.8Q191 329.3 198.6 326.9z" transform="translate(0 -2)" fill="url(#sl-dish)"/></g>
    <path d="M285.4 302L277.2 344.8" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>

    <path d="M53 362C52.8 358.7 53.7 357.5 57 356.5L85.2 348.6Q88.5 347.7 89.1 350.8L89.6 355L96.7 419.6Q97 422.4 94.4 423.6L65 433.3Q62.3 434.2 61.2 432.7L59.3 428L58.3 422z" fill="#dedede" stroke="#dedede" stroke-width=".4"/><path d="M53.2 362C53 358.8 53.9 357.7 57.2 356.6L85.2 348.6Q88.5 347.7 89.1 350.8L89.6 355L96.7 419.6Q97 422.4 94.4 423.6L65.4 433.3Q63.2 434 62.5 431.5L60 420z" fill="#ebebeb" stroke="#ebebeb" stroke-width=".4"/>
    <g stroke-width=".26"><circle r="1" transform="matrix(7.97 -2.39 0.65 9.64 74.76 387.5)" stroke="#dcdcdc" vector-effect="non-scaling-stroke"/><circle r="1" transform="matrix(6.64 -1.99 0.65 8.08 74.76 389.1)" stroke="#cdcdcd" vector-effect="non-scaling-stroke"/><circle r="1" transform="matrix(5.43 -1.63 0.65 6.32 74.76 387.5)" stroke="#d8d8d8" vector-effect="non-scaling-stroke"/></g><ellipse cx="74.7" cy="387.5" rx=".5" ry=".65" fill="#858585"/>
    <path d="M190 430C189.8 426.4 190.9 425 194.4 423.9L278.6 396.7Q281.1 395.9 281.5 398.4L283.6 439.2Q283.7 441.1 281.4 442L197.3 471Q194.7 471.9 193.5 470.4L192 466.2L191.2 460z" fill="#dfdfdf" stroke="#dfdfdf" stroke-width=".4"/><path d="M191 431C190.8 426.8 191.7 424.8 194.8 423.8L278.6 396.7Q281.1 395.9 281.5 398.4L283.6 439.2Q283.7 441.1 281.4 442L197.6 470.9Q194.9 471.8 194.5 469.4L192.9 456z" fill="#eaeaea" stroke="#eaeaea" stroke-width=".4"/>
    <g stroke-width=".26"><circle r="1" transform="matrix(10.96 -3.55 0.5 13.96 238.4 433.2)" stroke="#d8d8d8" vector-effect="non-scaling-stroke"/><circle r="1" transform="matrix(9.1 -2.95 0.5 11.5 238.4 435.7)" stroke="#c6c6c6" vector-effect="non-scaling-stroke"/><circle r="1" transform="matrix(7.2 -2.33 0.5 9.1 238.4 433.2)" stroke="#d2d2d2" vector-effect="non-scaling-stroke"/></g><ellipse cx="238.5" cy="433.2" rx=".75" ry=".95" fill="#7e7e7e"/><circle cx="238" cy="424.2" r=".45" fill="#bdbdbd"/><circle cx="239.2" cy="446.8" r=".45" fill="#bdbdbd"/>

    <path d="M229.6 245.2v35l-.5 27M69.3 312.2v17l.6 14.8" stroke="url(#sl-pin)" stroke-width=".9"/>

    <circle cx="38" cy="83.9" r="21.6" fill="#1b1b1b" stroke="#3a3a3a" stroke-width=".7"/><path d="M29 81.5h18M29 86.3h18" stroke="#fff" stroke-width="1"/>
    ${text(75.9, 79.8, 19.7, 'Aidan’s Home', 'b')}
    ${text(75.9, 99.8, 15.55, 'Starlink V5', 'b mute')}

    <circle cx="185.9" cy="222.9" r="4" fill="#6dce76"/>${text(194.8, 230.7, 24.9, 'Online', 'b')}${chevron(267.2, 223, 4.7, '#6a6a6a', 0.9)}
    ${text(-114, 275.8, 17.5, 'Aidan’s Home', 'b')}${chevron(122.7, 269.2, 4.7, '#6a6a6a', 0.9)}
    ${text(-114, 296.1, 15.55, '3 devices', 'dim')}

    <rect x="10.4" y="566" width="381.2" height="51" rx="3" fill="#161616" stroke="url(#sl-edge)" stroke-width=".8"/>
    ${text(26.2, 598, 17.4, 'Ask anything', 'faint')}
    <g transform="translate(364 591.5)" fill="#c4c4c4"><path d="M5.7-6.7A8.8 8.8 0 0 0-6.5 5.9L-4.5 4A6 6 0 0 1 3.2-5.1zM-4.9 7.3A8.8 8.8 0 0 0 7.3-4.9L5.1-3.2A6 6 0 0 1-3 5.2z"/><path d="M10.4-9.5Q8.5-4.5-3 3.1Q3-3.5 10.4-9.5zM-10.7 9.7Q-8 8-6.7 3.6L-4 5.2Q-7.5 7-10.7 9.7z"/></g>

    ${row(665.3, 'Starlink', 'Online')}
    ${row(749.2, 'Network', '3 devices and 1 mesh node')}
    ${row(833.1, 'Subscription', 'Residential Max')}
    <g stroke="#fff" stroke-width=".95"><path d="M26 682.2v6.2l7.8 7.7h6.3z"/><path d="M28 767.2q9.1-7.6 18 0M31.2 770.3q5.9-4.7 11.7 0M34.4 773.3q2.7-2.2 5.4 0"/><circle cx="37.1" cy="852" r="9.1"/><ellipse cx="37.1" cy="852" rx="4.5" ry="9.1"/><path d="M37.1 842.9v18.2M28.4 849.2h17.4M28.4 854.9h17.4"/></g>
    <g fill="#fff"><circle cx="37.1" cy="684.8" r=".95"/><circle cx="41.1" cy="680.8" r=".95"/><circle cx="45.1" cy="676.7" r=".95"/></g>
  </svg>`,
  );
};
