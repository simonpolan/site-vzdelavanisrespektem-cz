# Solution map

## Text and photo shift on page load (iOS) — 2026-12-16
**Problem**: On iPhones the page appeared in a fallback font and then jumped when Playfair and the hero photo arrived.
**Root cause**: Three layers. (1) The hide-until-ready inline script was wrapped in `{`...`}` inside `<script is:inline>`, so Astro emitted it as text and it never ran. (2) WebKit can reach DOMContentLoaded before the stylesheet declaring `@font-face` has loaded, and `document.fonts.load()` for an unknown family resolves immediately. (3) Georgia fallback has different metrics from Playfair.
**Solution**: Plain JS inside `<script is:inline>`; wait for every `link[rel=stylesheet]` (`.sheet` or `load` event), then `document.fonts.load(...)`, plus `img[data-wait-for].decode()`, then remove `.is-waiting` (body `opacity: 0`); 3 s fallback. Preload both woff2 subsets. Add `Playfair Fallback` `@font-face` on `local('Georgia…')` with `size-adjust` / `ascent-override` / `descent-override` measured via canvas text widths.
**Files affected**: `src/layouts/Layout.astro`, `src/styles/global.css`
**Reuse hint**: When a load fix "doesn't work", first confirm the script runs at all (temporary `?debug` log of timings shown on the page is a quick way to debug on a phone).

## Child component SVGs ignore parent styles — 2026-12-16
**Problem**: Icons and doodles rendered huge; squiggle animation did nothing.
**Root cause**: Astro scoped CSS adds `data-astro-cid-*` only to elements in the same component.
**Solution**: Child components spread `...attrs` onto their root `<svg>`; parent selectors into SVG internals use `:global(path)`.
**Files affected**: `src/components/Icon.astro`, `src/components/Doodle.astro`, `src/pages/index.astro`
**Reuse hint**: Any styled child component in Astro.

## Card arrow showed default cursor and was not clickable — 2026-12-16
**Problem**: The round arrow on service cards didn't show the pointer cursor.
**Root cause**: The arrow sat above the stretched-link `::after` overlay.
**Solution**: `z-index: 1` on `.card__link::after`. Arrow is now an SVG icon (text `→` was small and off-centre).
**Files affected**: `src/pages/index.astro`

## Pinch zoom still possible on iOS — 2026-12-16
**Problem**: `user-scalable=no` and `touch-action: manipulation` didn't stop pinch zoom in iOS Firefox.
**Root cause**: WebKit ignores `user-scalable=no` for accessibility.
**Solution**: Cancel `gesturestart`/`gesturechange`/`gestureend` with `{ passive: false }` listeners in `Layout.astro`.
**Files affected**: `src/layouts/Layout.astro`, `src/styles/global.css`
