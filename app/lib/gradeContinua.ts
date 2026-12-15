import { useEffect, type RefObject } from 'react'
import { ScrollTrigger } from './gsap'

/**
 * Grade de pontos contínua entre seções vizinhas (rodada 22: "Como eu trabalho", faixa e
 * Trajetória, todas em #FFFFFF). Cada `.fundo-pontos` começa a malha no canto da própria seção, então
 * na emenda o passo "pula" (a distância entre a última linha de uma e a primeira da outra não é
 * 13px). Aqui o fundo é deslocado em y pelo resto da posição da seção na página, para a malha
 * de todas ficar presa à mesma origem (o topo da página). Recalcula quando a página muda de
 * altura (imagens, acordeões, pin spacers do ScrollTrigger) e no resize.
 */
export function useGradeContinua(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    let quadro = 0
    const alinhar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const G = desktop.matches ? 13 : 10
        const topo = el.getBoundingClientRect().top + window.scrollY
        const resto = ((topo % G) + G) % G
        el.style.backgroundPositionY = `${-resto}px`
      })
    }
    alinhar()
    const ro = new ResizeObserver(alinhar)
    ro.observe(document.body)
    ScrollTrigger.addEventListener('refresh', alinhar)
    desktop.addEventListener('change', alinhar)
    return () => {
      cancelAnimationFrame(quadro)
      ro.disconnect()
      ScrollTrigger.removeEventListener('refresh', alinhar)
      desktop.removeEventListener('change', alinhar)
    }
  }, [ref])
}
