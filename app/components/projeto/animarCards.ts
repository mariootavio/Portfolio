import { gsap, ScrollTrigger } from '~/lib/gsap'

/**
 * Movimento dos cards de projeto (rodada 28), usado na home, na /projetos e no "Próximo projeto".
 * Chame dentro de um `useGSAP({ scope })`: tudo é criado num `gsap.matchMedia()` e desfeito com ele.
 *
 * Entrada (ScrollTrigger.batch, uma vez, sem reverter): o palco abre de `inset(14% 0 0 0)` até
 * `inset(0)` em 0.9s; os dispositivos sobem 40px com stagger 0.08; os textos sobem 16px com
 * opacidade. Movimento reduzido: só fade de 0.3s.
 *
 * Hover (só mouse; também no foco do teclado): navegador −6px; celular −14px e −2°; apps com os
 * laterais abrindo mais 4% do palco e girando ±9° (±6° do CSS + 3°), o central −10px; brilho
 * 0.18 → 0.28. 0.6s power3.out, só transform e opacidade. A única medida (largura do palco) é lida
 * no pointerenter/focusin, nunca por quadro.
 */

export const CLIP_FECHADO = 'inset(14% 0% 0% 0% round 16px)'
export const CLIP_ABERTO = 'inset(0% 0% 0% 0% round 16px)'
const HOVER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const BRILHO = { repouso: 0.18, ativo: 0.28 }

const partes = (card: HTMLElement) => ({
  palco: card.querySelector<HTMLElement>('[data-capa]'),
  disps: [...card.querySelectorAll<HTMLElement>('[data-disp]')],
  textos: [...card.querySelectorAll<HTMLElement>('[data-card-texto]')],
})

/** Estado inicial da entrada (fora da tela). */
export function fecharCard(card: HTMLElement) {
  const { palco, disps, textos } = partes(card)
  if (palco) gsap.set(palco, { clipPath: CLIP_FECHADO })
  gsap.set(disps, { y: 40 })
  gsap.set(textos, { y: 16, autoAlpha: 0 })
}

/** Entrada de um card (também usada pelo filtro da /projetos nos que entram). */
export function abrirCard(card: HTMLElement, atraso = 0) {
  card.setAttribute('data-entrou', '')
  const { palco, disps, textos } = partes(card)
  const tl = gsap.timeline({ delay: atraso, defaults: { ease: 'power3.out' } })
  if (palco) tl.to(palco, { clipPath: CLIP_ABERTO, duration: 0.9, clearProps: 'clipPath' }, 0)
  tl.to(disps, { y: 0, duration: 0.9, stagger: 0.08 }, 0.05)
  tl.to(textos, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.06 }, 0.2)
  return tl
}

export function animarCards(raiz: HTMLElement) {
  const mm = gsap.matchMedia()
  const cards = () =>
    gsap.utils
      .toArray<HTMLElement>('[data-card-projeto]', raiz)
      .filter((c) => !c.hasAttribute('data-entrou'))

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const lista = cards()
    lista.forEach(fecharCard)
    ScrollTrigger.batch(lista, {
      start: 'top 88%',
      once: true,
      onEnter: (els) =>
        (els as HTMLElement[])
          .filter((el) => !el.hasAttribute('data-entrou'))
          .forEach((el, i) => abrirCard(el, i * 0.1)),
    })
  })

  mm.add('(prefers-reduced-motion: reduce)', () => {
    const lista = cards()
    gsap.set(lista, { autoAlpha: 0 })
    ScrollTrigger.batch(lista, {
      start: 'top 92%',
      once: true,
      onEnter: (els) => {
        els.forEach((el) => el.setAttribute('data-entrou', ''))
        gsap.to(els, { autoAlpha: 1, duration: 0.3, ease: 'power1.out' })
      },
    })
  })

  mm.add(HOVER, () => {
    const limpar: (() => void)[] = []
    for (const card of gsap.utils.toArray<HTMLElement>('[data-card-projeto]', raiz)) {
      const link = card.querySelector<HTMLElement>('a')
      const { palco } = partes(card)
      if (!link || !palco) continue
      const brilho = palco.querySelector<HTMLElement>('[data-brilho]')
      const movs = [...palco.querySelectorAll<HTMLElement>('[data-mov]')]
      const lado = (m: HTMLElement) => m.parentElement?.dataset.lado
      let ativo = false

      const aplicar = (ligar: boolean) => {
        if (ligar === ativo) return
        ativo = ligar
        const abre = ligar ? palco.offsetWidth * 0.04 : 0
        const vars = { duration: 0.6, ease: 'power3.out', overwrite: 'auto' as const }
        if (brilho) gsap.to(brilho, { opacity: ligar ? BRILHO.ativo : BRILHO.repouso, ...vars })
        for (const m of movs) {
          const l = lado(m)
          if (l === 'nav') gsap.to(m, { y: ligar ? -6 : 0, ...vars })
          else if (l === 'cel')
            gsap.to(m, { y: ligar ? -14 : 0, rotation: ligar ? -2 : 0, ...vars })
          else if (l === 'centro') gsap.to(m, { y: ligar ? -10 : 0, ...vars })
          else if (l === 'esq') gsap.to(m, { x: -abre, rotation: ligar ? -3 : 0, ...vars })
          else if (l === 'dir') gsap.to(m, { x: abre, rotation: ligar ? 3 : 0, ...vars })
        }
      }
      const entrar = (e: PointerEvent) => e.pointerType === 'mouse' && aplicar(true)
      const sair = () => {
        if (!link.matches(':focus-visible')) aplicar(false)
      }
      const focar = () => link.matches(':focus-visible') && aplicar(true)
      const desfocar = () => aplicar(false)
      link.addEventListener('pointerenter', entrar)
      link.addEventListener('pointerleave', sair)
      link.addEventListener('focus', focar)
      link.addEventListener('blur', desfocar)
      limpar.push(() => {
        link.removeEventListener('pointerenter', entrar)
        link.removeEventListener('pointerleave', sair)
        link.removeEventListener('focus', focar)
        link.removeEventListener('blur', desfocar)
      })
    }
    return () => limpar.forEach((f) => f())
  })

  return () => mm.revert()
}
