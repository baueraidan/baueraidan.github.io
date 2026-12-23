/** Fills a phone's screen with one project's interface, and brings it to life. */
export type Screen = (host: HTMLElement) => void;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const rand = (n: number) => Math.floor(Math.random() * n);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

/** Resolves once the element can be seen, so nothing plays to an empty room. */
export const seen = (el: Element) =>
  new Promise<void>((done) => {
    const o = new IntersectionObserver((e) => {
      if (e.at(-1)!.isIntersecting) {
        o.disconnect();
        done();
      }
    });
    o.observe(el);
  });

/** Calls draw every frame, or up to `fps` times a second, while it's on screen; just once if motion is unwelcome. */
export function animate(el: Element, draw: (seconds: number, dt: number) => void, fps = Infinity) {
  let frame = 0;
  let last = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 1000 / fps - 4) return;
    draw(now / 1000, Math.min(0.05, (now - last) / 1000));
    last = now;
  };
  draw(0, 0);
  if (calm) return;
  new IntersectionObserver((e) => {
    cancelAnimationFrame(frame);
    if (e.at(-1)!.isIntersecting) frame = requestAnimationFrame(loop);
  }).observe(el);
}

const NS = 'http://www.w3.org/2000/svg';
export function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) el.setAttribute(k, String(attrs[k]));
  parent?.append(el);
  return el;
}
export function html(host: Element, code: string) {
  host.insertAdjacentHTML('beforeend', code);
}
/** A canvas filling the host, sharp on any screen, in the host's units. */
export function canvas(host: HTMLElement, w: number, h: number) {
  const el = document.createElement('canvas');
  const scale = (320 / w) * Math.min(2, devicePixelRatio || 1);
  el.width = Math.round(w * scale);
  el.height = Math.round(h * scale);
  el.className = 'fill';
  host.append(el);
  const ctx = el.getContext('2d')!;
  ctx.scale(scale, scale);
  return { el, ctx };
}
