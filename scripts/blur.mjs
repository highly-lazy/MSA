// Writes lib/blur.json: a tiny blurred preview of every photo in
// public/images, shown while the real photo loads. Run after adding photos:
//   node scripts/blur.mjs
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const sharp = require('sharp')
const dir = path.join(process.cwd(), 'public', 'images')
const out = {}
for (const f of fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  const buf = await sharp(path.join(dir, f)).resize(16, 16, { fit: 'inside' }).jpeg({ quality: 50 }).toBuffer()
  out[f] = `data:image/jpeg;base64,${buf.toString('base64')}`
}
fs.writeFileSync(path.join(process.cwd(), 'lib', 'blur.json'), JSON.stringify(out, null, 2) + '\n')
console.log(`lib/blur.json: ${Object.keys(out).length} photos`)
