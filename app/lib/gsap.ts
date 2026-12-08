import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

// Plugins gratuitos desde a 3.13 (DESIGN.md §7). Copiado do Amparo + ScrambleText.
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Flip, useGSAP)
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
}

/** Caracteres do ScrambleText (DESIGN §7). */
export const SCRAMBLE = {
  rotulo: '01_/<>[]',
  botao: '01_/<>',
  nome: '01ABCDEFGHIJKLMNOPQRSTUVWXYZ_',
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

/**
 * Rótulos mono que embaralham ao entrar na tela (DESIGN §7): no máximo 400ms, uma vez por
 * elemento, sempre terminando no texto final. Chamar dentro de um `matchMedia` sem movimento
 * reduzido (com movimento reduzido o texto já está no lugar e nada roda).
 */
export function scrambleAoEntrar(els: Element[], chars = SCRAMBLE.rotulo) {
  els.forEach((el) => {
    const texto = el.textContent ?? ''
    gsap.to(el, {
      duration: 0.4,
      overwrite: true,
      scrambleText: { text: texto, chars, revealDelay: 0.05, speed: 0.8 },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      // Garante o texto final mesmo se a animação for interrompida.
      onInterrupt: () => {
        el.textContent = texto
      },
    })
  })
}

export { Flip, gsap, ScrambleTextPlugin, ScrollTrigger, SplitText, useGSAP }
