import { CAPA_H, CAPA_W } from './capaTamanho'

/**
 * Geometria das fileiras de telas atrás da mão (rodada 43), em px do quadro de 1280×960. Usada
 * pela geração das tiras (`/capa-preview/<slug>?camada=fileira&i=n`) e pela capa viva, que
 * converte tudo em % do quadro.
 * - Cartão retrato com o print real: 330px de altura, largura na proporção das telas do app (sem
 *   cortar a tela), raio 16, sombra suave; 26px entre cartões.
 * - Uma tira = as 10 telas da fileira lado a lado (com 30px em cima e embaixo para a sombra).
 *   A trilha repete a tira 3 vezes e anda uma tira por volta: sem emenda nos dois sentidos.
 * - 3 fileiras, a de cima e a de baixo a 90% (profundidade), centros a 130, 480 e 830; todas
 *   giradas −8° em torno do centro do quadro.
 */
export const CARTAO_H = 330
export const CARTAO_GAP = 26
export const CARTAO_RAIO = 16
export const TIRA_PAD = 30
export const TIRA_H = CARTAO_H + TIRA_PAD * 2
export const COPIAS = 3
export const GIRO_FILEIRAS = -8
export const FILEIRAS = [
  { centro: 130, escala: 0.9, sentido: -1 },
  { centro: 480, escala: 1, sentido: 1 },
  { centro: 830, escala: 0.9, sentido: -1 },
] as const
/** Início da trilha (cobre o quadro girado e escalado durante a volta inteira). */
export const TRILHA_X = -400
/** Duração de uma volta (s), de cima para baixo (40–60s). */
export const VOLTA = [52, 58, 46] as const

export const cartaoW = (proporcao: number) => CARTAO_H / proporcao
export const passo = (proporcao: number) => cartaoW(proporcao) + CARTAO_GAP
export const tiraW = (proporcao: number, n: number) => Math.round(passo(proporcao) * n)

/** px do quadro → % da largura / da altura. */
export const pw = (px: number) => `${(px / CAPA_W) * 100}%`
export const ph = (px: number) => `${(px / CAPA_H) * 100}%`
