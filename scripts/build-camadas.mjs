/**
 * Camadas da TelaExplodida (apps). `npm run camadas`.
 *
 * Entrada: `assets/projetos/<slug>/camadas/01-fundo, 02-conteudo, 03-acoes, 04-destaque`
 * (.png ou .webp, fundo transparente, exportadas do Figma no PC do Mario; ver PROGRESSO.md).
 * Saída: `public/images/projetos/<slug>/camadas/<nome>.webp` com 900px de largura (alfa mantido)
 * e `app/content/camadas.json` com os slugs que têm as 4 camadas. Sem as 4, o componente usa
 * os placeholders (blocos na cor do app e em branco 10%).
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const CAMADAS = ['01-fundo', '02-conteudo', '03-acoes', '04-destaque']
const ASSETS = 'assets/projetos'
const OUT = 'public/images/projetos'
const prontos = {}

for (const slug of await readdir(ASSETS)) {
  const dir = path.join(ASSETS, slug, 'camadas')
  if (!existsSync(dir)) continue
  const arquivos = CAMADAS.map((c) =>
    ['.png', '.webp'].map((ext) => path.join(dir, c + ext)).find((f) => existsSync(f)),
  )
  if (arquivos.some((f) => !f)) {
    console.warn(`${slug}: faltam camadas (${CAMADAS.filter((_, i) => !arquivos[i]).join(', ')})`)
    continue
  }
  await mkdir(path.join(OUT, slug, 'camadas'), { recursive: true })
  let tamanho
  for (const [i, f] of arquivos.entries()) {
    const { data, info } = await sharp(f)
      .resize({ width: 900 })
      .webp({ quality: 82, alphaQuality: 90 })
      .toBuffer({ resolveWithObject: true })
    await writeFile(path.join(OUT, slug, 'camadas', `${CAMADAS[i]}.webp`), data)
    tamanho ??= [info.width, info.height]
  }
  prontos[slug] = tamanho
  console.log(`${slug}: 4 camadas (${tamanho.join('×')})`)
}

await writeFile('app/content/camadas.json', JSON.stringify(prontos, null, 2) + '\n')
