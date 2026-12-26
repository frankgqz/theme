export type Theme = 'wood' | 'night' | 'bubble' | 'hotsprings' | 'onigiri'

// ============================================
// Tier 1 — PRIMITIVES: the only typed colors.
// Each theme defines exactly these 7; every
// semantic value below derives from them.
// ============================================
export interface ThemePrimitives {
  bg: string       // page background
  panel: string  // panels, cards
  text: string     // primary text
  subtext: string    // subtext; borders derive from this + alpha
  accent: string   // primary highlight (buttons start)
  accent2: string  // secondary highlight (buttons end)
  sparkle: string  // glow / particles / vibrancy
}

// ============================================
// PALETTES — the only place a color is typed.
// One stanza per theme = the whole palette.
// Edit here, then run:  node tools/gen.mirrors.mjs
// (rewrites theme.css blocks, gqz's pre-paint map,
//  and the playground seeds from these values)
// ============================================
export interface Palette extends ThemePrimitives {
  label: string // playground picker label
}

export const PALETTES: Record<Theme, Palette> = {
  // wood — autumn warmth (Frank's dial set 2026-12-26: H25 family,
  // accent H110 dark green, accent2 burnt orange, sparkle H57)
  wood: {
    label: 'wood — autumn warmth',
    bg: '#191410', panel: '#25201D', text: '#FCDFCA', subtext: '#B38665',
    accent: '#225318', accent2: '#A94C0A', sparkle: '#DAD681',
  },
  // night — metal / cyberpunk (Frank's dial revision 2026-12-26:
  // purple rises to accent, orange brightens, teal drops to sparkle)
  night: {
    label: 'night — metal / cyberpunk',
    bg: '#0A0811', panel: '#1D1A28', text: '#E2E1E5', subtext: '#A7A3B8',
    accent: '#351C92', accent2: '#E3780D', sparkle: '#4DCBB2',
  },
  // bubble — pastel (Frank's dial revisions 2026-12-26: H215 family,
  // accent2 pink H353, sparkle vivid violet H264; buttons darkened
  // L89→76 — the pale fills were invisible against the bg on gqz.app)
  bubble: {
    label: 'bubble — pastel',
    bg: '#F3F7FC', panel: '#FFFFFF', text: '#233348', subtext: '#445469',
    accent: '#8BB9F8', accent2: '#F98B98', sparkle: '#7B35E3',
  },
  // hotsprings — spring green, periwinkle & salmon (Frank 2026-12-26:
  // renamed from resort + palette revision; sparkle moved green -> orchid
  // violet H282 = the 0.382 point of the accent gap; tiny dial touches)
  hotsprings: {
    label: 'hotsprings — spring green, periwinkle & salmon',
    bg: '#F5FAF7', panel: '#FFFFFF', text: '#2A4134', subtext: '#446954',
    accent: '#CAD2FC', accent2: '#F0A093', sparkle: '#D493F0',
  },
  // onigiri — mono (Frank's dial tunes 2026-12-26: text/accent/accent2
  // lightened in the second pass — L22/76/42)
  onigiri: {
    label: 'onigiri — mono',
    bg: '#FFFFFF', panel: '#E3E2E4', text: '#383839', subtext: '#58505E',
    accent: '#C2BFC5', accent2: '#6B696D', sparkle: '#8F7D9B',
  },
}

// ============================================
// Tier 2 — SEMANTIC (derived; same for all themes)
// ============================================
export interface ThemeColors {
  primitives: ThemePrimitives
  // core colors
  bg: string
  text: string
  subtext: string
  accent: string
  glow: string
  buttonStart: string
  buttonEnd: string
  buttonText: string // the label ON the fill (contrast-derived)
  buttonText2: string // the label ON the accent-2 fill (same law, per fill)
  buttonShadow: string
  buttonShadowPressed: string
  // Tier 3 — interactive ladder (mirror of theme.css; per-theme voices live in CSS)
  motionFast: string
  motionBase: string
  motionEase: string
  error: string
  disabledOpacity: number
  focusRing: string
  hoverShadow: string
  panel: string
  particleHues?: { hue: [number, number]; sat: [number, number]; light?: [number, number] }[];

  // typography
  fontFamily: string
  fontFamilyHeading: string
  fontWeightBody: number
  fontWeightHeading: number
  fontSizeBase: string
  fontSizeHeading: string
  headingTracking: string
  bodyTracking: string
  // radius
  radiusButton: string
  radiusCard: string
  radiusInput: string
  radiusPill: string
  // shadows
  shadowCard: string
  shadowModal: string
  shadowDropdown: string
}

