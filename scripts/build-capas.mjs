/**
 * Versões menores das capas (`capa-900`, 900×600, AVIF + WebP) a partir de `capa.webp`, para o
 * `srcset` dos cards (`/projetos`, prévia da home e "Próximo projeto"). `npm run capas`.
 */
import { readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const base = 'public/images/projetos'
for (const slug of await readdir(base)) {
  const capa = path.join(base, slug, 'capa.webp')
  if (!existsSync(capa)) continue
  const img = sharp(capa).resize(900, 600, { fit: 'cover', position: 'top' })
  await img
    .clone()
    .webp({ quality: 78 })
    .toFile(path.join(base, slug, 'capa-900.webp'))
  await img
    .clone()
    .avif({ quality: 50 })
    .toFile(path.join(base, slug, 'capa-900.avif'))
  console.log(`${slug}/capa-900`)
}
