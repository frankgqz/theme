// tools/gen.mirrors.mjs — the mirror generator.
//
// The ONE edit surface is PALETTES in theme.ts (top of the file). This
// script copies those values into every hand-off surface so nothing drifts:
//   1. theme.css      per-theme primitive blocks (gen fences)
//   2. gqz/index.html pre-paint map (colors the page before JS boots)
//   3. playground/theme-contrast-playground.html seed table
//
// Run after editing PALETTES:   node tools/gen.mirrors.mjs
// Idempotent — safe to re-run; prints which files it rewrote.
// Fences are kept intact; only the region between them is rewritten.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PALETTES, themes, themeOrder } from '../theme.ts'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')
const GQZ = join(ROOT, '..', 'gqz', 'index.html')
const PLAYGROUND = join(ROOT, 'playground', 'theme-contrast-playground.html')

// Replace the region between two fence lines (fences themselves survive).
function fenceReplace(path, beginTok, endTok, body) {
  const text = readFileSync(path, 'utf8')
  const i = text.indexOf(beginTok)
  const j = text.indexOf(endTok, i + beginTok.length)
  if (i < 0 || j < 0) throw new Error('gen fences missing in ' + path)
  const lineEnd = text.indexOf('\n', i)
  const endLineStart = text.lastIndexOf('\n', j) + 1
  const out = text.slice(0, lineEnd + 1) + body + '\n' + text.slice(endLineStart)
  writeFileSync(path, out)
  console.log('rewrote', path)
}

// ---- 1. theme.css primitive blocks ------------------------------------
function cssBlocks() {
  return themeOrder.map((key) => {
    const p = PALETTES[key]
    const t = themes[key]
    const head = key === 'wood' ? ':root  {'
      : key === 'cafe'
        ? "[data-theme='cafe'],\n[data-theme='hotsprings'],\n[data-theme='resort'],\n[data-theme='onsen'],\n[data-theme='matcha']  {"
        : key === 'onigiri'
          ? "[data-theme='onigiri'], [data-theme='ink']  {  /* ink = the legacy alias */"
          : `[data-theme='${key}']  {`
    return [
      head,
      '  /* named primitives — the vocabulary (a name carries the why);',
      '     --c1..--c7 are deprecated position aliases */',
      `  --theme-bg: ${p.bg};`,
      `  --theme-panel: ${p.panel};`,
      `  --theme-text: ${p.text};`,
      `  --theme-subtext: ${p.subtext};`,
      `  --theme-accent: ${p.accent};`,
      `  --theme-accent-2: ${p.accent2};`,
      `  --theme-sparkle: ${p.sparkle};`,
      `  --theme-on-accent: ${t.buttonText};`,
      `  --theme-on-accent-2: ${t.buttonText2};`,
      key === 'cafe' ? '  --theme-wash: var(--theme-sparkle); /* cafe washes with spring-water shimmer */' : null,
      '  --c1: var(--theme-bg);',
      '  --c2: var(--theme-panel);',
      '  --c3: var(--theme-text);',
      '  --c4: var(--theme-subtext);',
      '  --c5: var(--theme-accent);',
      '  --c6: var(--theme-accent-2);',
      '  --c7: var(--theme-sparkle);',
      `  --theme-radius-button: ${t.radiusButton};`,
      `  --theme-radius-card: ${t.radiusCard};`,
      `  --theme-radius-input: ${t.radiusInput};`,
      '}',
    ].filter(Boolean).join('\n')
  }).join('\n\n')
}

// ---- 2. gqz pre-paint map ---------------------------------------------
function gqzMap() {
  const rows = themeOrder.map((k) => {
    const p = PALETTES[k]
    return `          ${(k + ':').padEnd(8)}{ bg: '${p.bg}', text: '${p.text}', subtext: '${p.subtext}', accent: '${p.accent}' }`
  })
  return `        var themes = {\n${rows.join(',\n')}\n        };`
}

// ---- 3b. CSV store mirror (palette B's stored values) -----------------
function csvStore() {
  const out = {}
  let raw = ''
  try { raw = readFileSync(join(ROOT, 'playground', 'theme-contrast.csv'), 'utf8') } catch (e) { return out }
  const lines = raw.split(String.fromCharCode(10))
  for (let n = 1; n < lines.length; n++) {
    const f = lines[n].split(',')
    if (f.length < 6) continue
    const t = f[0].trim()
    if (!themeOrder.includes(t)) continue
    if (!out[t]) out[t] = {}
    out[t][f[1].trim()] = { h: Number(f[3].trim()), s: Number(f[4].trim()), l: Number(f[5].trim()) }
  }
  return out
}
function csvSeedConst() {
  return 'const CSV_SEED = ' + JSON.stringify(csvStore(), null, 2) + ';'
}

// ---- 3. playground seed table -----------------------------------------
function playgroundSeeds() {
  const rows = themeOrder.map((k) => {
    const p = PALETTES[k]
    return `  ${k}: { label: "${p.label}", colors: {\n    bg: "${p.bg}", panel: "${p.panel}", text: "${p.text}", subtext: "${p.subtext}",\n    accent: "${p.accent}", accent2: "${p.accent2}", sparkle: "${p.sparkle}" } },`
  })
  return `const PALETTES = {\n${rows.join('\n')}\n};`
}

fenceReplace(join(ROOT, 'theme.css'), '/* gen:begin */', '/* gen:end */', cssBlocks())
fenceReplace(GQZ, '// gen:begin', '// gen:end', gqzMap())
fenceReplace(PLAYGROUND, '// gen:begin', '// gen:end', playgroundSeeds() + String.fromCharCode(10, 10) + csvSeedConst())
console.log('done')