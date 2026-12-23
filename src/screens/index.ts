import type { Screen } from './util';

const screens = import.meta.glob<{ screen: Screen }>(['./*.ts', '!./index.ts', '!./util.ts', '!./shader.ts']);

// Shrinks each from the size it was drawn at to its phone's. (CSS alone can divide lengths
// with tan(atan2()), but Safari up to at least 26.0 gets that wrong with container units.)
const fit = new ResizeObserver((entries) => {
  for (const { target, contentRect } of entries) {
    const el = target.firstElementChild as HTMLElement;
    el.style.setProperty('--fit', String(contentRect.width / Number(el.style.getPropertyValue('--w'))));
  }
});
document.querySelectorAll('[data-screen]').forEach((el) => fit.observe(el.parentElement!));

// Each loads and starts when it's first scrolled near, so the page opens quickly.
const near = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      near.unobserve(target);
      const el = target as HTMLElement;
      screens[`./${el.dataset.screen}.ts`]!().then(({ screen }) => screen(el));
    }
  },
  { rootMargin: '600px' },
);
document.querySelectorAll('[data-screen]').forEach((el) => near.observe(el));
