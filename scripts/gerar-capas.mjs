/**
 * Capas dos cards da /projetos e og:image (rodada 30). `npm run capas`. Não roda no build (nem na
 * Netlify): as imagens ficam versionadas.
 * 1. Prepara as imagens de base (`preparar-capas.mjs`: capa-desktop, telas de 390px, ruído).
 * 2. Recorta, da captura longa (`assets/projetos/<slug>/original/home.png`), os trechos do
 *    `mosaico` de cada projeto em `assets/projetos/<slug>/recortes/<i>.webp`.
 * 3. Abre o servidor de desenvolvimento com a rota interna `/capa-preview/:slug` (`CAPA_PREVIEW=1`)
 *    e fotografa cada capa (960×1280) com o Chrome instalado (playwright-core):
 *    `public/projetos/<slug>/capa-card.webp` (qualidade 82) e `capa-card-480.webp`.
 * 4. Do mesmo jeito, o og:image de cada case (`public/og/<slug>.png`) e o da /projetos.
 * O servidor de desenvolvimento é usado no lugar do `vite preview` porque a rota de prévia não
 * existe no build final.
 */
import { spawn, execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { createServer } from 'vite'

const RAIZ = path.resolve(import.meta.dirname, '..')
const PORTA = 4392
const so = process.argv.slice(2) // opcional: só estes slugs

execSync('node scripts/preparar-capas.mjs', { cwd: RAIZ, stdio: 'inherit' })

const vite = await createServer({
  root: RAIZ,
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  appType: 'custom',
})
const { projetos } = await vite.ssrLoadModule('/app/content/projetos.ts')
await vite.close()
const alvos = projetos.filter((p) => !so.length || so.includes(p.slug))

// 2. Recortes do mosaico.
for (const p of alvos) {
  if (!p.mosaico) continue
  const original = path.join(RAIZ, `assets/projetos/${p.slug}/original/home.png`)
  const pasta = path.join(RAIZ, `assets/projetos/${p.slug}/recortes`)
  await mkdir(pasta, { recursive: true })
  const { width, height } = await sharp(original).metadata()
  for (const [i, r] of p.mosaico.entries()) {
    if (r.origem !== 'desktop') throw new Error(`${p.slug}: recorte mobile sem captura mobile`)
    const h = Math.min(r.h, height - r.y)
    await sharp(original)
      .extract({ left: 0, top: r.y, width, height: h })
      .resize(1200)
      .webp({ quality: 86 })
      .toFile(path.join(pasta, `${i}.webp`))
  }
  console.log(`capas: ${p.mosaico.length} recortes de ${p.slug}`)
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

async function foto(url, w, h) {
  const aba = await navegador.newPage({
    viewport: { width: w, height: h },
    reducedMotion: 'reduce',
  })
  await aba.goto(url, { waitUntil: 'networkidle' })
  await aba.waitForSelector('[data-capa-pronta]', { timeout: 60000 })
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
  const buf = await aba.screenshot({ clip: { x: 0, y: 0, width: w, height: h } })
  await aba.close()
  return buf
}

try {
  // Aquecimento: na 1ª visita o Vite otimiza as dependências e recarrega a página.
  await foto(`${base}/capa-preview/${alvos[0].slug}`, 960, 1280).catch(() => {})
  for (const p of alvos) {
    const pasta = path.join(RAIZ, `public/projetos/${p.slug}`)
    await mkdir(pasta, { recursive: true })
    const capa = await foto(`${base}/capa-preview/${p.slug}`, 960, 1280)
    await sharp(capa).webp({ quality: 82 }).toFile(path.join(pasta, 'capa-card.webp'))
    await sharp(capa)
      .resize(480)
      .webp({ quality: 82 })
      .toFile(path.join(pasta, 'capa-card-480.webp'))
    const og = await foto(`${base}/capa-preview/${p.slug}?og=1`, 1200, 630)
    await writeFile(path.join(RAIZ, `public/og/${p.slug}.png`), og)
    console.log(`capas: ${p.slug} (${p.capaFormato})`)
  }
  if (!so.length) {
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
