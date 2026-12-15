/**
 * Ponteiro suavizado (rodada 19): a lógica do mouse do campo de pontos do hero (`DitherField`),
 * agora compartilhada com o fundo do CTA final (`PontosMouse` e os símbolos `DotSymbol` do banner azul).
 * - `alvo` recebe os eventos; as coordenadas são em px CSS a partir do canto de `referencia`
 *   (padrão: o próprio alvo).
 * - `passo(k)` aproxima a posição do mouse (fração `k` por quadro; a primeira entrada encaixa
 *   direto) e a `forca` (0 fora, 1 dentro), para o brilho sumir suave ao sair.
 * - `soMouse`: ignora toque e caneta (o brilho segue só o cursor de verdade).
 * - Rodada 24: com o mouse dentro, a posição é recalculada também na rolagem e no resize (o
 *   retângulo de `referencia` muda sem o mouse se mexer).
 */
export type Ponteiro = {
  /** Posição suavizada (px CSS). */
  x: number
  y: number
  /** Última posição real do mouse. */
  tx: number
  ty: number
  dentro: boolean
  /** 0 → 1 ao entrar, 1 → 0 ao sair (suavizada). */
  forca: number
  /** Avança a suavização; devolve `true` se ainda há movimento. */
  passo: (k?: number) => boolean
  parar: () => void
}

export function seguirPonteiro(
  alvo: HTMLElement,
  {
    referencia = alvo,
    soMouse = false,
    aoMover,
  }: { referencia?: Element; soMouse?: boolean; aoMover?: () => void } = {},
): Ponteiro {
  let novo = true
  const p: Ponteiro = {
    x: -999,
    y: -999,
    tx: -999,
    ty: -999,
    dentro: false,
    forca: 0,
    passo(k = 0.12) {
      if (p.dentro) {
        if (novo) {
          p.x = p.tx
          p.y = p.ty
          novo = false
        }
        p.x += (p.tx - p.x) * k
        p.y += (p.ty - p.y) * k
      }
      const f = p.dentro ? 1 : 0
      p.forca += (f - p.forca) * k
      if (Math.abs(f - p.forca) < 0.005) p.forca = f
      return (
        p.forca !== f || (p.dentro && (Math.abs(p.tx - p.x) > 0.3 || Math.abs(p.ty - p.y) > 0.3))
      )
    },
    parar() {
      alvo.removeEventListener('pointermove', mover)
      alvo.removeEventListener('pointerleave', sair)
      window.removeEventListener('scroll', remedir)
      window.removeEventListener('resize', remedir)
    },
  }
  // Última posição do mouse na janela (para recalcular sem um pointermove novo).
  let cx = 0
  let cy = 0
  function atualizar() {
    const r = referencia.getBoundingClientRect()
    p.tx = cx - r.left
    p.ty = cy - r.top
  }
  function mover(e: PointerEvent) {
    if (soMouse && e.pointerType !== 'mouse') return
    cx = e.clientX
    cy = e.clientY
    atualizar()
    p.dentro = true
    aoMover?.()
  }
  function remedir() {
    if (!p.dentro) return
    atualizar()
    aoMover?.()
  }
  function sair() {
    p.dentro = false
    novo = true
  }
  alvo.addEventListener('pointermove', mover)
  alvo.addEventListener('pointerleave', sair)
  window.addEventListener('scroll', remedir, { passive: true })
  window.addEventListener('resize', remedir)
  return p
}

export type Area = { l: number; t: number; r: number; b: number }

/**
 * Retângulo do texto de verdade dentro de `bloco` (h2, p e links), em px a partir do canto de
 * `referencia`, com `margem` em volta. Usa Range: a caixa de um h2 centralizado ocupa a largura
 * toda, o texto não. Usado pelo fundo do CTA final para deixar o título e o botão livres.
 */
export function areaDoTexto(bloco: Element, referencia: Element, margem = 16): Area | null {
  const faixa = document.createRange()
  const rs = [...bloco.querySelectorAll('h2, p, a')].map((el) => {
    faixa.selectNodeContents(el)
    return faixa.getBoundingClientRect()
  })
  if (!rs.length) return null
  const a = referencia.getBoundingClientRect()
  return {
    l: Math.min(...rs.map((r) => r.left)) - a.left - margem,
    t: Math.min(...rs.map((r) => r.top)) - a.top - margem,
    r: Math.max(...rs.map((r) => r.right)) - a.left + margem,
    b: Math.max(...rs.map((r) => r.bottom)) - a.top + margem,
  }
}
