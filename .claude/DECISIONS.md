# Decisions

## 2026-12-16 — Hide the page until font and hero photo are ready
**Chose**: Body at `opacity: 0` until Playfair and the hero image are decoded (3 s cap), plus size-matched fallback font.
**Over**: Showing content immediately with `font-display: swap`.
**Because**: The user found the visible font swap and photo pop-in jarring; on a small site the wait is a few hundred ms.

## 2026-12-16 — Block zoom on mobile
**Chose**: `user-scalable=no` plus cancelling iOS gesture events.
**Over**: Leaving zoom enabled (better for accessibility).
**Because**: The user explicitly wanted to stop accidental zooming while scrolling. Revisit if accessibility complaints arise.

## 2026-12-16 — Footer year filled in by the browser
**Chose**: Build-time year in HTML, replaced with `new Date().getFullYear()` by a tiny script.
**Over**: Build-time only.
**Because**: The site is rebuilt rarely; the year should change on 1 January without a deploy.

## 2026-12-16 — Deeper rose gold for white text
**Chose**: New token `--color-highlight-strong: #95684f` (4.8:1 with white).
**Over**: Using `--color-highlight` `#a9795f` (3.76:1, below WCAG AA for small text).
**Because**: Keeps the brand colour elsewhere while making white-on-rose-gold readable.
