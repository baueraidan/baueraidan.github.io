import type { Screen } from './util';

const screens = import.meta.glob<{ screen: Screen }>(['./*.ts', '!./index.ts', '!./util.ts', '!./shader.ts']);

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
