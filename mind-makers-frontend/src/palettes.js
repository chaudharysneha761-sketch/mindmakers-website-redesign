// Every palette fills the same CSS variables, so the whole site re-colours instantly.
const P = (n, d, bg, main, navy2, gold, goldhi, goldlo, soft, text, mut, gt, on) => ({
  n, d, s: { bg, main, navy: main, navy2, gold, goldhi, goldlo, soft, text, mut, gt, on },
})

export const PALETTES = [
  P('Royal Gold', 'Current concept', '#FBF8F1', '#14213D', '#1f3366', '#C99A2E', '#e2b650', '#9a7418', '#EFE6D0', '#2b3447', '#6b7385', '#a87b18', '#14213D'),
  P('Premium Corporate', 'Proposal option 1', '#F5F6F8', '#122B46', '#1F4968', '#D7A84B', '#e9c576', '#a97f2a', '#E4E9F0', '#2b3a4a', '#647084', '#94691a', '#122B46'),
  P('Fresh Teal', 'Proposal option 2', '#FAF9F6', '#18324A', '#2C7A78', '#2C7A78', '#6ec3be', '#1d5553', '#DCEFEB', '#2f4152', '#536575', '#23645f', '#ffffff'),
  P('Bold Executive', 'Proposal option 3', '#F7F4EF', '#202B3C', '#315C9B', '#C47A45', '#e0a070', '#8f5326', '#EBE4D8', '#2c3647', '#6a7283', '#a15a28', '#1a2230'),
  P('Midnight Violet', 'Indigo + hot pink', '#F7F4FF', '#1E1240', '#4B2BA8', '#FF5D8F', '#ff8fb3', '#b8325f', '#EAE2FF', '#2a2347', '#6c6489', '#c2185b', '#1E1240'),
  P('Sunset Coral', 'Plum + vibrant orange', '#FFF6F0', '#2B1B3D', '#6A2C5E', '#FF6B35', '#ff9a6b', '#b83f12', '#FFE3D3', '#3a2a40', '#7a6477', '#b8400f', '#2B1B3D'),
  P('Emerald Luxe', 'Deep green + gold', '#F3FAF6', '#0B3B2E', '#14795C', '#E3B23C', '#f1cd75', '#9c7410', '#D9F0E4', '#1d3a31', '#567367', '#8a6510', '#0B3B2E'),
  P('Electric Ocean', 'Navy + bright cyan', '#F2F9FF', '#031B4E', '#0A5CD8', '#00C2D1', '#5fe0ea', '#008592', '#D9ECFF', '#15305a', '#5a7194', '#00707b', '#031B4E'),
  P('Rose Noir', 'Near-black + rose gold', '#FAF5F3', '#1A1214', '#5A2A3A', '#D9908F', '#efb9b6', '#9c5b5a', '#F2E1DE', '#2e2224', '#7a6a6c', '#9a4d4d', '#1A1214'),
  P('Neon Lime', 'Charcoal + electric lime', '#F8FBEF', '#111827', '#374151', '#B5E61D', '#d3f56a', '#7a9a0a', '#EAF5C8', '#1f2937', '#6b7280', '#4d6b00', '#111827'),
]

const MAP = { bg: '--bg', main: '--main', navy: '--navy', navy2: '--navy2', gold: '--gold', goldhi: '--gold-hi', goldlo: '--gold-lo', soft: '--soft', text: '--text', mut: '--mut', gt: '--gold-text', on: '--on-gold' }

export function applyPalette(s) {
  const r = document.documentElement.style
  for (const k in MAP) r.setProperty(MAP[k], s[k])
}

const lum = (h) => { const n = parseInt(h.slice(1), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255 }
const mix = (a, p, b) => `color-mix(in srgb,${a} ${p}%,${b})`

// Build a full palette from just three picked colours.
export function customPalette(a, b, g) {
  return {
    bg: g, main: a, navy: a, navy2: mix(a, 78, '#fff'), gold: b, goldhi: mix(b, 70, '#fff'), goldlo: mix(b, 60, '#000'),
    soft: mix(g, 86, b), text: mix(a, 82, '#444'), mut: mix(a, 60, '#999'), gt: mix(b, 65, '#000'), on: lum(b) > 0.5 ? '#14213D' : '#ffffff',
  }
}
