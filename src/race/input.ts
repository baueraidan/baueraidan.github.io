import type { Controls } from './game';

const KEYS: Record<string, 'left' | 'right' | 'start'> = {
  ArrowLeft: 'left', ArrowRight: 'right', KeyA: 'left', KeyD: 'right', ArrowUp: 'start', Space: 'start', Enter: 'start',
};

type Heard = {
  /** Any touch or key, before anything else is told. */
  press: () => void;
  touch: () => void;
  /** CSS pixels across since the last. */
  drag: (by: number) => void;
};

/** Drags anywhere on `target`, from wherever the thumb lands, and keys. Keeps `controls` up to date. */
export function listen(target: HTMLElement, controls: Controls, heard: Heard) {
  let finger: number | null = null;
  let x = 0;

  target.addEventListener('pointerdown', (e) => {
    if (finger !== null) return;
    finger = e.pointerId;
    try {
      target.setPointerCapture(finger);
    } catch {} // it may already have lifted
    x = e.clientX;
    heard.press();
    controls.thumb = true;
    heard.touch();
  });
  target.addEventListener('pointermove', (e) => {
    if (e.pointerId !== finger) return;
    heard.drag(e.clientX - x);
    x = e.clientX;
  });
  const lift = (e: PointerEvent) => {
    if (e.pointerId !== finger) return;
    finger = null;
    controls.thumb = false;
  };
  target.addEventListener('pointerup', lift);
  target.addEventListener('pointercancel', lift);
  // Older Safari scrolls and zooms regardless of touch-action.
  target.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  addEventListener('keydown', (e) => {
    const key = KEYS[e.code];
    if (!key || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    if (e.repeat) return;
    heard.press();
    if (key !== 'start') controls[key] = true;
  });
  addEventListener('keyup', (e) => {
    const key = KEYS[e.code];
    if (key === 'left' || key === 'right') controls[key] = false;
  });
  addEventListener('blur', () => {
    finger = null;
    controls.left = controls.right = controls.thumb = false;
  });
}
