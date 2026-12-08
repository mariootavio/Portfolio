/**
 * Heros dos cards de Projetos em destaque (rodada 4, 08/12). `npm run heros`.
 * A capa.webp não serve: ela é a página reduzida. Aqui o recorte é a primeira dobra de verdade:
 * os 1920 × 1200 do topo da captura original (`assets/projetos/<slug>/original/home.png`), saída em
 * 16:10 com 600 e 1200 de largura (cards de Projetos) e 220/440 (miniaturas flutuando no CTA
 * final, rodada 5), AVIF + WebP, em `public/images/projetos/<slug>/hero-*`.
 */
import { existsSync } from 'node:fs'
import { readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ASSETS = 'assets/projetos'
const OUT = 'public/images/projetos'
for (const slug of await readdir(ASSETS)) {
  const orig = path.join(ASSETS, slug, 'original', 'home.png')
  // Só sites (os apps não têm capa e usam a TelaExplodida).
  if (!existsSync(orig) || !existsSync(path.join(OUT, slug, 'capa.webp'))) continue
  // 1920 × 1200 do topo (ou a largura que a captura tiver, sempre em 16:10).
  const { width = 1920, height = 1200 } = await sharp(orig).metadata()
  const larg = Math.min(width, 1920)
  const alt = Math.min(height, Math.round((larg * 10) / 16))
  const recorte = await sharp(orig).extract({ left: 0, top: 0, width: larg, height: alt }).toBuffer()
  for (const w of [220, 440, 600, 1200]) {
    const img = sharp(recorte).resize(w, Math.round((w * 10) / 16), { fit: 'cover', position: 'top' })
    await img.clone().webp({ quality: 80 }).toFile(path.join(OUT, slug, `hero-${w}.webp`))
    await img.clone().avif({ quality: 52 }).toFile(path.join(OUT, slug, `hero-${w}.avif`))
  }
  console.log(`${slug}: hero-220/440/600/1200`)
}
