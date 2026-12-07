import { useCallback, useRef } from 'react'
import { gsap, MQ, SCRAMBLE } from './gsap'

/**
 * Rótulo que embaralha no hover (DESIGN §6.3): ScrambleText 0.4s, só desktop sem movimento reduzido.
 * Devolve `ref` para o elemento do texto e `onEnter` para o `onMouseEnter`/`onFocus` do botão.
 */
export function useScramble<T extends HTMLElement>(duration = 0.4, chars = SCRAMBLE.botao) {
  const ref = useRef<T>(null)
  const original = useRef<string | null>(null)

  const onEnter = useCallback(() => {
    const el = ref.current
    if (!el || !window.matchMedia(MQ.desktop).matches) return
    original.current ??= el.textContent ?? ''
    gsap.to(el, {
      duration,
      overwrite: true,
      scrambleText: { text: original.current, chars, revealDelay: 0.05, speed: 0.6 },
    })
  }, [duration, chars])

  return { ref, onEnter }
}
