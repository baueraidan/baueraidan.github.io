import { calm, html, seen, wait, type Screen } from './util';

const board = ['.H.S.', 'ASICO', '.H.A.', 'SMBOL', '.Y.L.'];
/** Each word, and where its letters are: row, then column. */
const words = [
  ['social', ['03', '14', '13', '12', '23', '34']],
  ['hash', ['01', '10', '11', '21']],
  ['symbol', ['30', '41', '31', '32', '33', '43']],
] as const;

// Spells the level's words, clearing their letters.
export const screen: Screen = (host) => {
  const tiles = board.flatMap((row, r) => [...row].map((l, c) => (l === '.' ? '' : `<s style="--r:${r};--c:${c}"></s><b data-at="${r}${c}" style="--r:${r};--c:${c}">${l}</b>`)));
  html(host, `<p class="ws-word"></p><div class="ws-board">${tiles.join('')}</div>`);
  const word = host.querySelector<HTMLElement>('.ws-word')!;
  const tile = (at: string) => host.querySelector(`[data-at="${at}"]`)!;
  if (calm) return;
  (async () => {
    for (;;) {
      await wait(1200);
      for (const [name, ats] of words) {
        await seen(host);
        for (const [i, at] of ats.entries()) {
          tile(at).classList.add('on');
          word.textContent = name.slice(0, i + 1);
          await wait(130);
        }
        await wait(260);
        ats.forEach((at) => tile(at).classList.add('gone'));
        await wait(300);
        word.classList.add('done');
        await wait(300);
        word.textContent = '';
        word.classList.remove('done');
        await wait(350);
      }
      await wait(500);
      host.querySelectorAll('b').forEach((b) => b.classList.remove('on', 'gone'));
    }
  })();
};
