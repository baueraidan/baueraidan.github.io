# aidanbauer.me

Astro, static output, no UI framework.

- `npm run dev`: http://localhost:4321
- `npm run build`: type-check, build to `dist/`, then build Driftway and add it. `npm run preview` shows all of it
- `npm run deploy`: build, then publish `dist/` to the `gh-pages` branch, which GitHub Pages serves

Driftway, the game at `/driftway`, has its own private repository, `racer`, which has to be in a folder next to this one: see `game.mjs`.
To put a change to it online, commit it there and deploy here.

| To change | Edit |
| --- | --- |
| Projects, dates, copy | `src/data/projects.ts` |
| The sky, and the 404 in it | `src/scripts/sunset.ts` |
| Colors, spacing, grid | `src/styles/global.css` |
| Wordmark shape / motion | `src/lib/wordmark.ts` / `src/components/Wordmark.astro` |
| Projects' screens / their size | `src/screens/` / `src/components/Phone.astro` |
| Fonts, and which screens use them | `astro.config.mjs` / `fonts.build.mjs` |
| Title, description, search and sharing tags | `src/layouts/Base.astro` |
| Driftway's privacy and support pages, and the address on them | `src/pages/driftway/`, `src/data/contact.ts` |
