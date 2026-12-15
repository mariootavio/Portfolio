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

export type PosSimbolo = { forma: number; x: number; y: number; s: number }

/** Os mesmos de "O que eu faço": 0 = `</>` (Full-stack), 8 = tela com cursor (UX/UI). */
export const FORMA_CODIGO = 0
export const FORMA_TELA = 8

/** Distância livre entre qualquer ponto do símbolo e o texto (título, subtítulo e botão). */
const FOLGA_SIMBOLO = 28
const FOLGA_SIMBOLO_MOBILE = 20
/** Onde o `</>` começa: logo abaixo da altura do menu (pílula até 80px; barra até ~76 no mobile). */
const ABAIXO_MENU = 96
const ABAIXO_MENU_MOBILE = 88

/**
 * Rodada 24: `</>` no canto de cima à esquerda, com a parte desenhada começando logo abaixo da
 * altura do menu, e a tela com cursor no canto de baixo à direita (mobile: só o `</>`). Cada
 * símbolo é o maior que cabe (de `smax` para baixo, no passo da grade): o teste é ponto a ponto
 * (a forma amostrada na grade, igual ao `DotSymbol`), então um ponto não pode cair no texto + folga,
 * no header nem fora da tela, mas o vazio da forma (ex.: embaixo das setas do `</>`) pode passar ao
 * lado do título. Posição sempre presa à grade do banner (os pontos caem na malha do fundo).
 */
export function posicionarSimbolos(banner: HTMLElement, conteudo: HTMLElement): PosSimbolo[] {
  const W = banner.clientWidth
  const H = banner.clientHeight
  if (!W || !H) return []
  const mobile = W < 768
  const G = window.matchMedia('(min-width: 1024px)').matches ? 13 : 10
  const topo = mobile ? ABAIXO_MENU_MOBILE : ABAIXO_MENU
  const barreiras = areasDoTexto(
    [...conteudo.querySelectorAll('h2, p, a')],
    banner.getBoundingClientRect(),
    mobile ? FOLGA_SIMBOLO_MOBILE : FOLGA_SIMBOLO,
  )
  barreiras.push(zonaHeader(W, topo))

  // Abaixo de 1440 o título chega perto das bordas: o símbolo encosta mais no canto (20px).
  const pad = mobile || W < 1440 ? 20 : Math.max(24, Math.round(W * 0.03))
  const smax = mobile ? Math.min(300, W * 0.78) : Math.min(720, W * 0.36)
  const smin = mobile ? 120 : 200
  const meio = G * 0.25 // meio lado do ponto desenhado (0,46 G)

  const lista: { forma: number; canto: 'cima' | 'baixo' }[] = mobile
    ? [{ forma: FORMA_CODIGO, canto: 'cima' }]
    : [
        { forma: FORMA_CODIGO, canto: 'cima' },
        { forma: FORMA_TELA, canto: 'baixo' },
      ]

  const out: PosSimbolo[] = []
  for (const { forma, canto } of lista) {
    for (let n = Math.floor(smax / G); n * G >= smin; n--) {
      const pts = amostrar(forma, n, true)
      if (!pts.length) continue
      const xs = pts.map((p) => p[0])
      const ys = pts.map((p) => p[1])
      const [cl, cr, ct, cb] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
      // Canto do bloco (múltiplo de G: o 1º ponto cai em G/2, como na malha do banner). Testa os
      // dois encaixes vizinhos na grade, em x e em y (o mais perto do canto primeiro).
      const ex = (canto === 'cima' ? pad - cl * G : W - pad - (cr + 1) * G) / G
      const ey = (canto === 'cima' ? topo - ct * G : H - pad - (cb + 1) * G) / G
      const [xa, xb] =
        canto === 'cima' ? [Math.floor(ex), Math.ceil(ex)] : [Math.ceil(ex), Math.floor(ex)]
      const [ya, yb] =
        canto === 'cima' ? [Math.floor(ey), Math.ceil(ey)] : [Math.ceil(ey), Math.floor(ey)]
      const livre = (x0: number, y0: number) =>
        pts.every(([x, y]) => {
          const cx = x0 + (x + 0.5) * G
          const cy = y0 + (y + 0.5) * G
          const p = { l: cx - meio, t: cy - meio, r: cx + meio, b: cy + meio }
          return p.l >= 0 && p.t >= 0 && p.r <= W && p.b <= H && !barreiras.some((b) => cruza(p, b))
        })
      const encaixe = [
        [xa, ya],
        [xb, ya],
        [xa, yb],
        [xb, yb],
      ]
        .map(([i, j]) => [i * G, j * G])
        .find(([x0, y0]) => livre(x0, y0))
      if (!encaixe) continue
      const [x0, y0] = encaixe
      out.push({ forma, x: x0, y: y0, s: n * G })
      // O outro símbolo não encosta neste (48px em volta da parte desenhada).
      barreiras.push({
        l: x0 + cl * G - 48,
        t: y0 + ct * G - 48,
        r: x0 + (cr + 1) * G + 48,
        b: y0 + (cb + 1) * G + 48,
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
 * `atras` cruzados em `data-atras` (a timeline usa os dois).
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
