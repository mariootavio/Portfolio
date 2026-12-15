/**
 * og:image (1200×630) de cada case e da /projetos a partir da CapaApresentacao (rodada 28).
 * Roda no fim do `npm run build` (postbuild) ou sozinho (`npm run og`, depois de um build): serve
 * `build/client`, abre a /projetos no Chrome instalado (playwright-core), copia o palco de cada
 * projeto para uma camada de 1200×630 e fotografa. Salva em `public/og/<slug>.png` e
 * `public/og/projetos.png` (versionados) e também em `build/client/og/`.
 * Sem Chrome (ex.: o build da Netlify), avisa e mantém as imagens versionadas.
 * O `og-home.png` é de antes e não é gerado aqui.
 */
import { copyFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const RAIZ = path.resolve(import.meta.dirname, '..')
const PUBLICO = path.join(RAIZ, 'public/og')
const BUILD = path.join(RAIZ, 'build/client/og')

let navegador
try {
  navegador = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
  )
} catch {
  console.warn('og: Chrome não encontrado, mantendo as imagens de public/og.')
  process.exit(0)
}

const servidor = await preview({
  root: RAIZ,
  configFile: false,
  logLevel: 'silent',
  build: { outDir: 'build/client' },
  preview: { port: 4391, strictPort: false },
})
const base = servidor.resolvedUrls.local[0]
await mkdir(PUBLICO, { recursive: true })
await mkdir(BUILD, { recursive: true })

const aba = await navegador.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
await aba.goto(`${base}projetos/`, { waitUntil: 'networkidle' })
await aba.waitForSelector('[data-capa]')
const slugs = await aba.$$eval('[data-capa]', (els) => els.map((e) => e.dataset.capa))

// Camada de 1200×630 por cima da página; o palco copiado ganha a geometria `grande` e textos maiores.
await aba.addStyleTag({
  content: `
#og{position:fixed;inset:0 auto auto 0;width:1200px;height:630px;z-index:2147483647;background:#0a0b0d;overflow:hidden}
#og .palco{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border:0;border-radius:0;clip-path:none!important}
#og > .palco .palco-brilho{opacity:.28!important}
#og > .palco .palco-marca{top:48px;left:56px;font-size:34px;line-height:40px}
#og > .palco .palco-tipo{top:42px;right:48px;height:48px;padding:0 20px;gap:12px;font-size:22px}
#og [data-disp],#og [data-mov]{transform:none!important}
#og .lista{position:absolute;left:64px;top:64px;bottom:64px;width:520px;display:flex;flex-direction:column;justify-content:space-between}
#og .lista h1{font-size:150px!important}
#og .lista p{font-size:26px;line-height:1.3;color:#8a909a;max-width:16em}
#og .lista-palco{position:absolute;right:-40px;bottom:-60px;width:600px;height:450px}
#og .lista-palco .palco{border:1px solid rgb(255 255 255 / .06);border-radius:20px}
`,
})

const fotografar = async (arquivo) => {
  await aba.evaluate(async () => {
    const imgs = [...document.querySelectorAll('#og img')]
    for (const img of imgs) {
      img.loading = 'eager'
      img.sizes = '1200px'
    }
    await Promise.all(imgs.map((img) => img.decode().catch(() => {})))
    await document.fonts.ready
  })
  await aba.screenshot({
    path: path.join(PUBLICO, arquivo),
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  })
  await copyFile(path.join(PUBLICO, arquivo), path.join(BUILD, arquivo))
  console.log(`og: public/og/${arquivo}`)
}

for (const slug of slugs) {
  await aba.evaluate((s) => {
    document.getElementById('og')?.remove()
    const camada = document.createElement('div')
    camada.id = 'og'
    const palco = document.querySelector(`[data-capa="${s}"]`).cloneNode(true)
    palco.classList.add('palco--grande')
    palco.removeAttribute('style')
    palco.style.setProperty(
      '--cor',
      getComputedStyle(document.querySelector(`[data-capa="${s}"]`)).getPropertyValue('--cor'),
    )
    camada.append(palco)
    document.body.append(camada)
  }, slug)
  await fotografar(`${slug}.png`)
}

// /projetos: pílula, título com a contagem e subtítulo à esquerda; o palco do 1º projeto sangrando à direita.
await aba.evaluate((s) => {
  document.getElementById('og')?.remove()
  const camada = document.createElement('div')
  camada.id = 'og'
  const lista = document.createElement('div')
  lista.className = 'lista'
  const topo = document.createElement('div')
  topo.append(document.querySelector('main .rotulo-pilula').cloneNode(true))
  const h1 = document.querySelector('main h1').cloneNode(true)
  h1.style.marginTop = '20px'
  topo.append(h1)
  lista.append(topo, document.querySelector('[data-hero-sub]').cloneNode(true))
  const caixa = document.createElement('div')
  caixa.className = 'lista-palco'
  const original = document.querySelector(`[data-capa="${s}"]`)
  const palco = original.cloneNode(true)
  palco.style.setProperty('--cor', getComputedStyle(original).getPropertyValue('--cor'))
  caixa.append(palco)
  camada.append(caixa, lista)
  document.body.append(camada)
}, slugs[0])
await fotografar('projetos.png')

await navegador.close()
await new Promise((ok) => servidor.httpServer.close(ok))