const SANS = '"Inter", var(--font-geist-sans, system-ui), sans-serif'
const MONO = '"JetBrains Mono", var(--font-geist-mono, ui-monospace), monospace'
const FREDERICKA = '"Fredericka the Great", Georgia, serif'
const CAUSE = '"Cause", ui-rounded, "Segoe Sans", system-ui, sans-serif'
const PLAYWRITE = '"Playwrite NG Modern", cursive'
const FRAUNCES = '"Fraunces", Georgia, serif'
const DMSANS = '"DM Sans", ui-sans-serif, system-ui, sans-serif'
const BELLOTA = '"Bellota", ui-rounded, sans-serif'
const SHANTELL = '"Shantell Sans", ui-rounded, cursive'
const SOURCESANS3 = '"Source Sans 3", ui-sans-serif, system-ui, sans-serif'

// Single source of truth for the font FILE loading. The font names below are
// just strings — the browser needs the files too. Consumers render this as a
// <link> in their layout head (Turbopack strips the theme.css @import — see
// AGENTS.md); theme.css keeps the same URL as its @import for vite consumers.
export const googleFontsUrl = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Fredericka+the+Great&family=Bellota:wght@300;400;700&family=Shantell+Sans:ital,wght@0,300..800;1,300..800&family=Source+Sans+3:ital,wght@0,200..900;1,200..900&display=block'
const SERIF = '"Fraunces", Georgia, "Times New Roman", serif'

