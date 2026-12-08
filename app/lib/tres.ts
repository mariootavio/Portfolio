import { MQ } from './gsap'

/** Padrão estático do campo de pontos (`npm run campo`), fallback do DitherField. */
export const CAMPO_PNG = '/images/hero/campo.png'

/** O three.js só entra com movimento, e no mobile só em aparelho com mais de 4 núcleos. */
export function podeTer3D() {
  if (window.matchMedia(MQ.reduce).matches) return false
  if (
    window.matchMedia('(max-width: 767.98px)').matches &&
    (navigator.hardwareConcurrency ?? 4) <= 4
  )
    return false
  try {
    return !!document.createElement('canvas').getContext('webgl')
  } catch {
    return false
  }
}
