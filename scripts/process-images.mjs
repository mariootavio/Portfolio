/**
 * Gera as imagens otimizadas (public/images/) a partir dos originais em assets/.
 * Adaptado do process-images.mjs do Amparo: cada slot sai em AVIF + WebP nas larguras de srcset,
 * reduzindo a qualidade até caber no limite. Grava `app/content/images.json` com as dimensões.
 * Uso: npm run images
 *
 * Os slots dos projetos (capa 1800×1200, roda 600×800 e 300×400) entram no prompt 01;
 * a foto do Sobre (`eu/sobre`) entra quando o Mario mandar.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const ASSETS = path.join(ROOT, 'assets')
const OUT = path.join(ROOT, 'public/images')
const MAX_BYTES = 300 * 1024 // nenhuma imagem acima de 300 KB

/**
 * slot: caminho de saída relativo a public/images, sem extensão (`projetos/vision2b/capa`).
 * file: original relativo a assets/. crop: região do original (px); sem crop usa a imagem inteira.
 * size: largura × altura final (corta com `cover`). widths: larguras do srcset.
 */
const SLOTS = [
  // { slot: 'eu/sobre', file: 'fotos/sobre.jpg', size: [1200, 1500], widths: [600, 900, 1200] },
  // { slot: 'projetos/vision2b/capa', file: 'projetos/vision2b/capa.png', size: [1800, 1200], widths: [900, 1800] },
  // { slot: 'projetos/vision2b/roda', file: 'projetos/vision2b/roda.png', size: [600, 800], widths: [300, 600] },
]

async function encode(pipeline, file, fmt) {
  const qualities = fmt === 'avif' ? [55, 48, 40, 34] : [78, 70, 62, 54]
  let buf
  for (const quality of qualities) {
    buf = await pipeline
      .clone()
      [fmt]({ quality, ...(fmt === 'avif' ? { effort: 6 } : {}) })
      .toBuffer()
    if (buf.length <= MAX_BYTES) break
  }
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, buf)
  return buf.length
}

const manifest = {}
for (const { slot, file, crop, size, widths } of SLOTS) {
  let base = sharp(path.join(ASSETS, file))
  if (crop) base = base.extract(crop)
  if (size) base = base.resize({ width: size[0], height: size[1], fit: 'cover' })
  const meta = await base.clone().png().toBuffer({ resolveWithObject: true })
  const { width, height } = meta.info
  const ws = widths ?? [width]
  manifest[slot] = { width, height, widths: ws }
  for (const w of ws) {
    const p = base.clone().resize({ width: w })
    const a = await encode(p, path.join(OUT, `${slot}-${w}.avif`), 'avif')
    const b = await encode(p, path.join(OUT, `${slot}-${w}.webp`), 'webp')
    console.log(`${slot}-${w}  avif ${(a / 1024).toFixed(0)} KB  webp ${(b / 1024).toFixed(0)} KB`)
  }
}

await fs.writeFile(
  path.join(ROOT, 'app/content/images.json'),
  JSON.stringify(manifest, null, 2) + '\n',
)
console.log(`${SLOTS.length} slots · app/content/images.json`)
