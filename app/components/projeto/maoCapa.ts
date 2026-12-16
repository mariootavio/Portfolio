import { capaMao } from '~/content/projetos'
import { CAPA_H, CAPA_W } from './capaTamanho'

/**
 * Geometria da capa dos apps com a mão (rodadas 42 e 43), usada pela CapaComposta e pela prévia
 * de conferência dos cantos (`/capa-preview/mao`). Tudo em px do quadro de 1280×960.
 */

type Ponto = [number, number]

const [c0, c1, c2, c3] = capaMao.cantos
const dist = (a: Ponto, b: Ponto) => Math.hypot(a[0] - b[0], a[1] - b[1])
/** Proporção da tela da foto (altura ÷ largura, média dos lados opostos). */
export const PROPORCAO_TELA = (dist(c0, c3) + dist(c1, c2)) / (dist(c0, c1) + dist(c3, c2))

/** O aparelho com ~84% da altura do quadro (a tela, sem a borda preta, é ~4% menor). */
const ALTURA_TELA = (CAPA_H * 0.84) / 1.04
export const ESCALA_MAO = ALTURA_TELA / ((dist(c0, c3) + dist(c1, c2)) / 2)
const centro: Ponto = [(c0[0] + c1[0] + c2[0] + c3[0]) / 4, (c0[1] + c1[1] + c2[1] + c3[1]) / 4]
/**
 * Caixa da imagem da mão no quadro: a tela centrada na horizontal e, na vertical, o corte da
 * manga (`mangaY`, onde a foto termina na borda esquerda) 4px abaixo do quadro. Assim a manga
 * sai pela borda de baixo e o pé do aparelho fica rente a ela (os dois estão na mesma altura na
 * foto).
 */
export const CAIXA_MAO = {
  left: CAPA_W / 2 - centro[0] * ESCALA_MAO,
  top: CAPA_H + 4 - capaMao.mangaY * ESCALA_MAO,
  width: capaMao.largura * ESCALA_MAO,
  height: capaMao.altura * ESCALA_MAO,
}
const noQuadro = (p: Ponto): Ponto => [
  CAIXA_MAO.left + p[0] * ESCALA_MAO,
  CAIXA_MAO.top + p[1] * ESCALA_MAO,
]
/** Os 4 cantos da tela no quadro. */
export const CANTOS_QUADRO = capaMao.cantos.map(noQuadro)
/** Centro da tela no quadro. */
export const CENTRO_TELA = noQuadro(centro)

/** Os cantos afastados `sobra` px do centro da tela (a tela real passa por baixo da borda). */
export function comSobra(sobra: number): Ponto[] {
  const [cx, cy] = CENTRO_TELA
  return CANTOS_QUADRO.map(([x, y]) => {
    const d = Math.hypot(x - cx, y - cy)
    return [x + ((x - cx) / d) * sobra, y + ((y - cy) / d) * sobra]
  })
}

/**
 * Homografia que leva o retângulo w×h (cantos na ordem cima-esq, cima-dir, baixo-dir, baixo-esq)
 * aos 4 pontos, como `matrix3d` do CSS (com `transform-origin: 0 0`).
 */
export function matrix3d(w: number, h: number, destino: Ponto[]) {
  const origem: Ponto[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ]
  const A: number[][] = []
  origem.forEach(([x, y], k) => {
    const [u, v] = destino[k]
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u])
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y, v])
  })
  // Eliminação de Gauss com pivô parcial (8 incógnitas).
  for (let i = 0; i < 8; i++) {
    let p = i
    for (let r = i + 1; r < 8; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r
    ;[A[i], A[p]] = [A[p], A[i]]
    for (let r = 0; r < 8; r++) {
      if (r === i) continue
      const f = A[r][i] / A[i][i]
      for (let c = i; c < 9; c++) A[r][c] -= f * A[i][c]
    }
  }
  const [a, b, c, d, e, f, g, hh] = A.map((l, i) => l[8] / l[i])
  return `matrix3d(${[a, d, 0, g, b, e, 0, hh, 0, 0, 1, 0, c, f, 0, 1].join(',')})`
}
