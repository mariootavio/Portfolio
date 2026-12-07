/**
 * Gera os ícones PNG a partir de public/favicon.svg (DESIGN §8).
 * Uso: node scripts/build-icons.mjs
 */
import path from 'node:path'
import sharp from 'sharp'

const PUB = path.resolve(import.meta.dirname, '../public')
const svg = path.join(PUB, 'favicon.svg')

for (const [nome, tam] of [
  ['apple-touch-icon.png', 180],
  ['icon-512.png', 512],
  ['favicon-32.png', 32],
]) {
  await sharp(svg, { density: Math.ceil((72 * tam) / 64) })
    .resize(tam, tam)
    .png({ compressionLevel: 9 })
    .toFile(path.join(PUB, nome))
  console.log(`public/${nome} (${tam}px)`)
}
