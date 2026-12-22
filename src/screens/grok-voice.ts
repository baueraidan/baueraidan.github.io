import { animate, calm, html, type Screen } from './util';

/** A bubble or button with Apple's drawn-out corners. */
const smooth = (x0: number, y0: number, x1: number, y1: number, r: number) => {
  const e = Math.min(r * 1.3, (x1 - x0) / 2);
  const [a, b] = [e * 0.38, r * 0.42];
  return `M${x0 + e} ${y0}H${x1 - e}C${x1 - a} ${y0} ${x1} ${y0 + b} ${x1} ${y0 + r}V${y1 - r}C${x1} ${y1 - b} ${x1 - a} ${y1} ${x1 - e} ${y1}H${x0 + e}C${x0 + a} ${y1} ${x0} ${y1 - b} ${x0} ${y1 - r}V${y0 + r}C${x0} ${y0 + b} ${x0 + a} ${y0} ${x0 + e} ${y0}z`;
};

type V3 = [number, number, number];
const unit = (v: V3): V3 => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};
/** Two eyes on a ball that looks toward (mx, my), its head tilted. */
function eyes(mx: number, my: number, tilt: number, w: number, h: number) {
  const m: V3 = [mx, my, Math.sqrt(Math.max(0.05, 1 - mx * mx - my * my))];
  const u = unit([1 - m[0] * mx, -m[1] * mx, -m[2] * mx]);
  const v: V3 = [m[1] * u[2] - m[2] * u[1], m[2] * u[0] - m[0] * u[2], m[0] * u[1] - m[1] * u[0]];
  const down = v[1] > 0 ? 1 : -1;
  const [c, s] = [Math.cos(tilt), Math.sin(tilt)];
  const across = u.map((k, i) => k * c + v[i]! * down * s) as V3;
  const along = u.map((k, i) => -k * s + v[i]! * down * c) as V3;
  const r = Math.min(w, h);
  return [-0.31, 0.31]
    .map((side) => {
      const points = Array.from({ length: 28 }, (_, i) => {
        const t = (i / 28) * Math.PI * 2;
        const a = side + Math.cos(t) * r + Math.sign(Math.cos(t)) * (w - r);
        const b = Math.sin(t) * r + Math.sign(Math.sin(t)) * (h - r);
        const p = unit(m.map((k, j) => k + across[j]! * Math.tan(a) + along[j]! * b) as V3);
        return `${p[0].toFixed(3)} ${p[1].toFixed(3)}`;
      });
      return `M${points.join('L')}z`;
    })
    .join('');
}

// Heights of the bars, as the screenshot caught them
const BARS = [17.3, 23.3, 19.3, 18, 16.7, 9.3, 12, 10, 2, 10.7, 12, 6.7, 6, 12, 14, 14.7, 10.7, 10, 16.7, 13.3];
// Where each face looks: toward x, toward y, head tilt. The first is the screenshot's.
const LOOKS = [
  [[0.26, -0.46, -0.5], [-0.2, -0.3, 0.12], [0.05, 0.1, 0], [0.42, -0.12, -0.12]],
  [[0.25, -0.48, -0.38], [0, -0.05, 0], [-0.3, -0.2, 0.2], [0.3, 0.12, -0.1]],
  [[-0.28, 0.23, 0.58], [0.28, -0.32, -0.4], [-0.3, -0.3, 0.3]],
] as const;

// What was said, one message each: who, how wide the bubble is, and its lines
const CHAT = [
  ['bot', 326, 'Hey Aidan! What are you shopping', 'for today?'],
  ['me', 212, 'A carry-on under $200'],
  ['bot', 236, 'Got it. Lighter or roomier?'],
  ['me', 86, 'Lighter'],
  ['bot', 326, 'The lightest is 5 pounds and $165.', 'Should I order it in navy?'],
  ['me', 114, 'Yes please'],
] as const;

