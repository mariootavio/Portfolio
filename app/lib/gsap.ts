import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// Plugins gratuitos desde a 3.13 (DESIGN.md §7). O ScrambleText voltou na rodada 28, só nos números
// da contagem da /projetos (rótulos continuam sem embaralhar). O Draggable saiu com a pilha de projetos.
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, Flip, ScrambleTextPlugin, useGSAP)
if (typeof window !== 'undefined') {
  ScrollTrigger.config({ ignoreMobileResize: true })
  // Aba oculta: o ticker (Lenis, roda, campo de pontos, símbolo) dorme até ela voltar.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) gsap.ticker.sleep()
    else gsap.ticker.wake()
  })
}

/** Consultas usadas em todos os `gsap.matchMedia()`. */
export const MQ = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  movimento: '(prefers-reduced-motion: no-preference)',
}

/** Offset do header fixo ao rolar até uma âncora. */
export const HEADER_OFFSET = 96

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MQ.reduce).matches

let lenis: Lenis | null = null
export const getLenis = () => lenis

/**
 * Scroll suave com Lenis no ticker do GSAP. Não é instanciado com movimento reduzido.
 * Retorna a função de limpeza.
 */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  // Boot na tela (prompt 03): parado até o Preloader liberar.
  if (document.documentElement.hasAttribute('data-boot')) lenis.stop()
  // Só em desenvolvimento: scripts de checagem rolam pelo Lenis.
  if (import.meta.env.DEV) (window as unknown as { __lenis: Lenis }).__lenis = lenis
  const tick = (t: number) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

/**
 * Rodada 11: o ScrollTrigger não se recalcula quando a página muda de altura sozinha (um acordeão,
 * uma resposta do FAQ, uma imagem ou a fonte chegando). Com as posições velhas, os pins (CTA) e a
 * Trajetória começavam e terminavam no lugar errado e o texto "pulava". Aqui: um refresh depois das
 * fontes e do `load`, e outro (com espera de 250ms) sempre que a altura do documento muda.
 */
export function vigiarAltura(): () => void {
  let ultima = document.documentElement.scrollHeight
  let espera = 0
  const refrescar = () => {
    clearTimeout(espera)
    espera = window.setTimeout(() => {
      ultima = document.documentElement.scrollHeight
      ScrollTrigger.refresh()
    }, 250)
  }
  void document.fonts?.ready.then(refrescar)
  window.addEventListener('load', refrescar)
  const ro = new ResizeObserver(() => {
    if (Math.abs(document.documentElement.scrollHeight - ultima) > 1) refrescar()
  })
  ro.observe(document.body)
  return () => {
    clearTimeout(espera)
    ro.disconnect()
    window.removeEventListener('load', refrescar)
  }
}

/** Rola até uma âncora (`#secao`) com offset do header e move o foco para ela. */
export function scrollToHash(hash: string) {
  const el = document.querySelector<HTMLElement>(hash)
  if (!el) return false
  // `scroll-margin-top` da seção vale sobre o padrão (ex.: case com abas grudadas sob o header).
  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || HEADER_OFFSET
  if (lenis) lenis.scrollTo(el, { offset: -offset, duration: 1.4, force: true })
  else {
    const y = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  // Foco para quem navega por teclado/leitor de tela, sem pular a página.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  return true
}

export { Flip, gsap, ScrollTrigger, SplitText, useGSAP }
