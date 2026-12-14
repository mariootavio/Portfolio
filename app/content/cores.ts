/**
 * Cor sólida do card de cada projeto (rodada 15, 14/12): o único lugar onde ela é definida.
 *
 * Origem: a cor principal do site (a `cor` de `projetos.ts`, tirada do Figma, ou a cor saturada que
 * mais aparece na captura, medida com sharp). Como o nome (branco) e o tipo (branco a 80%) ficam
 * em cima dessa cor, cada uma foi escurecida só na luminosidade (mesma matiz e saturação) até o
 * branco a 80% passar de 4.5:1. O comentário diz a cor de origem e o contraste final.
 * Sem cor segura: #14161A + TODO.
 */
export const COR_PADRAO = '#14161A'

export const CORES_CARD: Record<string, string> = {
  // #954B6E (cor do Amparo) → branco 6.2:1, branco 80% 4.6:1
  'amparo-landing': '#92496B',
  'amparo-app': '#92496B',
  // #FF3300 (CTA do Vision2B) → branco 6.4:1, 80% 4.5:1
  vision2b: '#B82500',
  // #761616: o vermelho que cobre 29% da página (o amarelo #FDD039 é só o CTA) → branco 11:1
  'boi-delivery': '#761616',
  // #061845: o azul-marinho da página (títulos e cabeçalho; o verde #2DFD9F é só o CTA) → branco
  // 17:1. TODO(Mario): conferir com a cor da marca (logo).
  polimetal: '#061845',
  // #BE8159 (cobre do CTA do Originare) → branco 6.0:1, 80% 4.5:1
  originare: '#8A5736',
  // #DAA520 (dourado do Cardio Dherma) → branco 6.0:1, 80% 4.5:1
  'cardio-dherma': '#7D5E12',
  // #928B67 (Maestralle) → branco 6.1:1, 80% 4.6:1
  maestralle: '#686349',
  // #065C9F (Mportes, já passa) → branco 6.9:1, 80% 5.0:1
  mportes: '#065C9F',
  // TODO(Mario): Allentare. O verde #89B146 é o CTA, mas a página é dominada pelo pôr do sol
  // (#6F2F15); sem uma cor principal clara, fica o neutro.
  allentare: COR_PADRAO,
  // #F1210F (DIH Studio) → branco 6.6:1, 80% 4.6:1
  'dih-studio': '#B8190B',
  // #00AAE3 (Play Arte) → branco 6.2:1, 80% 4.6:1
  'play-arte': '#00698C',
  // TODO(Mario): Lava Jato. O amarelo #EEB61B escurecido até o branco passar vira oliva (#7B5D09),
  // que já não é a marca; fica o neutro.
  'lava-jato-carlinhos': COR_PADRAO,
}

export const corDoCard = (slug: string) => CORES_CARD[slug] ?? COR_PADRAO
