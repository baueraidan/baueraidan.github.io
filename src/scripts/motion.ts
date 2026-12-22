import { digitWidth } from '../lib/digits';
import { path } from '../lib/waves';

/** Scroll-driven state. All of the actual motion lives in CSS transitions. */
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;

const root = document.documentElement;
const themeColor = document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!;
const marks = document.querySelectorAll('[data-wordmark]');
const logo = $('[data-header] [data-wordmark]');
const sky = $('[data-sky]');
const rail = $('[data-rail]');
const sections = [...document.querySelectorAll<HTMLElement>('[data-project]')];

function setDate(el: Element, { start, end }: DOMStringMap) {
  const roll = (which: string, year: string) =>
    el.querySelectorAll<HTMLElement>(`[data-year="${which}"] .cell`).forEach((cell, i) => {
      cell.style.setProperty('--d', year[i]!);
      cell.style.setProperty('--w', digitWidth(year[i]!));
    });
  roll('start', start!);
  if (end && end !== 'Present') roll('end', end);
  el.querySelector<HTMLElement>('[data-rolling]')!.dataset.mode = !end
    ? 'none'
    : end === 'Present'
      ? 'present'
      : 'year';
}

/** The section at a viewport height, counting its wave as already part of it. */
const sectionAt = (y: number) =>
  sections.findLast((s) => s.getBoundingClientRect().top - 24 <= y);

let shown = sections[0]!;

function update() {
  queued = false;
  // The logo spells itself out once the wave has cleared it and it's on white.
  const open = sky.getBoundingClientRect().bottom <= logo.getBoundingClientRect().top;
  marks.forEach((mark) => mark.toggleAttribute('data-open', open));

  // What shows past the ends of the page, and in the browser's own bar, follows
  // along: the sky's colour up here, the page's further down.
  if (root.hasAttribute('data-past-sky') !== open) {
    root.toggleAttribute('data-past-sky', open);
    themeColor.content = open ? '#ffffff' : getComputedStyle(root).getPropertyValue('--dusk').trim();
  }

  // The date belongs to whichever section is behind it, so it changes as the
  // wave passes through.
  if (!rail.offsetParent) return;
  const box = rail.getBoundingClientRect();
  const y = box.top + box.height / 2;
  const current = sectionAt(y) ?? sections[0]!;
  if (current !== shown) setDate(rail, (shown = current).dataset);
}

let queued = false;
const queue = () => {
  if (!queued) requestAnimationFrame(update);
  queued = true;
};
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
update();

// Narrow screens have no rail. Each date sits above its title instead, and
// rolls over from the previous project's date as it comes into view.
const onEnter = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      setDate(target, target.closest<HTMLElement>('[data-project]')!.dataset);
      onEnter.unobserve(target);
    }
  },
  { rootMargin: '0px 0px -18% 0px' },
);
sections.forEach((section, i) => {
  const date = section.querySelector('.inline-date')!;
  if (i > 0 && section.getBoundingClientRect().top > innerHeight) {
    setDate(date, sections[i - 1]!.dataset);
  }
  onEnter.observe(date);
});

// The heart beats, once, when it's first seen.
const heart = document.querySelector('[data-heart]')!;
new IntersectionObserver(
  ([entry], observer) => {
    if (!entry!.isIntersecting) return;
    heart.toggleAttribute('data-beat', true);
    observer.disconnect();
  },
  { threshold: 1 },
).observe(heart);

// The waves sway a little as the page is scrolled, then settle, like something
// floating. One loosely damped spring moves them all; neighbours lean opposite ways.
const waves = [...document.querySelectorAll<SVGPathElement>('[data-wave]')];
const onScreen = new Set<Element>();
const nearby = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) onScreen.add(target);
    else onScreen.delete(target);
  }
});
[...waves, sky].forEach((el) => nearby.observe(el));

const calm = matchMedia('(prefers-reduced-motion: reduce)');
let swell = 0;
let speed = 0;
let push = 0;
let scrolled = scrollY;
let then = 0;

function sway(now: number) {
  const dt = Math.min((now - then) / 1000, 1 / 30) || 1 / 60;
  then = now;
  const pace = (scrollY - scrolled) / dt;
  scrolled = scrollY;
  // Full lean at a brisk 2400 pixels a second. Smoothed, as wheels move in steps.
  push += (Math.max(-1, Math.min(1, pace / 2400)) - push) * Math.min(1, dt * 12);
  speed += ((push - swell) * 26 - speed * 3.6) * dt;
  swell += speed * dt;
  const resting = Math.abs(swell) + Math.abs(speed) + Math.abs(push) < 0.004;
  if (resting) swell = speed = push = 0;

  if (onScreen.has(sky)) sky.style.setProperty('--swell', swell.toFixed(4));
  for (const wave of waves) {
    const index = Number(wave.dataset.wave);
    if (onScreen.has(wave)) wave.setAttribute('d', path(index, index % 2 ? -swell : swell));
  }
  swaying = !resting;
  if (swaying) requestAnimationFrame(sway);
}
let swaying = false;
addEventListener(
  'scroll',
  () => {
    if (swaying || calm.matches) return;
    swaying = true;
    then = performance.now();
    requestAnimationFrame(sway);
  },
  { passive: true },
);
