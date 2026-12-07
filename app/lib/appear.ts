import { gsap, SplitText } from './gsap'

/**
 * "Aparecer no scroll" (DESIGN §7 Appear). Adaptado do Amparo **sem blur**: corte seco, mais técnico.
 * opacidade 0 + y 24 → estado final, `expo.out`, 0.8s, stagger 0.06.
 *
 * Marcação nas seções (aplicada por `initAppear` dentro de um `gsap.matchMedia()`, nunca no CSS:
 * sem JS o texto continua visível):
 * - `data-appear`           elemento único (parágrafo, cartão)
 * - `data-appear-stagger`   grupo: os filhos diretos entram em sequência
 * - `data-lines`            título display com máscara de linha (SplitText `lines`, yPercent 110 → 0)
 */

const BASE: gsap.TweenVars = { opacity: 0, y: 24, duration: 0.8, ease: 'expo.out' }
const STAGGER = 0.06

const trigger = (el: Element, start = 'top 85%') => ({ trigger: el, start, once: true })

/** Máscara de linha (DESIGN §7): H1 e display-xl. Retorna o SplitText. */
export function linesFromMask(el: Element, vars: gsap.TweenVars = {}) {
  return SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    autoSplit: true,
    onSplit(self) {
      return gsap.from(self.lines, {
        yPercent: 110,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        ...vars,
      })
    },
  })
}

/** Liga todas as entradas marcadas dentro de `root`. Chamar dentro de um contexto do GSAP. */
export function initAppear(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-lines]').forEach((el) => {
    if (el.closest('[data-hero]')) return // o H1 é animado pela timeline do hero
    linesFromMask(el, { scrollTrigger: trigger(el) })
  })

  root.querySelectorAll<HTMLElement>('[data-appear]').forEach((el) => {
    gsap.from(el, { ...BASE, scrollTrigger: trigger(el) })
  })

  root.querySelectorAll<HTMLElement>('[data-appear-stagger]').forEach((group) => {
    gsap.from(group.children, { ...BASE, stagger: STAGGER, scrollTrigger: trigger(group) })
  })
}
