import { readFile, writeFile } from 'node:fs/promises';

/** The race's page starts with a tiny script, which asks for the game. Named in the page as well, the game is on its way
 * at once and not two round trips later, which counts on a phone. */
export const earlyRace = () => ({
  name: 'early-race',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      for (const page of ['one-more-run', 'race']) {
        const at = new URL(`${page}/index.html`, dir);
        const html = await readFile(at, 'utf8');
        const start = html.match(/<script type="module" src="\/([^"]+)"/)?.[1];
        const code = start && (await readFile(new URL(start, dir), 'utf8'));
        const files = code ? [...new Set([...code.matchAll(/["'`]\.\/([\w.-]+\.js)/g)].map((m) => m[1]))] : [];
        if (!files.some((f) => f.startsWith('main'))) throw new Error(`Couldn't find the game in ${page}`);
        await writeFile(at, html.replace('</head>', `${files.map((f) => `<link rel="modulepreload" href="/assets/${f}">`).join('')}</head>`));
        logger.info(`${page}: ${files.join(', ')}`);
      }
    },
  },
});
