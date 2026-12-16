/**
 * Capas dos cards da /projetos e og:image (rodadas 30 a 32). `npm run capas`. Não roda no build (nem na
 * Netlify): as imagens ficam versionadas.
 * 1. Prepara as imagens de base (`preparar-capas.mjs`: capa-desktop, telas de 390px, ruído).
 * 2. Sites: recorta as 5 células do bento (`bento` em `projetos.ts`) das capturas originais
 *    (`assets/projetos/<slug>/original/<pagina>.png`), em "cover" na proporção da célula e em 2x
 *    do tamanho dela: `assets/projetos/<slug>/bento/<A–E>.webp`.
 * 3. Abre o servidor de desenvolvimento com a rota interna `/capa-preview/:slug` (`CAPA_PREVIEW=1`)
 *    e fotografa cada capa (1280×960) com o Chrome instalado (playwright-core); nas dos apps, espera
 *    a tela real ser posicionada na mão (`data-aguarda` sem `data-pronto`; a mão vem do `npm run mao`):
 *    `public/projetos/<slug>/capa-card.webp` (qualidade 82) e `capa-card-640.webp`.
 *    Antes, nos apps (rodada 43), as camadas da capa viva (`CapaAppViva`), que a própria capa
 *    estática usa parada: `capa-fundo.webp` (1x), `capa-fileira-<n>.webp` e `capa-mao.webp`
 *    (1,5x, transparentes: fotografadas com `omitBackground` e o resto da página escondido).
 * 4. Do mesmo jeito, o og:image de cada case (`public/og/<slug>.png`) e o da /projetos.
 * O servidor de desenvolvimento é usado no lugar do `vite preview` porque a rota de prévia não
 * existe no build final.
 */
import { spawn, execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { createServer } from 'vite'

const RAIZ = path.resolve(import.meta.dirname, '..')
const PORTA = 4392
// Opcional: só estes slugs (`npm run capas -- amparo-app lava-jato-carlinhos`, ou
// `-- --only amparo-app,lava-jato-carlinhos`); `projetos` refaz o og da /projetos.
const so = process.argv
  .slice(2)
  .filter((a) => a !== '--only')
  .flatMap((a) => a.split(','))
  .filter(Boolean)

execSync('node scripts/preparar-capas.mjs', { cwd: RAIZ, stdio: 'inherit' })

const vite = await createServer({
  root: RAIZ,
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  appType: 'custom',
})
const { projetos } = await vite.ssrLoadModule('/app/content/projetos.ts')
const { CELULAS, caixaCelula } = await vite.ssrLoadModule('/app/components/projeto/capaTamanho.ts')
const { TIRA_H, tiraW } = await vite.ssrLoadModule('/app/components/projeto/capaFileiras.ts')
await vite.close()
const alvos = projetos.filter((p) => !so.length || so.includes(p.slug))

// 2. Células do bento (sites), em 2x da célula.
for (const p of alvos) {
  if (!p.bento) continue
  await rm(path.join(RAIZ, `assets/projetos/${p.slug}/recortes`), { recursive: true, force: true })
  const pasta = path.join(RAIZ, `assets/projetos/${p.slug}/bento`)
  await rm(pasta, { recursive: true, force: true })
  await mkdir(pasta, { recursive: true })
  for (const k of CELULAS) {
    const r = p.bento[k]
    const original = path.join(RAIZ, `assets/projetos/${p.slug}/original/${r.pagina}.png`)
    const { width: OW, height: OH } = await sharp(original, { limitInputPixels: false }).metadata()
    const { width: w, height: h } = caixaCelula(k)
    const alvo = w / h
    const altura = Math.min(r.h, OH - r.y)
    // Mais largo que a célula: corta as laterais em volta de `x`; senão, a largura toda do topo.
    const ex =
      OW / altura > alvo
        ? (() => {
            const ew = Math.round(altura * alvo)
            const cx = (r.x ?? 0.5) * OW
            const left = Math.max(0, Math.min(OW - ew, Math.round(cx - ew / 2)))
            return { left, top: r.y, width: ew, height: altura }
          })()
        : { left: 0, top: r.y, width: OW, height: Math.round(OW / alvo) }
    await sharp(original, { limitInputPixels: false })
      .extract(ex)
      .resize(w * 2, h * 2)
      .webp({ quality: 86 })
      .toFile(path.join(pasta, `${k}.webp`))
  }
}

// 3 e 4. Servidor de desenvolvimento com a rota de prévia.
const servidor = spawn(`npx react-router dev --port ${PORTA} --strictPort`, {
  cwd: RAIZ,
  shell: true,
  env: { ...process.env, CAPA_PREVIEW: '1' },
})
await new Promise((ok, erro) => {
  const t = setTimeout(() => erro(new Error('servidor de desenvolvimento não subiu')), 60000)
  servidor.stdout.on('data', (d) => {
    if (String(d).includes(`${PORTA}`)) {
      clearTimeout(t)
      ok()
    }
  })
})
/** Derruba o servidor: no Windows, quem escuta a porta (o `taskkill` da árvore nem sempre alcança). */
const parar = () => {
  try {
    if (process.platform !== 'win32') return void servidor.kill('SIGTERM')
    const pids = new Set(
      execSync('netstat -ano', { encoding: 'utf8' })
        .split('\n')
        .filter((l) => l.includes(`:${PORTA} `) && /LISTEN/.test(l))
        .map((l) => l.trim().split(/\s+/).pop()?.trim()),
    )
    // `process.kill` (TerminateProcess) e não `taskkill`, que depende do WMI e falha em algumas máquinas.
    for (const pid of [servidor.pid, ...pids].map(Number).filter(Boolean))
      try {
        process.kill(pid)
      } catch {}
  } catch {}
}

const base = `http://localhost:${PORTA}`
const navegador = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
)

