/**
 * Versões menores das capas (AVIF + WebP) a partir de `capa.webp` (1800×1200). `npm run capas`.
 * - `capa-900` (3:2): `srcset` dos cards de `/projetos`, prévia e "Próximo projeto";
 * - `capa-640` e `capa-1280` (4:3, corte pelo topo): os 2 cards grandes da grade de destaques;
 * - `capa-480` e `capa-960` (4:5, corte pelo topo e centro): os 4 cards menores.
 */
import { readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const TAMANHOS = [
  { w: 900, razao: 2 / 3 },
  { w: 640, razao: 3 / 4 },
  { w: 1280, razao: 3 / 4 },
  { w: 480, razao: 5 / 4 },
  { w: 960, razao: 5 / 4 },
]
const base = 'public/images/projetos'
for (const slug of await readdir(base)) {
  const capa = path.join(base, slug, 'capa.webp')
  if (!existsSync(capa)) continue
  for (const { w, razao } of TAMANHOS) {
    const img = sharp(capa).resize(w, Math.round(w * razao), { fit: 'cover', position: 'top' })
    await img
      .clone()
      .webp({ quality: 78 })
      .toFile(path.join(base, slug, `capa-${w}.webp`))
    await img
      .clone()
      .avif({ quality: 50 })
      .toFile(path.join(base, slug, `capa-${w}.avif`))
  }
  console.log(`${slug}: capa-${TAMANHOS.map((t) => t.w).join('/')}`)
}
