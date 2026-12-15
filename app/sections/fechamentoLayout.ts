import { amostrar } from '~/components/ui/formasPontos'

/**
 * Posições medidas do CTA final (rodadas 21, 23 e 24): os símbolos do banner azul e os itens da
 * fase preta. As duas dependem de onde o texto cai (o título ocupa quase a largura toda e a altura
 * da tela varia), então são calculadas a cada refresh, com o texto lido por Range (o retângulo das
 * letras, não o da caixa).
 */
type Ret = { l: number; t: number; r: number; b: number }

const cruza = (a: Ret, b: Ret) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t

/** Distância entre dois retângulos (0 se encostam ou se cruzam). */
const distancia = (a: Ret, b: Ret) =>
  Math.hypot(Math.max(0, a.l - b.r, b.l - a.r), Math.max(0, a.t - b.b, b.t - a.b))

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

/** Pseudoaleatório fixo (as posições não mudam entre visitas nem entre refreshes). */
const sorteio = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// ── Banner azul: os 2 símbolos de "O que eu faço" ─────────────────────────────────────────────

export type PosSimbolo = {
  forma: number
  /** Canto do bloco (px inteiros, relativo ao banner). */
  x: number
  y: number
  /** Lado do bloco (n × p). */
  s: number
  /** Distância entre os pontos (px inteiros). */
  p: number
  /** Lado da matriz da forma (a de "O que eu faço" nesta tela). */
  n: number
}

/** Os mesmos de "O que eu faço": 0 = `</>` (Full-stack), 8 = tela com cursor (UX/UI). */
export const FORMA_CODIGO = 0
export const FORMA_TELA = 8

/** Distância livre entre qualquer ponto do símbolo e o texto (título, subtítulo e botão). */
const FOLGA_SIMBOLO = 20
const FOLGA_SIMBOLO_MOBILE = 16
/** Onde o `</>` começa: logo abaixo da altura do menu (pílula até 80px; barra até ~76 no mobile). */
const ABAIXO_MENU = 88
/** Largura desenhada pedida (rodada 26): `</>` ~320px e tela ~360px no desktop. */
const LARGURA_ALVO: Record<number, number> = { [FORMA_CODIGO]: 320, [FORMA_TELA]: 360 }
/** Menor passo aceito (px entre os pontos) antes de desistir do símbolo. */
const PASSO_MIN = 5

/** Matriz do símbolo de "O que eu faço" no desktop em 1440 (bloco de ~519px ÷ 13). */
const MATRIZ_DESKTOP = 39

/**
 * Matriz (n×n) que o símbolo de "O que eu faço" usa nesta tela: lado do bloco ÷ grade. No mobile
 * (lá o bloco tem ~210px, matriz 21×21) o ícone do azul é maior que o de lá e a matriz de 21
 * ampliada fica com traço de um ponto e falhas: usa a do desktop (decisão da rodada 26).
 */
function matrizServicos(mobile: boolean) {
  // Abaixo de 1024px (mobile e tablet) o bloco de lá é pequeno: a matriz do desktop.
  if (mobile || !window.matchMedia('(min-width: 1024px)').matches) return MATRIZ_DESKTOP
  const bloco = document.querySelector<HTMLElement>('[data-simbolo-servicos]')
  const n = bloco ? Math.floor(bloco.offsetWidth / 13) : 0
  return n > 8 ? n : MATRIZ_DESKTOP
}

/**
 * Rodada 26: `</>` no canto de cima à esquerda (a parte desenhada começa logo abaixo da altura do
 * menu) e a tela com cursor no canto de baixo à direita (mobile: só o `</>`). Os pontos são os de
 * "O que eu faço": a mesma matriz (`amostrar(forma, n)` com o n de lá), só com outro passo, e o
 * tamanho do ponto acompanha (`DotSymbol` com `passo`/`matriz`); nada é amostrado de novo em outra
 * resolução. O passo parte do que dá a largura pedida (`LARGURA_ALVO`; no mobile, ~2/3 da tela) e
 * desce 1px por vez até nenhum ponto cair no texto + folga, no menu ou fora da tela (o vazio da
 * forma pode passar ao lado do título). Tudo em px inteiros.
 */
