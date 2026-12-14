/**
 * Regra dos cantos arredondados (rodada 8, substitui a das "3 seções-âncora"): só onde a cor muda.
 * Quando o fundo da seção de baixo é diferente do fundo com que a de cima termina, a de baixo sobe
 * com topo arredondado (raio 48 e −48px; 28 no mobile). Com a mesma cor, a emenda é reta.
 * O tema de cada seção fica declarado num único lugar (a lista de seções de cada página).
 */
export type Tema = 'claro' | 'branco' | 'escuro' | 'azul' // branco: Trajetória (rodada 15)

/** Cor com que a seção começa e, se mudar no caminho (o CTA termina azul), com que termina. */
export type TemaSecao = { entra: Tema; sai?: Tema }

/** A seção ganha a virada se o fundo dela é diferente do fim da anterior. */
export const temVirada = (anterior: TemaSecao | undefined, atual: TemaSecao) =>
  !!anterior && (anterior.sai ?? anterior.entra) !== atual.entra

/** Classes da virada: sobe sobre a anterior (que aparece nos cantos) com o topo arredondado. */
export const VIRADA = 'relative z-10 -mt-7 rounded-t-[28px] md:-mt-12 md:rounded-t-section'

/**
 * Exceção (rodada 10, pedido do Mario): o footer nunca arredonda. A emenda com o fim da página (o
 * banner azul na home e em /projetos) fica reta, com a faixa xadrez encostando reta.
 */
export const FOOTER_RETO = true

/** Virada do footer: a regra geral, a menos que a exceção `FOOTER_RETO` esteja ligada. */
export const viradaFooter = (temaFim: Tema | undefined) =>
  !FOOTER_RETO && temVirada(temaFim ? { entra: temaFim } : undefined, { entra: 'escuro' })

/** Fim de página (para o footer decidir a virada dele): o `handle.temaFim` da rota. */
export type HandleRota = { temaFim?: Tema }
