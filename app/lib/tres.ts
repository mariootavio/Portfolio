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

/**
 * Resolve quando o three.js pode entrar: só em desktop com ponteiro fino e com movimento, e só
 * depois do primeiro movimento do mouse (o brilho dos pontos depende do mouse; até lá fica o PNG).
 * Toque, tela pequena ou movimento reduzido: nunca resolve (fica o PNG). Fora do caminho crítico:
 * nem o chunk do three.js nem a compilação do shader acontecem no carregamento.
 */
export function quandoPuder3D(): { promessa: Promise<void>; cancelar: () => void } {
  let cancelar = () => {}
  const promessa = new Promise<void>((resolve) => {
    const ok = window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches && podeTer3D()
    if (!ok) return
    const go = () => {
      window.removeEventListener('pointermove', go)
      resolve()
    }
    window.addEventListener('pointermove', go, { passive: true })
    cancelar = () => window.removeEventListener('pointermove', go)
  })
  return { promessa, cancelar: () => cancelar() }
}
