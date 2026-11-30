import fs from 'fs'

const p =
  'c:/Users/Matryx/Desktop/duren/Dureń — platforma online_files/saved_resource(6).html'
const h = fs.readFileSync(p, 'utf8')
const key = '"SetupStandard.dc.html":"'
const start = h.indexOf(key)
if (start < 0) throw new Error('not found')
let i = start + key.length
let raw = ''
while (i < h.length) {
  const c = h[i]
  if (c === '\\') {
    raw += h[++i]
    i++
    continue
  }
  if (c === '"') break
  raw += c
  i++
}
const out = 'c:/Users/Matryx/Desktop/duren/Duren-The-Game---MVC/frontend/tmp-setup-standard.html'
fs.writeFileSync(out, raw)
console.log('wrote', out, raw.length)