export function posicionarSimbolos(banner: HTMLElement, conteudo: HTMLElement): PosSimbolo[] {
  const W = banner.clientWidth
  const H = banner.clientHeight
  if (!W || !H) return []
  const mobile = W < 768
  const barreiras = areasDoTexto(
    [...conteudo.querySelectorAll('h2, p, a')],
    banner.getBoundingClientRect(),
    mobile ? FOLGA_SIMBOLO_MOBILE : FOLGA_SIMBOLO,
  )
  barreiras.push(zonaHeader(W, ABAIXO_MENU))
  const pad = mobile || W < 1440 ? 20 : Math.max(24, Math.round(W * 0.03))
  const n = matrizServicos(mobile)

  const lista: { forma: number; canto: 'cima' | 'baixo' }[] = mobile
    ? [{ forma: FORMA_CODIGO, canto: 'cima' }]
    : [
        { forma: FORMA_CODIGO, canto: 'cima' },
        { forma: FORMA_TELA, canto: 'baixo' },
      ]

  const out: PosSimbolo[] = []
  for (const { forma, canto } of lista) {
    const pts = amostrar(forma, n)
    if (!pts.length) continue
    const xs = pts.map((q) => q[0])
    const ys = pts.map((q) => q[1])
    const [cl, cr, ct, cb] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const alvo = mobile ? Math.min(260, W * 0.66) : LARGURA_ALVO[forma]
    for (let p = Math.max(PASSO_MIN, Math.round(alvo / (cr - cl + 1))); p >= PASSO_MIN; p--) {
      const sz = Math.max(1, Math.round(p * 0.46))
      const x0 = canto === 'cima' ? pad - cl * p : W - pad - (cr + 1) * p
      const y0 = canto === 'cima' ? ABAIXO_MENU - ct * p : H - pad - (cb + 1) * p
      // Centro de cada ponto, como o DotSymbol desenha: x0 + x·p + ⌊p/2⌋ (pixel inteiro).
      const livre = pts.every(([x, y]) => {
        const cx = x0 + x * p + Math.floor(p / 2)
        const cy = y0 + y * p + Math.floor(p / 2)
        const d = { l: cx - sz / 2, t: cy - sz / 2, r: cx + sz / 2, b: cy + sz / 2 }
        return d.l >= 0 && d.t >= 0 && d.r <= W && d.b <= H && !barreiras.some((b) => cruza(d, b))
      })
      if (!livre) continue
      out.push({ forma, x: x0, y: y0, s: n * p, p, n })
      // O outro símbolo não encosta neste (48px em volta da parte desenhada).
      barreiras.push({
        l: x0 + cl * p - 48,
        t: y0 + ct * p - 48,
        r: x0 + (cr + 1) * p + 48,
        b: y0 + (cb + 1) * p + 48,
      })
      break
    }
  }
  return out
}

// ── Fase preta: capturas e pílulas pela seção inteira ─────────────────────────────────────────

/** Folga em volta das frases (rodada 23: ~60px; 40 no mobile). */
const FOLGA_TEXTO = 60
const FOLGA_TEXTO_MOBILE = 40
/** Distância mínima das bordas (dos lados e embaixo): nada sai cortado em repouso. */
const BORDA = 16
const BORDA_MOBILE = 10
/** Vão mínimo entre dois itens: abaixo disso o item não entra (é o que define quantos cabem). */
const VAO = 30
const VAO_MOBILE = 22
/** No mobile, no máximo isto de itens. */
const MAX_MOBILE = 12
/** No mobile, no máximo isto de capturas (o resto da vaga fica para as pílulas). */
const MAX_CAPAS_MOBILE = 5
/** Candidatos sorteados por item. */
const CANDIDATOS = 400
/** Rodada 25: item atrás da caixa do título (ou da frase 2) fica no máximo com esta opacidade. */
const OPACIDADE_ATRAS = 0.6

