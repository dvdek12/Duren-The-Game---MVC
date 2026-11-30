import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.join(__dirname, '../src/assets/img')

const SUITS = {
  spade:
    '<path d="M50 4 C50 4 8 38 8 62 C8 78 22 87 37 81 C41 79 45 75 47 71 C46 82 41 90 32 96 L68 96 C59 90 54 82 53 71 C55 75 59 79 63 81 C78 87 92 78 92 62 C92 38 50 4 50 4 Z"/>',
  heart:
    '<path d="M50 94 C50 94 6 62 6 32 C6 16 18 6 32 6 C42 6 48 12 50 21 C52 12 58 6 68 6 C82 6 94 16 94 32 C94 62 50 94 50 94 Z"/>',
  diamond: '<path d="M50 3 L88 50 L50 97 L12 50 Z"/>',
}

function suit(kind, x, y, size, fill) {
  return `<g transform="translate(${x} ${y}) scale(${size / 100})" fill="${fill}">${SUITS[kind]}</g>`
}

function corners(rank, kind, color, font) {
  const corner = `
    <text x="16" y="31" fill="${color}" font-size="24" font-weight="700" font-family="${font}" text-anchor="middle">${rank}</text>
    ${suit(kind, 9, 36, 14, color)}`
  return `<g>${corner}</g><g transform="rotate(180 75 105)">${corner}</g>`
}

function centerRank(letter, color, font) {
  return `<text x="75" y="118" fill="${color}" font-size="78" font-weight="700" font-family="${font}" text-anchor="middle" dominant-baseline="middle">${letter}</text>`
}

function card({ bg, border, inner, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="210" viewBox="0 0 150 210">
  ${bg.defs ?? ''}
  <rect x="1" y="1" width="148" height="208" rx="10" fill="${bg.fill}" stroke="${border}" stroke-width="2"/>
  ${inner ?? ''}
  ${body}
</svg>`
}

const ace = card({
  bg: {
    fill: 'url(#mayhem-bg)',
    defs: `<defs>
      <linearGradient id="mayhem-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2a120c"/>
        <stop offset="1" stop-color="#0d0605"/>
      </linearGradient>
      <linearGradient id="mayhem-fire" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#e8401c"/>
        <stop offset="0.6" stop-color="#ff8a2a"/>
        <stop offset="1" stop-color="#ffd08a"/>
      </linearGradient>
      <filter id="mayhem-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#ff5a1a" flood-opacity="0.7"/>
      </filter>
    </defs>`,
  },
  border: '#ff6a1a',
  inner: '<rect x="7" y="7" width="136" height="196" rx="7" fill="none" stroke="#e8401c" stroke-width="1" opacity="0.5"/>',
  body: `
    ${corners('A', 'spade', '#ffb347', 'Arial, Helvetica, sans-serif')}
    <g filter="url(#mayhem-glow)">${suit('spade', 39, 69, 72, 'url(#mayhem-fire)')}</g>`,
})

const king = card({
  bg: { fill: '#ffffff' },
  border: '#1c1c1c',
  body: `
    ${corners('K', 'heart', '#c8102e', 'Georgia, serif')}
    ${centerRank('K', '#c8102e', 'Georgia, serif')}`,
})

const queen = card({
  bg: { fill: '#f3e3c3' },
  border: '#6b3e1e',
  inner: '<rect x="8" y="8" width="134" height="194" rx="7" fill="none" stroke="#a67c52" stroke-width="1" stroke-dasharray="5 4"/>',
  body: `
    ${corners('Q', 'diamond', '#9c2a1e', 'Georgia, serif')}
    ${centerRank('Q', '#7a2a16', 'Georgia, serif')}`,
})

const cards = [
  { name: 'card-mayhem-a.svg', svg: ace },
  { name: 'card-standard-k.svg', svg: king },
  { name: 'card-western-q.svg', svg: queen },
]

fs.mkdirSync(outDir, { recursive: true })

for (const { name, svg } of cards) {
  fs.writeFileSync(path.join(outDir, name), svg, 'utf8')
  console.log('wrote', name)
}