async function foto(url, w, h, { dpr = 1, transparente = false } = {}) {
  const aba = await navegador.newPage({
    viewport: { width: w, height: h },
    deviceScaleFactor: dpr,
    reducedMotion: 'reduce',
  })
  await aba.goto(url, { waitUntil: 'networkidle' })
  if (transparente)
    await aba.addStyleTag({
      content:
        'html,body{background:transparent!important}body *{visibility:hidden!important}[data-capa-pronta],[data-capa-pronta] *{visibility:visible!important}',
    })
  await aba.waitForSelector('[data-capa-pronta]', { timeout: 60000 })
  // Capas dos apps (rodada 42): espera a tela real carregar e entrar na mão.
  await aba.waitForFunction(
    () => !document.querySelector('[data-aguarda]:not([data-pronto])'),
    null,
    {
      timeout: 60000,
    },
  )
  await aba.evaluate(async () => {
    const imgs = [...document.querySelectorAll('[data-capa-pronta] img')]
    await Promise.all(
      imgs.map((i) =>
        (i.complete ? i.decode() : new Promise((ok) => (i.onload = ok))).catch(() => {}),
      ),
    )
    await document.fonts.ready
  })
  await aba.waitForTimeout(300)
  const buf = await aba.screenshot({
    clip: { x: 0, y: 0, width: w, height: h },
    omitBackground: transparente,
  })
  await aba.close()
  return buf
}

try {
  // Aquecimento: na 1ª visita o Vite otimiza as dependências e recarrega a página.
  await foto(`${base}/capa-preview/${(alvos[0] ?? projetos[0]).slug}`, 1280, 960).catch(() => {})
  for (const p of alvos) {
    const pasta = path.join(RAIZ, `public/projetos/${p.slug}`)
    await mkdir(pasta, { recursive: true })
    if (p.cena) {
      const url = `${base}/capa-preview/${p.slug}?camada=`
      const fundo = await foto(`${url}fundo`, 1280, 960)
      await sharp(fundo).webp({ quality: 85 }).toFile(path.join(pasta, 'capa-fundo.webp'))
      for (const [i, telas] of p.cena.fileiras.entries()) {
        const w = tiraW(p.cena.proporcaoFileiras, telas.length)
        const tira = await foto(`${url}fileira&i=${i}`, w, TIRA_H, { dpr: 1.5, transparente: true })
        await sharp(tira)
          .webp({ quality: 82, alphaQuality: 90 })
          .toFile(path.join(pasta, `capa-fileira-${i}.webp`))
      }
      const mao = await foto(`${url}mao`, 1280, 960, { dpr: 1.5, transparente: true })
      await sharp(mao)
        .webp({ quality: 85, alphaQuality: 95 })
        .toFile(path.join(pasta, 'capa-mao.webp'))
    }
    const capa = await foto(`${base}/capa-preview/${p.slug}`, 1280, 960)
    await sharp(capa).webp({ quality: 82 }).toFile(path.join(pasta, 'capa-card.webp'))
    await sharp(capa)
      .resize(640)
      .webp({ quality: 82 })
      .toFile(path.join(pasta, 'capa-card-640.webp'))
    await rm(path.join(pasta, 'capa-card-480.webp'), { force: true })
    const og = await foto(`${base}/capa-preview/${p.slug}?og=1`, 1200, 630)
    await writeFile(path.join(RAIZ, `public/og/${p.slug}.png`), og)
    console.log(`capas: ${p.slug}`)
  }
  if (!so.length || so.includes('projetos')) {
    await writeFile(
      path.join(RAIZ, 'public/og/projetos.png'),
      await foto(`${base}/capa-preview/projetos`, 1200, 630),
    )
    console.log('capas: og da /projetos')
  }
} finally {
  await navegador.close()
  parar()
}
if (!existsSync(path.join(RAIZ, 'public/og/projetos.png'))) process.exitCode = 1
process.exit()