/** Retângulo de `el` relativo a `ref`: texto (h2, p) pelo Range, o resto (a caixa) pela caixa. */
function retangulo(el: Element, ref: DOMRect): Ret {
  let b: DOMRect
  if (el.matches('h2, p')) {
    const faixa = document.createRange()
    faixa.selectNodeContents(el)
    b = faixa.getBoundingClientRect()
  } else b = el.getBoundingClientRect()
  return { l: b.left - ref.left, t: b.top - ref.top, r: b.right - ref.left, b: b.bottom - ref.top }
}

/**
 * Rodada 24: distribui os itens (`[data-asset]`, na ordem de `data-ordem`: capturas e pílulas
 * intercaladas) pela seção inteira com espaçamento parecido, fora da área das frases. Para cada
 * item, sorteia pontos pela tela toda e fica com o que está mais longe dos itens já postos (o
 * "melhor candidato" de uma amostragem de Poisson): os primeiros vão para os cantos e o resto
 * preenche os vãos maiores, sem aglomerar. Se o melhor ponto fica a menos de `VAO` de outro item,
 * o item não entra (assim a quantidade se ajusta à tela). Um ponto só vale se o item, ao longo da
 * paralaxe até a fuga (`subida[prof]`) e da flutuação (±8px), não cruza as frases + folga nem a
 * pílula do header, fica inteiro dentro da tela (dos lados e embaixo, com `BORDA`) e, em cima, no
 * máximo com um corte leve quando sobe. As colisões usam a caixa já girada e escalada.
 * As capturas escalam com a largura da tela (`--ec` no palco). O que não entra fica escondido (sem
 * `data-posto`: `display: none`). Posições por `left/top` em px; o giro e a escala ficam no
 * `transform` do próprio item (do React).
 * Rodada 25 (teste da caixa com blur no título): `textos` pode vir vazio (nada reservado em volta
 * das frases: os itens passam atrás delas). Os que ficam atrás de `atras` (a caixa do título e a
 * frase 2, ao longo da subida) ganham opacidade de no máximo `OPACIDADE_ATRAS`; os outros ficam
 * com a da profundidade (`data-opacidade`). A opacidade final vai em `data-op` e os índices de
 * `atras` cruzados em `data-atras`.
 */
