/**
 * Versões menores das capas (3:2, AVIF + WebP) a partir de `capa.webp`. `npm run capas`.
 * - `capa-900`: `srcset` dos cards de `/projetos`, prévia e "Próximo projeto";
 * - `capa-520` e `capa-1040`: cards do carrossel da home (1x e 2x de um card de até 520px).
 */
import { readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const TAMANHOS = [520, 900, 1040]
const base = 'public/images/projetos'
for (const slug of await readdir(base)) {
  const capa = path.join(base, slug, 'capa.webp')
  if (!existsSync(capa)) continue
  for (const w of TAMANHOS) {
    const img = sharp(capa).resize(w, Math.round((w * 2) / 3), { fit: 'cover', position: 'top' })
    await img
      .clone()
      .webp({ quality: 78 })
      .toFile(path.join(base, slug, `capa-${w}.webp`))
    await img
      .clone()
      .avif({ quality: 50 })
      .toFile(path.join(base, slug, `capa-${w}.avif`))
  }
  console.log(`${slug}: capa-${TAMANHOS.join('/')}`)
}
