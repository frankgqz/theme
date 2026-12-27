# AGENTS.md — theme (gqz family design system)

Source of truth for the shared theme. Repo: github.com/frankgqz/theme ·
dev copy: \Code\craft\theme.

- LOAD `NOTES.md` (this folder) now, if not already loaded — BEFORE ACTING
  on anything in this repo. It holds working state: consumer mechanics,
  cookie pattern, font walks, composition notes, pending tasks. Nothing
  below repeats it.

## Law (! = standing) & preferences (~ = provisional)

- ! Tier 1 = 7 primitives per theme in `theme.ts` (`bg, surface, text, muted,
  accent, accent2, sparkle`) — the ONLY typed colors. `make()` derives every
  semantic field (buttons = accent→accent2 gradient, glow from sparkle,
  shadows from bg).
- ! Tier 2 in `theme.css`: `--c1..--c7` primitives → `--theme-*` semantics
  derived via `color-mix`, incl. `--theme-accent-soft`/`--theme-accent-strong`
  (the -300 / -700 shade family).
- ! Themes (2026-12-25 palette v2; 12-26/27 revisions): wood 🍂 autumn ·
  night 🌙 metal (JetBrains Mono, sharp 6–8px radius) · bubble 🫧 pastel
  (round 20–24px) · cafe 🍵 matcha & pastry (Bellota, 12–16px) ·
  onigiri 🍙 mono (Source Sans 3). Radius is per-theme mood.
  Key lineage: matcha→onsen→resort→hotsprings→cafe (latest rename
  2026-12-27 — was hotsprings, Frank's coin with 🍵). LEGACY maps carry
  the full chain in every copy (matcha/onsen/resort/hotsprings→cafe);
  theme.css keeps alias selectors.
- ~ Secondary-panel fill (Frank 2026-12-27, supersedes 12-26 accent+panel):
  current PREFERENCE, not law — `--theme-muted-bg`/`--theme-hover-bg` =
  hue-borrow from subtext (carrier `oklch(from var(--theme-subtext) 100%
  0.075 h)`) into panel at 12%/30% ("let's try changing to these settings
  for now"). May move; dials = carrier C/L + mix %.
- ! Label law v2 (Frank 2026-12-26): a filled button's label is ALWAYS
  text or bg — argmax contrast against the fill (theme.ts `labelOnFill`,
  mirrored as `--theme-on-accent`). White/black are retired entirely
  ("there should only be text or bg in the button color, not white and
  black anymore") — even a sub-4.5 pick stays on-theme.
- ! VERIFIED 2026-10-12: Turbopack STRIPS external `@import` from bundled
  CSS (pickleball's built bundle had zero trace of fonts.googleapis — every
  theme font silently fell back; Klee One's fallback reads as slanted bold).
  Vite keeps it (gqz was fine). Turbopack consumers must load the same URL
  as a `<link>` in the layout head — pickleball's `app/layout.tsx` does.
- ! Synced files may import only relative siblings or react — a `@gqz/theme`
  import inside them re-enters the broken Turbopack CSS resolution.
- ! `theme.css` stays at the repo ROOT (package exports + the raw sync URL
  depend on it).
