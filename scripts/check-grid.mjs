/**
 * Confere o container (DESIGN §5): 1440px em viewport ≥ 1500px, 1280px abaixo disso.
 * Rola a página inteira e lista o conteúdo visível (texto, imagem, ícone, botão) que sai da faixa
 * do container. Adaptado do check-grid.mjs do Amparo (lá era 1280 fixo).
 *
 * Uso: node scripts/check-grid.mjs <url> [larguras=1920,1500,1440,1280]
 * Precisa do site rodando (`npm run dev` ou `npm run preview`) e do Chrome (CHROME_PATH).
 */
import { chromium } from 'playwright-core'

const [url = 'http://localhost:5173/', widthsArg = '1920,1500,1440,1280'] = process.argv.slice(2)
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'

/** Largura do container pela regra do DESIGN: corte em 1500px. */
const containerPara = (w) => (w >= 1500 ? 1440 : 1280)

const browser = await chromium.launch({ executablePath: CHROME })
let falhas = 0
for (const w of widthsArg.split(',').map(Number)) {
  const page = await browser.newPage({ viewport: { width: w, height: 1200 } })
  await page.addInitScript(() => sessionStorage.setItem('mo:boot', '1'))
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)

  // 1) o token --container bate com a regra do corte?
  const token = await page.evaluate(() =>
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--container')),
  )
  const esperado = containerPara(w)
  if (token !== esperado) {
    falhas++
    console.log(`\n${w}px: --container = ${token}px, esperado ${esperado}px`)
  }

  // 2) conteúdo fora da faixa do container
  const found = new Map()
  const H = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < H; y += 600) {
    await page.evaluate(
      (y) => window.__lenis?.scrollTo(y, { immediate: true, force: true }) ?? scrollTo(0, y),
      y,
    )
    await page.waitForTimeout(250)
    const hits = await page.evaluate(() => {
      const cs0 = getComputedStyle(document.documentElement)
      const g = parseFloat(cs0.getPropertyValue('--container')) || 1280
      const gutter = parseFloat(cs0.getPropertyValue('--gutter')) || 32
      // Em telas menores que container + 2 gutters, a faixa é a área útil sem o gutter.
      const faixa = Math.min(g, innerWidth - gutter * 2)
      const min = (innerWidth - faixa) / 2 - 1
      const max = innerWidth - min
      const out = []
      for (const el of document.querySelectorAll('main *, footer *')) {
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.bottom < 0 || r.top > innerHeight) continue
        const cs = getComputedStyle(el)
        if (cs.visibility === 'hidden' || +cs.opacity === 0) continue
        if (el.closest('[aria-hidden="true"]')) continue
        const isContent =
          ['IMG', 'BUTTON', 'A', 'H1', 'H2', 'H3', 'P', 'LI'].includes(el.tagName) ||
          (el.tagName === 'svg' && r.width < 64)
        if (!isContent) continue
        // conteúdo recortado por um ancestral (roda, marquee, viewer) não conta como "vazando"
        let clipped = false
        for (let a = el.parentElement; a; a = a.parentElement) {
          if (/(hidden|clip|auto)/.test(getComputedStyle(a).overflowX)) {
            const ar = a.getBoundingClientRect()
            if (ar.left >= min && ar.right <= max) clipped = true
            break
          }
        }
        if (clipped) continue
        if (r.left < min || r.right > max) {
          const sec =
            el.closest('section,footer')?.id || el.closest('section,footer')?.tagName || '-'
          out.push(
            `${sec} ${el.tagName}.${String(el.className).slice(0, 40)} [${Math.round(r.left)}–${Math.round(r.right)}]`,
          )
        }
      }
      return out
    })
    hits.forEach((h) => found.set(h.replace(/\[.*\]/, ''), h))
  }
  falhas += found.size
  console.log(`\n${w}px (container ${esperado}): ${found.size} elementos fora do container`)
  ;[...found.values()].slice(0, 40).forEach((h) => console.log('  ' + h))
  await page.close()
}
await browser.close()
process.exit(falhas ? 1 : 0)
