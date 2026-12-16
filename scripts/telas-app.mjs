/**
 * npm run telas (rodada 34): telas do Amparo app a partir das capturas do próprio app.
 *
 * Fonte: assets/projetos/amparo-app/amparo-telas/ (PNG 393×852 em 3x por fluxo, `-inteira` das telas
 * que rolam, video/sos.webm e manifest.json com jornada, fluxos e capa). Saída:
 *   public/images/projetos/amparo-app/telas/<fluxo>-NN-{450,900}.webp   (com width/height no módulo)
 *   public/images/projetos/amparo-app/telas/<fluxo>-NN-inteira-900.webp (só para o lightbox)
 *   public/images/projetos/amparo-app/video/sos.{webm,mp4} + sos-poster.webp  (sem os 2s iniciais)
 * (Sem roda: a roda do hero da home só mostra landing pages.)
 *   app/content/gerado/amparo-app.ts   tipos + dados (caminhos públicos; o manifest local, com os
 *                                      caminhos das PNG, não vai para o public)
 *
 * `--conferir` (no prebuild): só confere se todo arquivo citado no módulo existe e se nada sobra na
 * pasta de telas; o build falha se faltar algum.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const RAIZ = path.resolve(import.meta.dirname, '..')
const SLUG = 'amparo-app'
const FONTE = path.join(RAIZ, `assets/projetos/${SLUG}/amparo-telas`)
const PUBLICO = `/images/projetos/${SLUG}`
const SAIDA = path.join(RAIZ, 'public', PUBLICO)
const MODULO = path.join(RAIZ, 'app/content/gerado/amparo-app.ts')

/** Larguras geradas de cada tela; a `-inteira` só na maior. */
const TAMANHOS = [450, 900]
const WEBP = { quality: 80, effort: 5 }

/**
 * Nunca entram (decisão de 16/12): o histórico do SOS com o botão por cima do menu e as telas que
 * citam o Modo Disfarce (o disfarce não aparece em lugar nenhum do portfólio).
 */
const DESCARTADAS = ['sos/05-historico-sos.png', 'mais/01-mais.png', 'mais/06-seguranca.png']

/** Áreas borradas antes de gerar (px da captura 3x): o número do CPF, que é válido. */
const BORRAR = {
  'entrada/08-cadastro-2-cpf.png': [{ left: 150, top: 790, width: 420, height: 95 }],
}

/** Corte do início do vídeo (tela de carregamento). */
const CORTE_VIDEO = 2

const arquivoGerado = (id, sufixo) => `telas/${id}-${sufixo}.webp`

/** Confere o módulo gerado contra o public (prebuild). */
function conferir() {
  if (!existsSync(MODULO))
    throw new Error(`falta ${path.relative(RAIZ, MODULO)}: rode npm run telas`)
  const texto = readFileSync(MODULO, 'utf8')
  // Aspas simples ou duplas: o módulo pode ter passado pelo Prettier.
  const bloco = texto.match(/export const arquivosAmparoApp = \[([^\]]*)\]/)?.[1] ?? ''
  const lista = [...bloco.matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1])
  if (!lista.length) throw new Error('amparo-app: lista de arquivos vazia no módulo gerado')
  const faltando = lista.filter((a) => !existsSync(path.join(SAIDA, a)))
  if (faltando.length) throw new Error(`amparo-app: faltando ${faltando.join(', ')}`)
  return lista.length
}

if (process.argv.includes('--conferir')) {
  console.log(`telas: amparo-app ok (${conferir()} arquivos)`)
  process.exit(0)
}

const manifest = JSON.parse(readFileSync(path.join(FONTE, 'manifest.json'), 'utf8'))
const citadas = [
  ...manifest.jornada.map((j) => j.arquivo),
  ...manifest.fluxos.flatMap((f) => f.telas.map((t) => t.arquivo)),
  ...manifest.capa,
]
const proibida = citadas.find((a) => DESCARTADAS.includes(a))
if (proibida) throw new Error(`manifest cita uma tela descartada: ${proibida}`)
if (new Set(manifest.capa).size !== 12) throw new Error('a capa precisa de 12 telas diferentes')

