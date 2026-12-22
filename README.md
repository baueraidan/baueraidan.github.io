# aidanbauer.me

Astro, static output, no UI framework.

- `npm run dev`: http://localhost:4321
- `npm run build`: type-check, then build to `dist/`
- `npm run deploy`: build, then publish `dist/` to the `gh-pages` branch, which GitHub Pages serves

| To change | Edit |
| --- | --- |
| Projects, dates, copy | `src/data/projects.ts` |
| Colors, spacing, grid | `src/styles/global.css` |
| Wordmark shape / motion | `src/lib/wordmark.ts` / `src/components/Wordmark.astro` |
| Projects' screens / their size | `src/screens/` / `src/components/Phone.astro` |
| Title, description, search and sharing tags | `src/layouts/Base.astro` |