// relative luminance (WCAG, gamma-corrected) — feeds contrast() and the
// label law: the button label is a THEME color chosen by max contrast
// (Frank 2026-12-25: black is off-theme; text/bg/panel instead)
function relLum(color: string): number {
  let r = 0, g = 0, b = 0
  if (color.startsWith('hsl')) {
    const m = color.match(/hsla?\(\s*([-.\d]+)\s*,\s*([-.\d]+)%\s*,\s*([-.\d]+)%/)
    if (m) {
      const hue = ((+m[1] % 360) + 360) % 360, sat = +m[2] / 100, lig = +m[3] / 100
      const c = (1 - Math.abs(2 * lig - 1)) * sat
      const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
      const base = lig - c / 2
      const t2 = hue / 60
      const rgb = t2 < 1 ? [c, x, 0] : t2 < 2 ? [x, c, 0] : t2 < 3 ? [0, c, x] : t2 < 4 ? [0, x, c] : t2 < 5 ? [x, 0, c] : [c, 0, x]
      r = rgb[0] + base; g = rgb[1] + base; b = rgb[2] + base
    }
  } else {
    const h = color.replace('#', '')
    r = parseInt(h.slice(0, 2), 16) / 255
    g = parseInt(h.slice(2, 4), 16) / 255
    b = parseInt(h.slice(4, 6), 16) / 255
  }
  const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

// contrast (WCAG) + the label law (Frank 2026-12-25): a filled button's
// label is a THEME color - text, bg or panel, whichever contrasts the
// fill hardest. Pure black/white is off-theme (black especially).
function contrast(a: string, b: string): number {
  const la = relLum(a), lb = relLum(b)
  const hi = Math.max(la, lb), lo = Math.min(la, lb)
  return (hi + 0.05) / (lo + 0.05)
}

function labelOnFill(p: ThemePrimitives, fill: string): string {
  // label law v2 (Frank 2026-12-26): the label is ALWAYS text or bg -
  // argmax contrast against the fill. White/black are gone entirely
  // ("there should only be text or bg in the button color, not white and
  // black anymore") - even a sub-4.5 pick stays on-theme. One label per
  // fill - accent and accent-2 each get their own (buttonText/buttonText2).
  return contrast(p.text, fill) >= contrast(p.bg, fill) ? p.text : p.bg
}

// spray voices derived FROM the palette (Frank 2026-12-26: the spray must
// tell the theme's story — night's hand-typed bands had gone stale with the
// palette rebirth). One hue band per accent-family voice (accent, accent-2,
// sparkle). A theme that art-directs its particles keeps an explicit
// particleHues override (rainbow, mono ramp, misty bands).
function hueSat(color: string): { hue: number; sat: number } {
  let hue = 0, sat = 0
  if (color.startsWith('hsl')) {
    const parts = color.slice(color.indexOf('(') + 1, color.indexOf(')')).split(',')
    hue = parseFloat(parts[0]); sat = parseFloat(parts[1])
  } else {
    const hx = color.replace('#', '')
    const r = parseInt(hx.slice(0, 2), 16) / 255
    const g = parseInt(hx.slice(2, 4), 16) / 255
    const b = parseInt(hx.slice(4, 6), 16) / 255
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn
    if (d > 0) {
      if (mx === r) hue = ((g - b) / d) % 6
      else if (mx === g) hue = (b - r) / d + 2
      else hue = (r - g) / d + 4
      hue *= 60
      if (hue < 0) hue += 360
    }
    const lig = (mx + mn) / 2
    sat = d === 0 || lig === 0 || lig === 1 ? 0 : (d / (1 - Math.abs(2 * lig - 1))) * 100
  }
  return { hue, sat }
}

function sprayVoices(p: ThemePrimitives) {
  return [p.accent, p.accent2, p.sparkle].map((c) => {
    const v = hueSat(c)
    return {
      hue: [Math.round(v.hue - 14), Math.round(v.hue + 14)] as [number, number],
      sat: [Math.round(Math.max(30, v.sat - 15)), 100] as [number, number],
    }
  })
}

function hexA(color: string, alpha: number): string {
  if (color.startsWith('hsl')) {
    const m = color.match(/hsla?\(\s*([-.\d]+)\s*,\s*([-.\d]+)%\s*,\s*([-.\d]+)%/)
    if (m) {
      const hue = ((+m[1] % 360) + 360) % 360
      const sat = +m[2] / 100
      const lig = +m[3] / 100
      const c = (1 - Math.abs(2 * lig - 1)) * sat
      const x = c * (1 - Math.abs(((hue / 60) % 2) - 1))
      const base = lig - c / 2
      const t = hue / 60
      const rgb: [number, number, number] =
        t < 1 ? [c, x, 0] : t < 2 ? [x, c, 0] : t < 3 ? [0, c, x] :
        t < 4 ? [0, x, c] : t < 5 ? [x, 0, c] : [c, 0, x]
      return `rgba(${Math.round((rgb[0] + base) * 255)}, ${Math.round((rgb[1] + base) * 255)}, ${Math.round((rgb[2] + base) * 255)}, ${alpha})`
    }
  }
  const h = color.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

interface ThemeSpec {
  primitives: ThemePrimitives
  particleHues?: ThemeColors['particleHues']
  fontFamily?: string
  fontFamilyHeading?: string
  radiusButton: string
  radiusCard: string
  radiusInput: string
  shadowStrength?: number   // 0-1, how heavy the neutral shadows are
}

function make(t: ThemeSpec): ThemeColors {
  const p = t.primitives
  const s = t.shadowStrength ?? 0.4
  const body = t.fontFamily ?? SANS
  return {
    primitives: p,
    // derived core colors
    bg: p.bg,
    text: p.text,
    subtext: p.subtext,
    accent: p.accent,
    panel: p.panel,
    glow: `radial-gradient(circle, ${hexA(p.sparkle, 0.14)} 0%, transparent 70%)`,
    buttonStart: p.accent,
    buttonEnd: p.accent2,
    buttonText: labelOnFill(p, p.accent),
    buttonText2: labelOnFill(p, p.accent2),
    buttonShadow: hexA(p.accent, 0.28),
    buttonShadowPressed: hexA(p.accent2, 0.18),
    // interactive ladder (generic derivations; theme.css carries the voices)
    motionFast: '150ms',
    motionBase: '220ms',
    motionEase: 'cubic-bezier(0.2, 0, 0, 1)',
    error: '#c4453c',
    disabledOpacity: 0.45,
    focusRing: `0 0 0 2px ${hexA(p.bg, 0.9)}, 0 0 0 5px ${p.sparkle}, 0 0 18px ${hexA(p.sparkle, 0.55)}`,
    hoverShadow: `0 0 16px ${hexA(p.sparkle, 0.33)}`,
    particleHues: t.particleHues ?? sprayVoices(p),
    // typography
    fontFamily: body,
    fontFamilyHeading: t.fontFamilyHeading ?? body,
    fontWeightBody: 400,
    fontWeightHeading: 700,
    fontSizeBase: '16px',
    fontSizeHeading: '32px',
    headingTracking: '-0.02em',
    bodyTracking: '0',
    // radius (per-theme mood)
    radiusButton: t.radiusButton,
    radiusCard: t.radiusCard,
    radiusInput: t.radiusInput,
    radiusPill: '9999px',
    // shadows derived from bg
    shadowCard: `0 4px 12px rgba(0,0,0,${s})`,
    shadowModal: `0 12px 32px rgba(0,0,0,${s + 0.1})`,
    shadowDropdown: `0 8px 24px rgba(0,0,0,${s + 0.05})`,
  }
}

export const themes: Record<Theme, ThemeColors> = {
  // WOOD — autumn warmth
  wood: make({
    primitives: PALETTES.wood,
    particleHues: [
      { hue: [15, 35],  sat: [50, 80] },
      { hue: [25, 45],  sat: [70, 90] },
      { hue: [0, 20],   sat: [65, 90] },
      { hue: [45, 70],  sat: [60, 90] },
      { hue: [80, 140], sat: [40, 80] },
    ],
    radiusButton: '10px',
    radiusCard: '14px',
    radiusInput: '6px',
    fontFamily: FREDERICKA,
    fontFamilyHeading: FREDERICKA,
    shadowStrength: 0.4,
  }),

  // NIGHT — metal / cyberpunk, JetBrains Mono. The spray derives from the
  // palette (purple / orange / teal voices) — no hand-typed bands here.
  night: make({
    primitives: PALETTES.night,
    fontFamily: MONO,
    fontFamilyHeading: MONO,
    radiusButton: '6px',
    radiusCard: '8px',
    radiusInput: '4px',
    shadowStrength: 0.6,
  }),

  // BUBBLE — pastel blue/pink, rainbow particles, rounded
  bubble: make({
    primitives: PALETTES.bubble,
    particleHues: [
      { hue: [330, 360], sat: [60, 85] },
      { hue: [0, 40], sat: [65, 90] },
      { hue: [160, 200], sat: [45, 70] },
      { hue: [260, 290], sat: [50, 80] },
      { hue: [200, 235], sat: [55, 85] },
    ],
    fontFamily: SHANTELL,
    fontFamilyHeading: SHANTELL,
    radiusButton: '20px',
    radiusCard: '24px',
    radiusInput: '12px',
    shadowStrength: 0.12,
  }),

  // HOTSPRINGS — spring green, periwinkle, salmon (Frank 2026-12-26:
  // resort renamed hotsprings + palette revision; onsen lineage)
  hotsprings: make({
    primitives: PALETTES.hotsprings,
    // spray derives from the palette (periwinkle / salmon / orchid
    // voices)
    fontFamily: BELLOTA,
    fontFamilyHeading: BELLOTA, // one font for everything — Frank's pick
    radiusButton: '12px',
    radiusCard: '16px',
    radiusInput: '6px',
    shadowStrength: 0.12,
  }),
  // ONIGIRI — black & white, the serious one (the rice ball 🍙; key
  // renamed from ink at Frank's call 2026-11-24) ("apple themey kinda", Frank
  // 2026-11-24): pure white ground, near-black text, zero hue. The highlight
  // law INVERTS on a light ground — sparkle = pure ink = the glow/focus
  // burns black against the white. Source Sans 3 (Frank's pick 2026-11-24;
  // was Libre Franklin "for now" — swapping = one edit here + the URL).
  onigiri: make({
    primitives: PALETTES.onigiri,
    particleHues: [
      // mono: no hue - the shade spread IS the palette (Frank 2026-12-08:
      // black/white/different shades of grey, not just all grey/black)
      { hue: [0, 0], sat: [0, 0], light: [4, 12] },    // black
      { hue: [0, 0], sat: [0, 0], light: [22, 32] },   // charcoal
      { hue: [0, 0], sat: [0, 0], light: [45, 55] },   // mid grey
      { hue: [0, 0], sat: [0, 0], light: [68, 78] },   // silver
      { hue: [0, 0], sat: [0, 0], light: [88, 96] },   // near white
    ],
    fontFamily: SOURCESANS3,
    fontFamilyHeading: SOURCESANS3,
    radiusButton: '12px',
    radiusCard: '16px',
    radiusInput: '8px',
    shadowStrength: 0.08,
  }),
}

export const themeOrder: Theme[] = ['wood', 'night', 'bubble', 'hotsprings', 'onigiri']