/** id público de cada PNG: `entrada/08-cadastro-2-cpf.png` → `entrada-08`. */
const idDe = (arquivo) => {
  const [fluxo, nome] = arquivo.split('/')
  return `${fluxo}-${nome.slice(0, 2)}`
}

async function carregar(arquivo) {
  const fonte = path.join(FONTE, arquivo)
  if (!existsSync(fonte)) throw new Error(`não existe: ${arquivo}`)
  let img = sharp(fonte)
  const areas = BORRAR[arquivo.replace('-inteira', '')]
  if (areas) {
    const camadas = []
    for (const a of areas) {
      const borrado = await sharp(fonte).extract(a).blur(28).toBuffer()
      camadas.push({ input: borrado, left: a.left, top: a.top })
    }
    img = sharp(await img.composite(camadas).png().toBuffer())
  }
  return sharp(await img.png().toBuffer())
}

await rm(path.join(SAIDA, 'telas'), { recursive: true, force: true })
await rm(path.join(SAIDA, 'video'), { recursive: true, force: true })
await rm(path.join(SAIDA, 'manifest.json'), { force: true })
await mkdir(path.join(SAIDA, 'telas'), { recursive: true })
await mkdir(path.join(SAIDA, 'video'), { recursive: true })

const arquivos = []
const telas = new Map()
for (const arquivo of new Set(citadas)) {
  const id = idDe(arquivo)
  const img = await carregar(arquivo)
  const { width, height } = await img.metadata()
  for (const w of TAMANHOS) {
    const saida = arquivoGerado(id, w)
    await img.clone().resize(w).webp(WEBP).toFile(path.join(SAIDA, saida))
    arquivos.push(saida)
  }
  const tela = {
    id,
    arquivo: `telas/${id}`,
    largura: 900,
    altura: Math.round((900 * height) / width),
  }
  const inteira = arquivo.replace('.png', '-inteira.png')
  if (existsSync(path.join(FONTE, inteira))) {
    const img2 = await carregar(inteira)
    const m2 = await img2.metadata()
    const saida = arquivoGerado(id, 'inteira-900')
    await img2.resize(900).webp(WEBP).toFile(path.join(SAIDA, saida))
    arquivos.push(saida)
    tela.inteira = {
      arquivo: `telas/${id}-inteira-900`,
      largura: 900,
      altura: Math.round((900 * m2.height) / m2.width),
    }
  }
  telas.set(arquivo, tela)
}

// A roda antiga (Figma) sai: a roda do hero da home só mostra landing pages.
for (const f of ['roda.webp', 'roda.avif', 'roda-300.webp', 'roda-300.avif'])
  await rm(path.join(SAIDA, f), { force: true })

// Vídeo do SOS: sem os 2s de carregamento, mudo, WebM (VP9) + MP4 (H.264) e o poster.
let video
if (manifest.video) {
  const ffmpeg = (await import('ffmpeg-static')).default
  const ent = path.join(FONTE, manifest.video)
  const ff = (...args) =>
    execFileSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
      stdio: 'inherit',
    })
  const out = (n) => path.join(SAIDA, 'video', n)
  ff(
    '-ss',
    String(CORTE_VIDEO),
    '-i',
    ent,
    '-an',
    '-c:v',
    'libvpx-vp9',
    '-b:v',
    '0',
    '-crf',
    '36',
    '-row-mt',
    '1',
    out('sos.webm'),
  )
  ff(
    '-ss',
    String(CORTE_VIDEO),
    '-i',
    ent,
    '-an',
    '-c:v',
    'libx264',
    '-crf',
    '26',
    '-preset',
    'slow',
    '-pix_fmt',
    'yuv420p',
    '-vf',
    'scale=trunc(iw/2)*2:trunc(ih/2)*2',
    '-movflags',
    '+faststart',
    out('sos.mp4'),
  )
  ff('-ss', String(CORTE_VIDEO), '-i', ent, '-frames:v', '1', out('poster.png'))
  const poster = sharp(out('poster.png'))
  const pm = await poster.metadata()
  await poster.webp(WEBP).toFile(out('sos-poster.webp'))
  await rm(out('poster.png'))
  arquivos.push('video/sos.webm', 'video/sos.mp4', 'video/sos-poster.webp')
  video = {
    webm: `${PUBLICO}/video/sos.webm`,
    mp4: `${PUBLICO}/video/sos.mp4`,
    poster: `${PUBLICO}/video/sos-poster.webp`,
    largura: pm.width,
    altura: pm.height,
  }
}

