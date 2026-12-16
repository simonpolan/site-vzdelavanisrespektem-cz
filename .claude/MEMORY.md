# Project memory — vzdelavanisrespektem.cz

Personal site of Lucie Polanová's education project (home schooling, tutoring, project days).
Czech-only content. Live at https://vzdelavanisrespektem.cz/ (GitHub Pages, repo `simonpolan/site-vzdelavanisrespektem-cz`, public).

## Stack and deploy

- Astro 7 static site, no UI framework, no client-side JS beyond small inline scripts.
- Font: `@fontsource-variable/playfair-display` for headings (needs latin + latin-ext subsets for Czech); body uses system sans.
- `.github/workflows/deploy.yml` builds and deploys every push to `main`.
- Build must work both at the custom domain (`--site https://vzdelavanisrespektem.cz --base /`) and in the GitHub subfolder
  (`--site https://simonpolan.github.io --base /site-vzdelavanisrespektem-cz/`). Internal links are therefore relative,
  built with `getRootPath()` in `src/paths.ts`; only `/_astro/` asset URLs are absolute.
- `trailingSlash: 'always'`.

## Layout of the code

- `src/site.ts` — site name, author, `CONTACT` (email, phone, Facebook group, Reenio booking URL), `NAVIGATION`.
- `src/content.config.ts` — collections `sluzby` (services: title, order, summary, price, icon, tint, featured, place, audience, primary/secondary buttons) and `dotazy` (FAQ).
- `src/content/sluzby/*.md`, `src/content/dotazy/*.md` — the copy. Original WordPress copy is archived in `docs/obsah-stareho-webu.md`.
- `src/pages/index.astro` — one-page home: hero, quote, O mně, Služby cards, FAQ, Kontakt.
- `src/pages/sluzby/[slug].astro` — service detail pages.
- `src/components/` — `Header` (popover burger menu on mobile), `Footer` (logo + round icon links, year filled in by JS), `Icon` (inline SVG map), `Doodle` (rose-gold decorations).
- `src/layouts/Layout.astro` — head, font preloads, hide-until-ready script, zoom blocking.
- `src/styles/global.css` — tokens: pastel `--tint-*`, `--color-highlight` rose gold `#a9795f`, `--color-highlight-strong` `#95684f` (use when white text sits on it), size-matched `Playfair Fallback` faces.

## Conventions

- Mobile-first CSS, logical properties, BEM-ish class names, no `!important`; all motion inside `@media (prefers-reduced-motion: no-preference)`.
- Hover feedback must not move elements (user found lifting cards jumpy): use shadow, tint, halo, or motion inside a clipped circle.
- Contact details appear once (Kontakt section + footer icons); elsewhere use verbs ("Napište mi", "Zavolejte") linking to mailto/tel.
- Pushes to `main` only when the user explicitly says so.

## Known pitfalls

- Astro scoped styles don't reach SVGs rendered by child components: spread `...attrs` onto the child root or use `:global()`.
- `<script is:inline>` content must be plain JS — wrapping it in `{`...`}` turns it into inert text (this silently disabled the load script once).
- iOS (all browsers are WebKit) ignores `user-scalable=no`; pinch zoom is blocked by cancelling `gesture*` events.
- Testing on the phone: `site-build-lan` in `.claude/launch.json` serves the existing `dist` on port 4322 — rebuild first. The in-app browser may serve a cached page; add a query string to force reload.
- The old WordPress site is reachable at a Wedos internal URL (see user auto-memory).

## Active work areas

- Redesign (playful pastel cards, doodles, burger menu, load-shift fix) shipped 2026-12-16 in `6340f36` and `e3703d5`.
- `src/assets/services/*.webp` (old tile images) are unused but kept for reference.
