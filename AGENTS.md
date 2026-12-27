# AGENTS.md — theme (gqz family design system)

LOAD NOTES.md now (if not already loaded), before acting — it holds this
project's live state.

## Law / preferences
- ! theme.ts PALETTES = the only typed colors; theme.css derives the
  semantic tier via color-mix (in oklch).
- ! Label law v2 (2026-12-26): a filled button's label is always text or
  bg — argmax contrast against the fill; white/black are retired.
- ! Renames grow the LEGACY chain in every copy (storage maps, css alias
  selectors, no-flash maps) — old saved names keep resolving.
- ! Turbopack strips external @import from bundled CSS — Turbopack
  consumers load theme fonts as a <link> in the layout head.
- ! Synced files may import only relative siblings or react;
  theme.css stays at the repo ROOT.

## Pointers
- NOTES.md — agent working state/scratch; edit freely, no approval
- git log — the changelog (never hand-write one)