export function espalharAssets(
  palco: HTMLElement,
  textos: Element[],
  subida: readonly number[],
  obstaculos: Element[] = [],
  atras: Element[] = [],
) {
  const W = palco.clientWidth
  const H = palco.clientHeight
  if (!W || !H) return
  const mobile = W < 768
  palco.style.setProperty('--ec', String(mobile ? 0.66 : Math.min(1.08, Math.max(0.74, W / 1750))))
  const P = palco.getBoundingClientRect()
  const areas = areasDoTexto(textos, P, mobile ? FOLGA_TEXTO_MOBILE : FOLGA_TEXTO)
  for (const el of obstaculos) {
    const b = el.getBoundingClientRect()
    areas.push({ l: b.left - P.left, t: b.top - P.top, r: b.right - P.left, b: b.bottom - P.top })
  }
  areas.push(zonaHeader(W, mobile ? 84 : 88))
  const fundoDe = atras.map((el) => retangulo(el, P))

  // As capturas (maiores) entram primeiro, para não ficarem sem vaga; as pílulas preenchem os vãos.
  const capa = (el: HTMLElement) => (el.querySelector('picture') ? 0 : 1)
  const itens = [...palco.querySelectorAll<HTMLElement>('[data-asset]')].sort(
    (a, b) => capa(a) - capa(b) || Number(a.dataset.ordem) - Number(b.dataset.ordem),
  )
  // Todos visíveis (no layout) para medir; o que não couber volta a sumir no fim.
  for (const el of itens) el.setAttribute('data-posto', '')
  const borda = mobile ? BORDA_MOBILE : BORDA
  const vao = mobile ? VAO_MOBILE : VAO
  const max = mobile ? MAX_MOBILE : Infinity
  let capas = 0
  // Cada item posto parado (`r`) e no fim da subida (`s`, quando a fuga começa).
  const postos: { r: Ret; s: Ret }[] = []
  /** Distância entre dois itens ao longo da paralaxe: a menor entre o começo e o fim (o
   *  deslocamento é linear). Se um passa por cima do outro no caminho (mesma coluna e a ordem
   *  vertical se inverte), é 0. */
  const longe = (a: { r: Ret; s: Ret }, b: { r: Ret; s: Ret }) => {
    const coluna = a.r.l < b.r.r && a.r.r > b.r.l
    if (coluna && Math.sign(a.r.t - b.r.t) !== Math.sign(a.s.t - b.s.t)) return 0
    return Math.min(distancia(a.r, b.r), distancia(a.s, b.s))
  }
  // Tamanho do layout (para left/top) e da caixa girada (colisões; o giro é em torno do centro),
  // tudo lido antes de escrever qualquer posição.
  const medidas = itens.map((el) => {
    const caixa = el.getBoundingClientRect()
    return {
      el,
      w: el.offsetWidth,
      h: el.offsetHeight,
      bw: caixa.width,
      bh: caixa.height,
      prof: Number(el.closest<HTMLElement>('[data-prof]')?.dataset.prof ?? 0),
    }
  })

  for (const { el, w, h, bw, bh, prof } of medidas) {
    if (postos.length >= max || (mobile && !capa(el) && capas >= MAX_CAPAS_MOBILE)) {
      el.removeAttribute('data-posto')
      continue
    }
    const sobe = Math.min(0, subida[prof] ?? 0)
    const semente = Number(el.dataset.ordem) * 1000
    let melhor: { x: number; y: number; r: Ret; s: Ret; nota: number } | null = null
    for (let k = 0; k < CANDIDATOS; k++) {
      const x = borda + bw / 2 + sorteio(semente + k * 2) * (W - 2 * borda - bw)
      const y = sorteio(semente + k * 2 + 1) * H
      const r = { l: x - bw / 2, t: y - bh / 2, r: x + bw / 2, b: y + bh / 2 }
      // Embaixo inteiro; em cima inteiro parado e, subindo, no máximo um corte leve.
      if (r.b > H - borda || r.t < borda || r.t + sobe < -bh * 0.12) continue
      // Contra o texto e o header: todo o caminho da subida, com a flutuação (±8px).
      const ocupa = { l: r.l, r: r.r, t: r.t + sobe - 8, b: r.b + 8 }
      if (areas.some((a) => cruza(ocupa, a))) continue
      // Contra os outros itens: parado e no fim da subida (a flutuação fica dentro do vão).
      const eu = { r, s: { ...r, t: r.t + sobe, b: r.b + sobe } }
      const nota = postos.length ? Math.min(...postos.map((p) => longe(eu, p))) : 1e4
      if (!melhor || nota > melhor.nota) melhor = { x, y, ...eu, nota }
    }
    if (!melhor || melhor.nota < vao) {
      el.removeAttribute('data-posto')
      continue
    }
    el.style.left = `${Math.round(melhor.x - w / 2)}px`
    el.style.top = `${Math.round(melhor.y - h / 2)}px`
    const op = Number(el.dataset.opacidade ?? 1)
    const caminho = { ...melhor.r, t: melhor.s.t }
    // Atrás de quais (índices de `atras`); a timeline apaga o que está atrás da frase 2.
    const quais = fundoDe.flatMap((a, i) => (cruza(caminho, a) ? [i] : []))
    const final = quais.length ? Math.min(op, OPACIDADE_ATRAS) : op
    el.style.opacity = String(final)
    el.dataset.op = String(final)
    if (quais.length) el.dataset.atras = quais.join(' ')
    else delete el.dataset.atras
    postos.push({ r: melhor.r, s: melhor.s })
    if (!capa(el)) capas++
  }
}
