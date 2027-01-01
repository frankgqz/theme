# NOTES.md — theme working notes

Agent working state for the theme repo — AGENTS.md routes here. Edit
freely, no approval gate. The router holds Frank's standing rules compact;
this file holds the detail, the stories, and the tuning state behind them.

## Project identity
Source of truth for the shared theme. Repo: github.com/frankgqz/theme ·
dev copy: \Code\craft\theme. Consumers: pickleball (curl-sync via
postinstall — Turbopack can't import CSS from git-hosted npm packages)
and gqz (npm package @gqz/theme, lockfile-pinned → update ritual
`npm update @gqz/theme` + push).

## Frank's asks (transcribed)
· "it's not really a law it's the current preference maybe" (2026-12-26) —
 record my calls at their standing: ~ = current preference, not law.
· "there should only be text or bg in the button color, not white and
 black anymore" (2026-12-26) — filled buttons and accent labels pick
 text or bg by contrast; never white/black.
· "oklch conversion for moving in theme repo already pls" (2026-12-26) —
 all color mixing in this repo happens in oklch.
· "let's try changing to these settings for now" (2026-12-27) — the
 secondary-panel fill is tuning state; iterate freely, land what I pick.

## Architecture (tiered palette)
· Tier 1 = 7 primitives per theme in `theme.ts` (`bg, surface, text, muted,
 accent, accent2, sparkle`) — the ONLY typed colors. `make()` derives every
 semantic field (buttons = accent→accent2 gradient, glow from sparkle,
 shadows from bg).
· Tier 2 in `theme.css`: `--c1..--c7` primitives → `--theme-*` semantics
 derived via `color-mix`, incl. `--theme-accent-soft`/`--theme-accent-strong`
 (the -300 / -700 shade family).

## Repo invariants
· Synced files may import only relative siblings or react — a @gqz/theme
 import inside them re-enters the broken Turbopack CSS resolution.
· `theme.css` stays at the repo ROOT (package exports + the raw sync URL
 depend on it).

## Themes & lineage
· Themes (2026-12-25 palette v2; 12-26/27 revisions): wood 🍂 autumn ·
 night 🌙 metal (JetBrains Mono, sharp 6–8px radius) · bubble 🫧 pastel
 (round 20–24px) · cafe 🍵 matcha & pastry (Bellota, 12–16px) ·
 onigiri 🍙 mono (Source Sans 3). Radius is per-theme mood.
· Key lineage: matcha→onsen→resort→hotsprings→cafe (latest rename
 2026-12-27 — was hotsprings, Frank's coin with 🍵). LEGACY maps carry
 the full chain in every copy (matcha/onsen/resort/hotsprings→cafe);
 theme.css keeps alias selectors.

## Secondary-panel fill (tuning state)
· ~ (Frank 2026-12-27, supersedes 12-26 accent+panel): current PREFERENCE,
 not law — `--theme-muted-bg`/`--theme-hover-bg` = hue-borrow from subtext
 (carrier `oklch(from var(--theme-subtext) 100% 0.04 h)`) into panel at
 8%/40% ("let's try changing to these settings for now"). May move;
 dials = carrier C/L + mix %.

## Label law (detail)
· v2 (Frank 2026-12-26): a filled button's label is ALWAYS text or bg —
 argmax contrast against the fill (theme.ts `labelOnFill`, mirrored as
 `--theme-on-accent`). White/black are retired entirely ("there should
 only be text or bg in the button color, not white and black anymore") —
 even a sub-4.5 pick stays on-theme.

## Turbopack fonts (detail)
· VERIFIED 2026-10-12: Turbopack STRIPS external `@import` from bundled CSS
 (pickleball's built bundle had zero trace of fonts.googleapis — every
 theme font silently fell back; Klee One's fallback reads as slanted bold).
 Vite keeps it (gqz was fine). Turbopack consumers must load the same URL
 as a `<link>` in the layout head — pickleball's `app/layout.tsx` does.

## Consumers
· pickleball: curl-sync via postinstall. Any npm install picks theme
 changes up.
· gqz: lockfile-pinned — update ritual `npm update @gqz/theme` + push.
 Verify with `npm run build` there.

## Cookie pattern
· Cookie `gqz-theme` (name stable); values renamed dark→night / sky→bubble
 with legacy mapping in `storage.ts` — keep that pattern when renaming
 again.

## Fonts
· Fonts (current): JetBrains Mono, Fredericka the Great, Klee One, Shantell
 Sans, Libre Franklin — declared as Google Fonts `@import` at the top of
 theme.css (the file channel: theme.ts `googleFontsUrl` = source of truth).
 Font walk (2026-11-24, ink): tried Libre Franklin ("for now" — his pick
 while browsing, replaced same day); CURRENT = Source Sans 3 (Frank's
 pick); direction = closed; swapping = one edit in theme.ts + the URL.
· Font walk (2026-10-12, onsen slot): tried Klee One (Latin built for dense
 kanji — too light at display), Cedarville Cursive (extreme, hard to read),
 Mali 300, The Girl Next Door, Gaegu. CURRENT: Bellota (Frank's pick, warm
 rounded, real cuts 300/400/700).
 Direction: connected script, soft/gentle/warm, generous — not thin, not
 formal. Saved for later (Frank): Sunshiney. Live contenders: Gaegu, Felipa.

## Composition notes
· Accent composition (folded from docs/accent-composition.md, deleted
 2026-12-27 at Frank's call): accent2 must be a DISTINCT THIRD VOICE —
 never alias the text/subtext family. Each accent completes the theme's
 story (autumn leaf, neon orange, candy pink); an accent2 sitting on the
 text hue dissolves the accent into the ground.

## Pending
· -> gqz still uses old theme names — do the rename at its next update
 ritual.
