/**
 * Texto sobre a cor do projeto (DESIGN §3.1): branco ou preto, o que tiver maior razão de
 * contraste WCAG 2.x. Usado no fundo do card, no hero do case e no "Próximo projeto".
 */

const BRANCO = '#ffffff'
const PRETO = '#0a0b0d' // token `preto`, não #000

function hexParaRgb(hex: string): [number, number, number] {
  let h = hex.trim().replace(/^#/, '')
  if (h.length === 3) h = [...h].map((c) => c + c).join('')
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`Cor inválida: ${hex}`)
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number]
}

/** Luminância relativa (WCAG 2.x). */
export function luminancia(hex: string): number {
  const [r, g, b] = hexParaRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Razão de contraste entre duas cores (1 a 21). */
export function razaoContraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/** `'branco'` ou `'preto'`: o texto que contrasta mais com `hex`. */
export function textoSobre(hex: string): 'branco' | 'preto' {
  return razaoContraste(hex, BRANCO) >= razaoContraste(hex, PRETO) ? 'branco' : 'preto'
}
