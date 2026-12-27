# NOTES.md — theme working notes

Agent working state for the theme repo — the AGENTS.md router orders this
file loaded before acting. Daily edits are free here (no approval gate);
Frank's law and preferences live in AGENTS.md.

## Consumers
- pickleball: curl-sync via postinstall (Turbopack can't import CSS from
  git-hosted npm packages). Any npm install picks theme changes up.
- gqz: npm package @gqz/theme, lockfile-pinned — update ritual
  `npm update @gqz/theme` + push. Verify with `npm run build` there.

## Cookie pattern
- Cookie `gqz-theme` (name stable); values renamed dark→night / sky→bubble
  with legacy mapping in `storage.ts` — keep that pattern when renaming
  again.

## Fonts
- Fonts (current): JetBrains Mono, Fredericka the Great, Klee One, Shantell
  Sans, Libre Franklin — declared as Google Fonts `@import` at the top of
  theme.css (the file channel: theme.ts `googleFontsUrl` = source of truth).
  Font walk (2026-11-24, ink): tried Libre Franklin ("for now" — his pick
  while browsing, replaced same day); CURRENT = Source Sans 3 (Frank's
  pick); direction = closed; swapping = one edit in theme.ts + the URL.
- Font walk (2026-10-12, onsen slot): tried Klee One (Latin built for dense
  kanji — too light at display), Cedarville Cursive (extreme, hard to read),
  Mali 300, The Girl Next Door, Gaegu. CURRENT: Bellota (Frank's pick, warm
  rounded, real cuts 300/400/700).
  Direction: connected script, soft/gentle/warm, generous — not thin, not
  formal. Saved for later (Frank): Sunshiney. Live contenders: Gaegu, Felipa.

## Composition notes
- Accent composition (folded from docs/accent-composition.md, deleted
  2026-12-27 at Frank's call): accent2 must be a DISTINCT THIRD VOICE —
  never alias the text/subtext family. Each accent completes the theme's
  story (autumn leaf, neon orange, candy pink); an accent2 sitting on the
  text hue dissolves the accent into the ground.

## Pending
- -> gqz still uses old theme names — do the rename at its next update
  ritual.
