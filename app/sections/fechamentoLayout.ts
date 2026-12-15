import { caixaDaForma } from '~/components/ui/formasPontos'

/**
 * Posições medidas do CTA final (rodadas 21 e 23): os símbolos do banner azul e os itens da fase
 * preta. As duas dependem de onde o texto cai (o título ocupa quase a largura toda e a altura da
 * tela varia), então são calculadas a cada refresh, com o texto lido por Range (o retângulo das
 * letras, não o da caixa).
 */
type Ret = { l: number; t: number; r: number; b: number }

const cruza = (a: Ret, b: Ret) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t

/** Pílula do header (920px, top 16–80). */
const PILULA = 920

/** Retângulos do texto de `els`, relativos a `ref`, com `m` px de folga. */
function areasDoTexto(els: Element[], ref: DOMRect, m: number): Ret[] {
  const faixa = document.createRange()
  return els.map((el) => {
    faixa.selectNodeContents(el)
    const b = faixa.getBoundingClientRect()
    return {
      l: b.left - ref.left - m,
      t: b.top - ref.top - m,
      r: b.right - ref.left + m,
      b: b.bottom - ref.top + m,
    }
  })
}

/** Zona do header: no desktop a pílula no meio; abaixo de 1024px, a barra na largura toda. */
const zonaHeader = (W: number, fundo: number): Ret =>
  W >= 1024
    ? { l: W / 2 - PILULA / 2 - 16, t: -1e4, r: W / 2 + PILULA / 2 + 16, b: fundo }
    : { l: -1e4, t: -1e4, r: 1e4, b: fundo }

// ── Banner azul: os 2 símbolos de "O que eu faço" ─────────────────────────────────────────────

export type PosSimbolo = { forma: number; x: number; y: number; s: number }

/** Os mesmos de "O que eu faço": 0 = `</>` (Full-stack), 8 = tela com cursor (UX/UI). */
export const FORMA_CODIGO = 0
export const FORMA_TELA = 8

/** Distância livre entre a parte desenhada do símbolo e o texto (título, subtítulo e botão). */
const FOLGA_SIMBOLO = 60
const FOLGA_SIMBOLO_MOBILE = 40

/**
 * `</>` no canto de cima à esquerda e a tela no de baixo à direita (mobile: só o `</>`, no alto).
 * Do maior tamanho para o menor (passo da grade), a parte desenhada da forma (`caixaDaForma`)
 * encosta no canto e não pode cruzar o texto (+ folga) nem a pílula do header. Em cima, se o canto
 * não der, ela pode começar logo abaixo do header. Se nem o mínimo couber, o símbolo não entra.
 */
export function posicionarSimbolos(banner: HTMLElement, conteudo: HTMLElement): PosSimbolo[] {
  const W = banner.clientWidth
  const H = banner.clientHeight
  if (!W || !H) return []
  const mobile = W < 768
  const G = window.matchMedia('(min-width: 1024px)').matches ? 13 : 10
  // O símbolo se encaixa na grade dentro do bloco (até 1 passo): a folga já conta com isso.
  const folga = (mobile ? FOLGA_SIMBOLO_MOBILE : FOLGA_SIMBOLO) + G
  const barreiras = areasDoTexto(
    [...conteudo.querySelectorAll('h2, p, a')],
    banner.getBoundingClientRect(),
    folga,
  )
  const topoHeader = 96
  barreiras.push(zonaHeader(W, mobile ? topoHeader - 4 : topoHeader))

  const pad = mobile ? 20 : Math.max(24, Math.round(W * 0.03))
  const smax = mobile ? Math.min(200, W * 0.5) : Math.min(520, W * 0.3)
  const smin = mobile ? 110 : 150

  const lista: { forma: number; canto: 'cima' | 'baixo' }[] = mobile
    ? [{ forma: FORMA_CODIGO, canto: 'cima' }]
    : [
        { forma: FORMA_CODIGO, canto: 'cima' },
        { forma: FORMA_TELA, canto: 'baixo' },
      ]

  const out: PosSimbolo[] = []
  for (const { forma, canto } of lista) {
    const c = caixaDaForma(forma)
    for (let s = Math.floor(smax / G) * G; s >= smin; s -= G) {
      const cw = (c.r - c.l) * s
      const ch = (c.b - c.t) * s
      const origens: [number, number][] =
        canto === 'cima'
          ? [
              [pad, pad],
              [pad, topoHeader],
            ]
          : [[W - pad - cw, H - pad - ch]]
      const ok = origens
        .map(([l, t]) => ({ l, t, r: l + cw, b: t + ch }))
        .find((d) => d.t >= 0 && d.b <= H && !barreiras.some((b) => cruza(d, b)))
      if (!ok) continue
      out.push({
        forma,
        x: Math.round((ok.l - c.l * s) / G) * G,
        y: Math.round((ok.t - c.t * s) / G) * G,
        s,
      })
      barreiras.push({ l: ok.l - 48, t: ok.t - 48, r: ok.r + 48, b: ok.b + 48 })
      break
    }
  }
  return out
}

// ── Fase preta: capturas e pílulas pela seção inteira ─────────────────────────────────────────

/** Folga em volta das frases (rodada 23: ~60px; 40 no mobile). */
const FOLGA_TEXTO = 60
const FOLGA_TEXTO_MOBILE = 40
/** Vão mínimo entre dois itens. */
const VAO = 14
/** Corte máximo na borda esquerda/direita (fração da largura do item): só um corte leve. */
const CORTE = 0.12