/** Grok's voice chat, measured from a screenshot at 402 × 874. */
export const screen: Screen = (host) => {
  const text = (x: number, y: number, size: number, width: number, words: string, cls = '') =>
    `<text x="${x}" y="${y}" font-size="${size}" textLength="${width}" lengthAdjust="spacingAndGlyphs" class="${cls}">${words}</text>`;
  const glass = (d: string, fill: string) => `<path d="${d}" fill="${fill}" stroke="url(#gv-rim)" stroke-width=".8"/>`;
  const face = (x: number, y: number, r: number) => `<g transform="translate(${x} ${y}) scale(${r})"><circle r="1" fill="#fff"/><path data-eyes fill="#141414"/></g>`;
  const gear = Array.from({ length: 73 }, (_, i) => {
    const t = (i / 72) * Math.PI * 2;
    const r = 7.15 + 0.95 * Math.tanh(1.9 * Math.cos(6 * t));
    return `${(238.1 + Math.sin(t) * r).toFixed(2)} ${(202 - Math.cos(t) * r).toFixed(2)}`;
  }).join('L');
  let y = 384.3;
  const chat = CHAT.map(([who, width, ...lines]) => {
    const [left, height] = [who === 'me' ? 386 - width : 16, 16 + 24 * lines.length];
    const bubble = `<path d="${smooth(left, y, left + width, y + height, lines.length > 1 ? 22 : 20)}" fill="${who === 'me' ? '#5c5c5c' : '#202020'}"/>`;
    const words = lines.map((line, i) => `<text x="${left + 14.7}" y="${(y + 26.1 + i * 24).toFixed(1)}" font-size="17.2">${line}</text>`).join('');
    y += height + 12;
    return bubble + words;
  }).join('');
  // With no status bar above it, the header moves up. The chat stays at the foot of the screen.
  html(
    host,
    `<svg class="fill gv" viewBox="0 0 402 874" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="gv-rim" x2="1" y2="1"><stop stop-color="#565656"/><stop offset=".5" stop-color="#303030"/><stop offset="1" stop-color="#505050"/></linearGradient>
      <linearGradient id="gv-think" gradientUnits="userSpaceOnUse" x1="-60" x2="60" y1="0" y2="0"><stop stop-color="#a0a0a0"/><stop offset=".5" stop-color="#f4f4f4"/><stop offset="1" stop-color="#a0a0a0"/></linearGradient>
    </defs>
    <rect width="402" height="874" fill="#141414"/>
    <g transform="translate(0 -28)">
      <circle cx="38" cy="84" r="21.6" fill="#212121" stroke="url(#gv-rim)" stroke-width=".8"/><path d="M30 80.3h15.7M30 88h15.7" stroke="#fff" stroke-width="2"/>
      ${glass(smooth(131.5, 110.4, 270.5, 147.6, 18.6), '#181818')}
      ${face(201, 89, 25.7)}
      ${text(145.5, 135.3, 17.2, 111, 'Shopping Bot', 'b')}

      ${glass(smooth(18.4, 164.4, 383.6, 239.6, 37.6), '#212121')}
      ${face(55.8, 201.8, 16.5)}
      <g fill="#fff">${BARS.map((h, i) => `<rect data-bar x="${(82.3 + i * 6).toFixed(1)}" y="${202 - h / 2}" width="3" height="${h}" rx="1.5"/>`).join('')}</g>
      <g stroke="#fff" stroke-width="1.45"><path d="M${gear}z"/><circle cx="238.1" cy="202" r="2.75"/><rect x="290.1" y="194.3" width="3.9" height="9.7" rx="1.95"/><path d="M286.5 200.4v1.2a5.55 5.55 0 0 0 11.1 0v-1.2M292.05 207.3v2.7"/></g>
      <circle cx="346" cy="202" r="22" fill="#e5484d"/><path d="M337.3 203.2C337.3 198.7 341.5 196.9 346 196.9S354.8 198.7 354.8 203.2V205.5Q354.8 207.2 353.1 206.9L349.6 206.1Q348.4 205.8 348.4 204.6V202Q346 201.4 343.7 202V204.6Q343.7 205.8 342.5 206.1L339 206.9Q337.3 207.2 337.3 205.5z" fill="#fff"/>
      <rect x="177" y="232" width="48" height="3" rx="1.5" fill="#5e5e5e"/>
    </g>

    <text x="201" y="364.2" font-size="13.2" text-anchor="middle" class="faint">Today 1:52 PM</text>
    ${chat}
    ${face(35.8, 758.7, 12.6)}${text(62.6, 765, 17.2, 146, 'Placing your order', 'think')}

    ${glass(smooth(30.4, 794.4, 371.6, 843.6, 24.6), '#191919')}
    <circle cx="55" cy="819" r="17" fill="#2c2c2e"/><path d="M48.2 819h13.6M55 812.2v13.6" stroke="#cbc7d1" stroke-width="1.3"/>
    ${text(80, 823.6, 17.2, 140, 'Ask Shopping Bot', 'dim')}
  </svg>`,
  );

  const faces = [...host.querySelectorAll<SVGPathElement>('[data-eyes]')];
  const bars = [...host.querySelectorAll<SVGRectElement>('[data-bar]')];
  const shine = host.querySelector('#gv-think')!;
  // Each face's eyes: half their width, half their height
  const size = [[0.125, 0.3], [0.27, 0.2], [0.16, 0.4]] as const;
  const mind = LOOKS.map((looks, i) => ({ look: 0, now: [...looks[0]] as number[], next: 2.4 + i * 0.9, blink: 3 + i * 1.7 }));
  const height = [...BARS];
  let clock = 0;
  animate(host, (_, dt) => {
    clock += dt;
    faces.forEach((path, i) => {
      const m = mind[i]!;
      if (clock > m.next) {
        m.look = (m.look + 1) % LOOKS[i]!.length;
        m.next = clock + 1.4 + Math.random() * 2.2;
      }
      const to = LOOKS[i]![m.look]!;
      m.now.forEach((v, k) => (m.now[k] = v + (to[k]! - v) * (1 - Math.exp(-dt * 9))));
      if (clock > m.blink + 0.24) m.blink = clock + 2 + Math.random() * 3.5;
      const lid = clock > m.blink ? Math.abs(Math.cos(((clock - m.blink) / 0.24) * Math.PI)) : 1;
      const [w, h] = size[i]!;
      path.setAttribute('d', eyes(m.now[0]!, m.now[1]!, m.now[2]!, w, Math.max(0.035, h * lid)));
    });
    if (calm || !dt) return;
    // Speech comes in phrases, with a breath between them
    const phrase = Math.min(1, Math.max(0, 1.6 * Math.sin(clock * 1.15 + 0.9) + 1.25));
    bars.forEach((bar, i) => {
      const wave = Math.abs(Math.sin(clock * 6.1 + i * 0.83) * 0.6 + Math.sin(clock * 3.7 - i * 1.31) * 0.4);
      height[i]! += (2.6 + phrase * wave * 25 - height[i]!) * (1 - Math.exp(-dt * 14));
      bar.setAttribute('height', height[i]!.toFixed(2));
      bar.setAttribute('y', (202 - height[i]! / 2).toFixed(2));
    });
    shine.setAttribute('gradientTransform', `translate(${(20 + ((clock * 130) % 330)).toFixed(1)} 0)`);
  });
};
