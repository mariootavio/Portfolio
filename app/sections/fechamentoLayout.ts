import { caixaDaForma } from '~/components/ui/formasPontos'

/**
 * Símbolos de pontos do banner azul do CTA final (rodada 21), no lugar dos objetos 3D: dev (`</>`
 * com linhas de código, em faixa larga) no canto de cima à esquerda e tela (navegador) no de baixo
 * à direita. Mobile (< 768px): só o dev, menor, no alto.
 * O título ocupa quase a largura toda: entre o header e ele sobra uma faixa baixa. Quando o dev não
 * cabe ali num tamanho legível (`MIN_CIMA`), ele vai para o canto de baixo à esquerda, ao lado do
 * texto e do botão (acontece de 1280 a 1920×900; em 1920×1080 e no mobile fica em cima).
 *
 * Posição medida (não fixa) porque o título ocupa quase a largura toda e a altura da tela muda:
 * para cada símbolo, do maior tamanho para o menor (passo da grade), a parte desenhada da forma
 * (`caixaDaForma`, não o quadrado todo) encosta no canto e precisa ficar a `FOLGA` px do texto
 * (título, subtítulo e botão, retângulos do texto por Range) e fora da pílula do header. O primeiro
 * tamanho que cabe fica; se nem o mínimo couber, o símbolo não entra.
 */
export type PosSimbolo = { forma: number; x: number; y: number; s: number }

type Ret = { l: number; t: number; r: number; b: number }

export const FORMA_DEV = 9
export const FORMA_TELA = 10

/** Distância livre entre a parte desenhada do símbolo e o texto. */
const FOLGA = 80
const FOLGA_MOBILE = 48
/** Tamanho mínimo do dev na faixa de cima (abaixo disso o `</>` fica com ~6 pontos de altura). */
const MIN_CIMA = 360
/** Pílula do header (920px, top 16–80), com folga. */
const PILULA = 920

const cruza = (a: Ret, b: Ret) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t

export function posicionarSimbolos(banner: HTMLElement, conteudo: HTMLElement): PosSimbolo[] {
  const W = banner.clientWidth
  const H = banner.clientHeight
  if (!W || !H) return []
  const mobile = W < 768
  const G = window.matchMedia('(min-width: 1024px)').matches ? 13 : 10
  // O símbolo se encaixa na grade dentro do bloco (até 1 passo): a folga já conta com isso.
  const folga = (mobile ? FOLGA_MOBILE : FOLGA) + G
  const ref = banner.getBoundingClientRect()
  const faixa = document.createRange()
  const barreiras: Ret[] = [...conteudo.querySelectorAll('h2, p, a')].map((el) => {
    faixa.selectNodeContents(el)
    const b = faixa.getBoundingClientRect()
    return {
      l: b.left - ref.left - folga,
      t: b.top - ref.top - folga,
      r: b.right - ref.left + folga,
      b: b.bottom - ref.top + folga,
    }
  })
  // Header: no desktop a pílula no meio; abaixo de 1024px, a barra na largura toda.
  const topoHeader = 96
  barreiras.push(
    W >= 1024
      ? { l: W / 2 - PILULA / 2 - 16, t: -1e4, r: W / 2 + PILULA / 2 + 16, b: topoHeader }
      : { l: -1e4, t: -1e4, r: 1e4, b: topoHeader - 4 },
  )

  const pad = mobile ? 20 : Math.max(24, Math.round(W * 0.03))
  const smax = mobile ? Math.min(220, W * 0.56) : Math.min(520, W * 0.3)
  const smin = mobile ? 110 : 200

  // Cada símbolo tenta os cantos na ordem; o tela vem primeiro (o dev de baixo desvia dele).
  type Canto = 'cima' | 'baixoEsq' | 'baixoDir'
  const lista: { forma: number; cantos: Canto[] }[] = mobile
    ? [{ forma: FORMA_DEV, cantos: ['cima'] }]
    : [
        { forma: FORMA_TELA, cantos: ['baixoDir'] },
        { forma: FORMA_DEV, cantos: ['cima', 'baixoEsq'] },
      ]

  const out: PosSimbolo[] = []
  for (const { forma, cantos } of lista) {
    const c = caixaDaForma(forma)
    cantos.some((canto) => {
      const minimo = canto === 'cima' && !mobile ? MIN_CIMA : smin
      for (let s = Math.floor(smax / G) * G; s >= minimo; s -= G) {
        const cw = (c.r - c.l) * s
        const ch = (c.b - c.t) * s
        // Onde a parte desenhada pode encostar: no canto, ou logo abaixo do header.
        const origens: [number, number][] =
          canto === 'cima'
            ? [
                [pad, pad],
                [pad, topoHeader],
              ]
            : canto === 'baixoEsq'
              ? [[pad, H - pad - ch]]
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
        // Os próximos símbolos ficam a pelo menos 48px deste.
        barreiras.push({ l: ok.l - 48, t: ok.t - 48, r: ok.r + 48, b: ok.b + 48 })
        return true
      }
      return false
    })
  }
  return out
}

/**
 * Fase preta (rodada 21): nenhum item (miniatura ou pílula) pode ficar atrás das frases. As
 * posições são fixas (FechamentoFundo), mas a altura da tela varia: em telas baixas um item pode
 * cair na área do texto. Aqui, a cada refresh, o item que cruzaria a área das frases (+ `margem`,
 * contando a subida da paralaxe até a fuga e a flutuação de ±8px) ou a pílula do header fica
 * escondido naquele tamanho. Lê posições por offset (sem transforms) e o texto por Range.
 */
export function ocultarAssetsNoTexto(
  palco: HTMLElement,
  textos: Element[],
  subida: readonly number[],
) {
  const W = palco.clientWidth
  const mobile = W < 768
  const margem = mobile ? FOLGA_MOBILE : FOLGA
  const P = palco.getBoundingClientRect()
  const faixa = document.createRange()
  const areas: Ret[] = textos.map((el) => {
    faixa.selectNodeContents(el)
    const b = faixa.getBoundingClientRect()
    return {
      l: b.left - P.left - margem,
      t: b.top - P.top - margem,
      r: b.right - P.left + margem,
      b: b.bottom - P.top + margem,
    }
  })
  areas.push(
    mobile || W < 1024
      ? { l: -1e4, t: -1e4, r: 1e4, b: 80 }
      : { l: W / 2 - PILULA / 2, t: -1e4, r: W / 2 + PILULA / 2, b: 80 },
  )
  for (const el of palco.querySelectorAll<HTMLElement>('[data-asset]')) {
    el.style.removeProperty('display')
    if (getComputedStyle(el).display === 'none') continue // fora do mobile
    const prof = Number(el.closest<HTMLElement>('[data-prof]')?.dataset.prof ?? 0)
    let x = 0
    let y = 0
    let e: HTMLElement | null = el
    while (e && e !== palco) {
      x += e.offsetLeft
      y += e.offsetTop
      e = e.offsetParent as HTMLElement | null
    }
    // Giro e escala leves (até ~6° e 1.1×): 6px de sobra em volta.
    const ret = {
      l: x - 6,
      r: x + el.offsetWidth + 6,
      t: y - 6 + Math.min(0, subida[prof] ?? 0) - 8,
      b: y + el.offsetHeight + 6 + 8,
    }
    if (areas.some((a) => cruza(ret, a))) el.style.display = 'none'
  }
}
