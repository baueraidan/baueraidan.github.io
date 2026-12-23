import { calm, html, seen, wait, type Screen } from './util';

// Two photos in, one face out, switching between female and male.
export const screen: Screen = (host) => {
  const card = (x: number, emoji: string, name: string) => `<div class="ff-card" style="left:${x}px" data-card="${name}"><span>${emoji}</span>${name}</div>`;
  const label = (x: number, text: string) => `<p class="ff-label" style="left:${x}px">${text}</p>`;
  const photo = (name: string) => `background-image:url(/screens/face-${name}.avif)`;
  html(
    host,
    `<i class="ff-thumb" style="left:34px;${photo('a')}"></i><i class="ff-thumb" style="left:252px;${photo('b')}"></i>
     <svg class="ff-plus" viewBox="0 0 20 20"><path d="M10 0v20M0 10h20" stroke="#111" stroke-width="2.2"/></svg>
     <i class="ff-face" style="${photo('female')}"></i><i class="ff-face" data-top style="${photo('male')}"></i>
     ${label(34, 'Gender')}${label(304, 'Age')}
     ${card(22, '👩', 'Female')}${card(147, '👨', 'Male')}${card(294, '👶', 'Younger')}${card(418, '🧓', '')}`,
  );
  const top = host.querySelector<HTMLElement>('[data-top]')!;
  const pick = (male: boolean) => {
    top.style.opacity = male ? '1' : '0';
    host.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => c.classList.toggle('on', c.dataset.card === (male ? 'Male' : 'Female')));
  };
  pick(true);
  if (calm) return;
  (async () => {
    for (let male = false; ; male = !male) {
      await wait(2600);
      await seen(host);
      pick(male);
    }
  })();
};
