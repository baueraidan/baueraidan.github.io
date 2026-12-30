import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { create } from 'fontkit';
import subset from 'subset-font';

/** Which screens use each font. Every other font is the page's own. */
const screens = {
  'Albert Sans': ['grok-voice'],
  Lobster: ['untitled'],
  Roboto: ['rentingway'],
  'Varela Round': ['facefuse', 'word-surge', 'hexel'],
};
/** D-DIN's license reserves the name for the original files. */
const whole = /^D-DIN/;

/** After a build, cuts each font down to the characters and weights the site uses. */
export const trimFonts = () => ({
  name: 'trim-fonts',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const page = ['index.html', '404.html', 'driftway/privacy/index.html', 'driftway/support/index.html']
        .map((name) => readFileSync(new URL(name, dir), 'utf8').replaceAll(/<(script|style)\b[^]*?<\/\1>|<[^>]*>/g, ''))
        .join('');
      const folder = new URL('assets/fonts/', dir);
      let [before, after] = [0, 0];
      for (const name of readdirSync(folder)) {
        const path = fileURLToPath(new URL(name, folder));
        const font = readFileSync(path);
        const { familyName, variationAxes } = create(font);
        if (whole.test(familyName)) continue;
        const used = screens[familyName]?.map((s) => readFileSync(`src/screens/${s}.ts`, 'utf8')).join('') ?? `${page}0123456789`;
        const small = await subset(font, [...new Set(used)].join(''), {
          targetFormat: 'woff2',
          variationAxes: variationAxes.wght && { wght: { min: 400, max: 700 } },
        });
        writeFileSync(path, small);
        before += font.length;
        after += small.length;
      }
      logger.info(`${(before / 1024).toFixed(0)} KB of fonts trimmed to ${(after / 1024).toFixed(0)} KB`);
    },
  },
});
