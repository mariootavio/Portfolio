/** Quadro da capa composta do card da /projetos (rodadas 31 e 32): paisagem 4:3. */
export const CAPA_W = 1280
export const CAPA_H = 960

/** Bento dos sites (rodada 32): grade 12×12 sem padding, gap de 6px. */
export const BENTO_GAP = 6
const COL = (CAPA_W - 11 * BENTO_GAP) / 12
const LIN = (CAPA_H - 11 * BENTO_GAP) / 12

export type CelulaBento = 'A' | 'B' | 'C' | 'D' | 'E'

/** Colunas e linhas (1–12, inclusivas) de cada célula, na versão não espelhada. */
const GRADE: Record<CelulaBento, [number, number, number, number]> = {
  A: [1, 8, 1, 7], // hero
  B: [9, 12, 1, 4], // seção de impacto
  C: [9, 12, 5, 12], // faixa alta
  D: [1, 4, 8, 12],
  E: [5, 8, 8, 12],
}
export const CELULAS = Object.keys(GRADE) as CelulaBento[]

/** Caixa da célula em px no quadro; `espelhar` troca as colunas (cards de posição par). */
export function caixaCelula(k: CelulaBento, espelhar = false) {
  const [c0, c1, l0, l1] = GRADE[k]
  const [a, b] = espelhar ? [13 - c1, 13 - c0] : [c0, c1]
  const left = Math.round((a - 1) * (COL + BENTO_GAP))
  const top = Math.round((l0 - 1) * (LIN + BENTO_GAP))
  return {
    left,
    top,
    width: Math.round(b * (COL + BENTO_GAP) - BENTO_GAP) - left,
    height: Math.round(l1 * (LIN + BENTO_GAP) - BENTO_GAP) - top,
  }
}