/** Pseudoaleatório fixo (as posições não mudam entre visitas nem entre refreshes). */
const sorteio = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Distribui os itens (`[data-asset]`, na ordem do DOM: capturas e pílulas alternadas) pela seção
 * inteira, fora da área das frases. A tela vira uma grade de células (≈ 230 × 150px no desktop,
 * 3 colunas no mobile) e cada célula ganha um ponto sorteado perto do centro; as células são
 * percorridas numa ordem embaralhada e cada uma recebe o primeiro item ainda livre que cabe ali
 * (a captura que não cabe dá lugar a uma pílula, que é menor). Um item cabe se não cruza:
 * - as frases + a folga (contando a subida da paralaxe até a fuga, `subida[prof]`, e a flutuação
 *   de ±8px);
 * - a pílula do header;
 * - outro item (+ `VAO`);
 * - as bordas, a não ser por um corte leve dos lados e embaixo (`CORTE`).
 * As colisões usam a caixa já girada e escalada do item.
 * O item que não couber em nenhuma célula fica escondido (sem `data-posto`: `display: none`). Posições por `left/top` em px; o giro e
 * a escala ficam no `transform` do próprio item (do React).
 */
export function espalharAssets(
  palco: HTMLElement,
  textos: Element[],
  subida: readonly number[],
  obstaculos: Element[] = [],
) {
  const W = palco.clientWidth
  const H = palco.clientHeight
  if (!W || !H) return
  const mobile = W < 768
  const P = palco.getBoundingClientRect()
  const areas = areasDoTexto(textos, P, mobile ? FOLGA_TEXTO_MOBILE : FOLGA_TEXTO)
  for (const el of obstaculos) {
    const b = el.getBoundingClientRect()
    areas.push({ l: b.left - P.left, t: b.top - P.top, r: b.right - P.left, b: b.bottom - P.top })
  }
  areas.push(zonaHeader(W, mobile ? 84 : 88))

  const itens = [...palco.querySelectorAll<HTMLElement>('[data-asset]')]
  // Todos visíveis (no layout) para medir; o que não couber volta a sumir no fim.
  for (const el of itens) el.setAttribute('data-posto', '')
  // Tamanho do layout (para left/top) e da caixa já girada e escalada (para as colisões; o giro
  // é em torno do centro, então as duas têm o mesmo centro).
  const livres = itens.map((el) => {
    const b = el.getBoundingClientRect()
    return {
      el,
      w: el.offsetWidth,
      h: el.offsetHeight,
      bw: b.width,
      bh: b.height,
      prof: Number(el.closest<HTMLElement>('[data-prof]')?.dataset.prof ?? 0),
    }
  })
  const postos: Ret[] = []

  const cols = mobile ? 3 : Math.max(4, Math.round(W / 220))
  const lins = mobile ? Math.max(6, Math.round(H / 120)) : Math.max(5, Math.round(H / 135))
  const cw = W / cols
  const ch = H / lins
  // Pontos de teste dentro de cada célula: o sorteado primeiro, depois 8 em volta (até ±35%).
  const VIZ = [
    [0, 0],
    [-0.35, 0],
    [0.35, 0],
    [0, -0.35],
    [0, 0.35],
    [-0.3, -0.3],
    [0.3, -0.3],
    [-0.3, 0.3],
    [0.3, 0.3],
  ]
  const celulas: { x: number; y: number; k: number }[] = []
  for (let j = 0; j < lins; j++)
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i
      celulas.push({
        x: (i + 0.5 + (sorteio(k) - 0.5) * 0.4) * cw,
        y: (j + 0.5 + (sorteio(k + 99) - 0.5) * 0.4) * ch,
        k: sorteio(k + 7),
      })
    }
  celulas.sort((a, b) => a.k - b.k)

  const cabe = (x: number, y: number, bw: number, bh: number, prof: number) => {
    const r = { l: x - bw / 2, t: y - bh / 2, r: x + bw / 2, b: y + bh / 2 }
    // Bordas: só um corte leve (`CORTE`) dos lados e embaixo; em cima, inteiro.
    if (r.l < -bw * CORTE || r.r > W + bw * CORTE || r.t < 6 || r.b > H + bh * CORTE) return null
    // A paralaxe sobe o item até `subida`; flutuação ±8.
    const ocupa = { l: r.l, r: r.r, t: r.t + Math.min(0, subida[prof] ?? 0) - 8, b: r.b + 8 }
    if (areas.some((a) => cruza(ocupa, a))) return null
    const corpo = { l: r.l - VAO, r: r.r + VAO, t: r.t - VAO, b: r.b + VAO }
    return postos.some((p) => cruza(corpo, p)) ? null : r
  }

  for (const c of celulas) {
    let achou: { idx: number; x: number; y: number; r: Ret } | null = null
    for (const [dx, dy] of VIZ) {
      const x = c.x + dx * cw
      const y = c.y + dy * ch
      const idx = livres.findIndex((it) => cabe(x, y, it.bw, it.bh, it.prof))
      if (idx >= 0) {
        const it = livres[idx]
        achou = { idx, x, y, r: cabe(x, y, it.bw, it.bh, it.prof)! }
        break
      }
    }
    if (!achou) continue
    const { el, w, h } = livres[achou.idx]
    livres.splice(achou.idx, 1)
    el.style.left = `${Math.round(achou.x - w / 2)}px`
    el.style.top = `${Math.round(achou.y - h / 2)}px`
    postos.push(achou.r)
  }
  for (const { el } of livres) el.removeAttribute('data-posto')
}