// Módulo com tipos e dados (nada de caminho local).
const dados = {
  telaBase: manifest.telaBase,
  jornada: manifest.jornada.map((j) => ({
    ...telas.get(j.arquivo),
    fluxo: manifest.fluxos.find((f) => f.telas.some((t) => t.arquivo === j.arquivo))?.titulo ?? '',
    titulo: j.titulo,
    legenda: j.titulo,
    texto: j.texto,
  })),
  fluxos: manifest.fluxos.map((f) => ({
    id: f.id,
    nome: f.titulo,
    descricao: f.descricao,
    telas: f.telas.map((t) => ({ ...telas.get(t.arquivo), titulo: t.titulo, legenda: t.legenda })),
  })),
  capa: manifest.capa.map((a) => telas.get(a).id),
  video,
}
const ids = [...telas.values()].map((t) => t.id)
const lit = (v) => JSON.stringify(v, null, 2)
await mkdir(path.dirname(MODULO), { recursive: true })
await writeFile(
  MODULO,
  `// Gerado por scripts/telas-app.mjs (npm run telas) a partir de
// assets/projetos/amparo-app/amparo-telas/manifest.json. Não editar à mão.

export type IdTelaAmparo = ${ids.map((i) => `'${i}'`).join(' | ')}
export type IdFluxoAmparo = ${manifest.fluxos.map((f) => `'${f.id}'`).join(' | ')}

/** Imagem gerada: \`arquivo\` + \`-450.webp\` / \`-900.webp\` em \`${PUBLICO}/\`. */
export type TelaAmparo = {
  id: IdTelaAmparo
  arquivo: string
  largura: number
  altura: number
  titulo: string
  legenda: string
  inteira?: { arquivo: string; largura: number; altura: number }
}
export type EtapaAmparo = TelaAmparo & { fluxo: string; texto: string }
export type FluxoAmparo = { id: IdFluxoAmparo; nome: string; descricao: string; telas: TelaAmparo[] }
export type VideoAmparo = { webm: string; mp4: string; poster: string; largura: number; altura: number }

export const TAMANHOS_TELA = ${lit(TAMANHOS)} as const

export const amparoApp: {
  telaBase: { largura: number; altura: number }
  jornada: EtapaAmparo[]
  fluxos: FluxoAmparo[]
  capa: IdTelaAmparo[]
  video?: VideoAmparo
} = ${lit(dados)}

/** Todos os arquivos citados (conferidos no prebuild: \`node scripts/telas-app.mjs --conferir\`). */
export const arquivosAmparoApp = ${JSON.stringify(arquivos)}
`,
)

// Nada sobrando na pasta das telas.
const existentes = (await readdir(path.join(SAIDA, 'telas'))).map((n) => `telas/${n}`)
const sobrando = existentes.filter((a) => !arquivos.includes(a))
if (sobrando.length) throw new Error(`sobrando: ${sobrando.join(', ')}`)
console.log(
  `telas: amparo-app ${telas.size} telas, ${conferir()} arquivos${video ? ' + vídeo' : ''}`,
)
