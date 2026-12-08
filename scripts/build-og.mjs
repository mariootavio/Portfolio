/**
 * Imagens de compartilhamento (OG 1200×630) da home e de cada case: fundo preto, captura do
 * projeto num bloco na cor do cliente, nome em Archivo condensada e `MO_`. Renderiza com o
 * Chrome instalado (playwright-core). `npm run og` → `public/og/`.
 */
import { mkdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const raiz = process.cwd()
const saida = path.join(raiz, 'public/og')
await mkdir(saida, { recursive: true })

const vite = await createServer({
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  appType: 'custom',
})
const { projetos } = await vite.ssrLoadModule('/app/content/projetos.ts')
await vite.close()

const b64 = async (p) => (await readFile(path.join(raiz, p))).toString('base64')
const archivo = await b64(
  'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
)
const mono = await b64(
  'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
)

const pagina = ({ titulo, linha, imagem, cor }) => `<!doctype html><html><head><style>
@font-face{font-family:A;src:url(data:font/woff2;base64,${archivo}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:M;src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:500}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0a0b0d;color:#fff;font-family:A;overflow:hidden;position:relative}
.grade{position:absolute;inset:0;background-image:linear-gradient(90deg,#1f232b 1px,transparent 1px);background-size:100px 100%;opacity:.6}
.txt{position:absolute;left:64px;top:64px;bottom:64px;width:560px;display:flex;flex-direction:column;justify-content:space-between}
.mo{font:800 40px/1 A;font-stretch:62%;letter-spacing:.02em}.mo i{display:inline-block;width:20px;height:8px;background:#2b59ff;margin-left:4px}
.rot{font:500 18px/1.3 M;color:#8fb0ff;text-transform:uppercase;letter-spacing:.06em}
h1{font:800 ${'${tamanho}'}px/.86 A;font-stretch:62%;text-transform:uppercase;margin-top:16px}
.cap{position:absolute;right:0;top:64px;bottom:0;width:520px;background:${'${cor}'};border-radius:24px 0 0 0;padding:40px 0 0 40px}
.cap img{width:100%;height:100%;object-fit:cover;object-position:top left;border-radius:12px 0 0 0;display:block}
</style></head><body><div class="grade"></div>
<div class="cap"><img src="${imagem}"></div>
<div class="txt"><div class="mo">MO<i></i></div><div><p class="rot">${linha}</p><h1>${titulo}</h1></div></div>
</body></html>`

const navegador = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
})
const aba = await navegador.newPage({ viewport: { width: 1200, height: 630 } })

const itens = [
  {
    arquivo: 'og-home.png',
    titulo: 'MARIO OTAVIO',
    linha: 'Desenvolvedor Full-stack &amp; UX/UI Designer',
    imagem: 'projetos/vision2b/capa.webp',
    cor: '#2b59ff',
  },
  ...projetos.map((p) => ({
    arquivo: `og-${p.slug}.png`,
    titulo: p.nome,
    linha: `${p.tipo} · ${p.categoria}`,
    imagem: `projetos/${p.slug}/${p.tipo === 'App' ? 'roda' : 'capa'}.webp`,
    cor: p.cor ?? '#121419',
  })),
]

for (const it of itens) {
  const img = `data:image/webp;base64,${await b64(`public/images/${it.imagem}`)}`
  const tamanho = it.titulo.length > 14 ? 96 : it.titulo.length > 9 ? 128 : 160
  const html = pagina({ ...it, imagem: img })
    .replace('${tamanho}', String(tamanho))
    .replace('${cor}', it.cor)
  await aba.setContent(html, { waitUntil: 'load' })
  await aba.evaluate(() => document.fonts.ready)
  await aba.screenshot({ path: path.join(saida, it.arquivo) })
  console.log(it.arquivo)
}
await navegador.close()
