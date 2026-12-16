/**
 * Imagens de base das capas (rodadas 28 e 30). Roda no `prebuild` e no começo do `npm run capas`; cada arquivo só é gerado se ainda
 * não existir (apague o arquivo para refazer).
 * - Sites: `desktop/home-01.webp` (1440×2000) → `capa-desktop.webp` (1440×1600) + `capa-desktop-720.webp`.
 *   O pedido era 1440×900; ficou mais alto porque o navegador do palco sangra pelo pé e, no 4:5 do
 *   mobile, é mais alto que largo: com 900 a imagem teria de cortar as laterais do site.
 * - Mobile (quando houver a captura): `mobile/home-01.webp` → `capa-mobile.webp` (780×1688) + `-390`.
 * - Apps: cada `telas/*.webp` ganha a versão de 390px (`telas/<nome>-390.webp`).
 * - `public/images/ruido.png`: granulado de 128px do palco.
 * - `app/content/cores-projetos.json`: a cor dominante saturada de cada capa (sugestão, usada só se
 *   `cor` não estiver preenchida à mão em `projetos.ts`) e a lista de projetos com capa mobile.
 */
import { existsSync } from 'node:fs'
import { readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const BASE = 'public/images/projetos'
const SAIDA_JSON = 'app/content/cores-projetos.json'

const gerar = async (arquivo, fazer) => {
  if (existsSync(arquivo)) return
  await fazer(arquivo)
  console.log(`capas: ${arquivo}`)
}

/** Cor dominante saturada: ignora brancos, pretos e cinzas; agrupa por matiz e faz a média. */
async function corDominante(arquivo) {
  const { data, info } = await sharp(arquivo)
    .resize(96, 96, { fit: 'cover', position: 'top' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const baldes = new Map()
  for (let i = 0; i < info.width * info.height * 3; i += 3) {
    const r = data[i] / 255
    const g = data[i + 1] / 255
    const b = data[i + 2] / 255
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    const l = (max + min) / 2
    const d = max - min
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
    if (s < 0.35 || l < 0.12 || l > 0.88) continue
    let h = 0
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    const chave = Math.round(((h * 60 + 360) % 360) / 15)
    const bal = baldes.get(chave) ?? { n: 0, peso: 0, r: 0, g: 0, b: 0 }
    bal.n++
    bal.peso += s
    bal.r += data[i]
    bal.g += data[i + 1]
    bal.b += data[i + 2]
    baldes.set(chave, bal)
  }
  const melhor = [...baldes.values()].sort((a, b) => b.peso - a.peso)[0]
  if (!melhor) return null
  const hex = (v) =>
    Math.round(v / melhor.n)
      .toString(16)
      .padStart(2, '0')
  return `#${hex(melhor.r)}${hex(melhor.g)}${hex(melhor.b)}`.toUpperCase()
}

await gerar('public/images/ruido.png', async (arq) => {
  const lado = 128
  const px = Buffer.alloc(lado * lado * 4)
  let semente = 7
  const aleatorio = () => (semente = (semente * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < lado * lado; i++) {
    const v = Math.round(aleatorio() * 255)
    px.set([v, v, v, 255], i * 4)
  }
  await sharp(px, { raw: { width: lado, height: lado, channels: 4 } })
    .toColourspace('b-w')
    .png({ compressionLevel: 9 })
    .toFile(arq)
})

const cores = {}
const mobile = []
for (const slug of (await readdir(BASE)).sort()) {
  const dir = path.join(BASE, slug)
  const desktop = path.join(dir, 'desktop/home-01.webp')
  if (existsSync(desktop)) {
    const capa = path.join(dir, 'capa-desktop.webp')
    await gerar(capa, (arq) =>
      sharp(desktop)
        .resize(1440, 1600, { fit: 'cover', position: 'top' })
        .webp({ quality: 80 })
        .toFile(arq),
    )
    await gerar(path.join(dir, 'capa-desktop-720.webp'), (arq) =>
      sharp(capa).resize(720).webp({ quality: 78 }).toFile(arq),
    )
    const cor = await corDominante(capa)
    if (cor) cores[slug] = cor
  }
  const celular = path.join(dir, 'mobile/home-01.webp')
  if (existsSync(celular)) {
    const capa = path.join(dir, 'capa-mobile.webp')
    await gerar(capa, (arq) =>
      sharp(celular)
        .resize(780, 1688, { fit: 'cover', position: 'top' })
        .webp({ quality: 80 })
        .toFile(arq),
    )
    await gerar(path.join(dir, 'capa-mobile-390.webp'), (arq) =>
      sharp(capa).resize(390).webp({ quality: 78 }).toFile(arq),
    )
    mobile.push(slug)
  }
  const telas = path.join(dir, 'telas')
  if (existsSync(telas)) {
    for (const f of await readdir(telas)) {
      // As telas novas (`npm run telas`, rodada 34) já vêm em -450/-900.
      if (!f.endsWith('.webp') || /-(390|450|900)\.webp$/.test(f)) continue
      await gerar(path.join(telas, f.replace('.webp', '-390.webp')), (arq) =>
        sharp(path.join(telas, f)).resize(390).webp({ quality: 78 }).toFile(arq),
      )
    }
  }
}

await writeFile(SAIDA_JSON, `${JSON.stringify({ cores, mobile }, null, 2)}\n`)
console.log(
  `capas: ${SAIDA_JSON} (${Object.keys(cores).length} cores, ${mobile.length} com mobile)`,
)
