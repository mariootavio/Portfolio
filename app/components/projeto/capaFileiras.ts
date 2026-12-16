import { CAPA_H, CAPA_W } from './capaTamanho'

/**
 * Geometria das fileiras de telas atrás da mão nas capas dos apps (rodadas 43 e 44), em px do
 * quadro de 1280×960.
 * - Cartão retrato com o print real: 330px de altura, largura na proporção das telas do app (sem
 *   cortar a tela), raio 16, sombra suave; 26px entre cartões.
 * - 3 fileiras paradas, a de cima e a de baixo a 90% (profundidade), centros a 130, 480 e 830;
 *   todas giradas −8° em torno do centro do quadro. Desfoque (rodada 47): 3px na do meio e 5px nas
 *   de cima e de baixo, fora de foco atrás do celular, ainda reconhecíveis como telas.
 * - Cada fileira tem as suas 10 telas, que cobrem toda a parte visível dela; a sobra é usada como
 *   deslocamento horizontal diferente por fileira (`DESLOCAMENTO`), para as telas não formarem
 *   colunas alinhadas.
 */
export const CARTAO_H = 330
export const CARTAO_GAP = 26
export const CARTAO_RAIO = 16
export const GIRO_FILEIRAS = -8
export const FILEIRAS = [
  { centro: 130, escala: 0.9, desfoque: 5 },
  { centro: 480, escala: 1, desfoque: 3 },
  { centro: 830, escala: 0.9, desfoque: 5 },
] as const
/** Fração da sobra usada para deslocar cada fileira para a esquerda (0 a 1). */
const DESLOCAMENTO = [0.2, 0.85, 0.5] as const

export const cartaoW = (proporcao: number) => CARTAO_H / proporcao
export const passo = (proporcao: number) => cartaoW(proporcao) + CARTAO_GAP

/**
 * Faixa x (nas coordenadas da fileira, antes da escala) que aparece no quadro: o quadro levado
 * para o sistema girado da fileira, cortado na altura dos cartões.
 */
function visivel(centro: number, escala: number): [number, number] {
  const r = (-GIRO_FILEIRAS * Math.PI) / 180
  const [cx, cy] = [CAPA_W / 2, CAPA_H / 2]
  const quad = [
    [0, 0],
    [CAPA_W, 0],
    [CAPA_W, CAPA_H],
    [0, CAPA_H],
  ].map(([x, y]) => [
    cx + (x - cx) * Math.cos(r) - (y - cy) * Math.sin(r),
    cy + (x - cx) * Math.sin(r) + (y - cy) * Math.cos(r),
  ])
  const [lo, hi] = [centro - (CARTAO_H / 2) * escala, centro + (CARTAO_H / 2) * escala]
  const xs: number[] = []
  quad.forEach(([x1, y1], k) => {
    const [x2, y2] = quad[(k + 1) % 4]
    if (y1 >= lo && y1 <= hi) xs.push(x1)
    for (const y of [lo, hi])
      if ((y - y1) * (y - y2) < 0) xs.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1))
  })
  const local = (x: number) => cx + (x - cx) / escala
  return [local(Math.min(...xs)), local(Math.max(...xs))]
}

/** x do 1º cartão da fileira `i` (coordenadas da fileira, antes da escala). */
export function inicioFileira(i: number, proporcao: number, n: number) {
  const { centro, escala } = FILEIRAS[i]
  const [de, ate] = visivel(centro, escala)
  const largura = passo(proporcao) * n - CARTAO_GAP
  const sobra = Math.max(0, largura - (ate - de))
  return de - sobra * DESLOCAMENTO[i]
}
