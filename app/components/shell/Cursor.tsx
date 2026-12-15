import { useEffect, useRef, useState } from 'react'
import { gsap } from '~/lib/gsap'

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const INTERATIVO = 'a[href], button:not([disabled]), [role="option"], summary, label[for]'
const CAMPO = 'input, textarea, select, [contenteditable=""], [contenteditable="true"]'

type Estado = 'ponto' | 'alvo' | 'etiqueta' | 'bolha' | 'oculto'

/**
 * Cursor (DESIGN §6.9). Só com ponteiro fino e sem movimento reduzido. Ponto de 8px branco com
 * `mix-blend-mode: difference` seguindo o mouse com `quickTo` (0.35s); sobre links e botões vira um
 * anel de 32px; sobre `[data-cursor="ver projeto"]` vira a etiqueta azul. O cursor do sistema
 * continua visível (o ponto acompanha, não substitui); em campos de texto o ponto some.
 * Rodada 28: sobre o palco dos cards de projeto (`[data-cursor-bolha]`) vira uma bolha azul de 64px
 * com o texto (13px), centrada no ponteiro; some ao sair do palco.
 */
export function Cursor() {
  const [ligado, setLigado] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const ponto = useRef<HTMLSpanElement>(null)
  const etiqueta = useRef<HTMLSpanElement>(null)
  const bolha = useRef<HTMLSpanElement>(null)
  const bolhaTexto = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const on = () => setLigado(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const el = raiz.current
    const alvos = [ponto.current, etiqueta.current, bolha.current]
    if (!ligado || !el || alvos.some((a) => !a)) return
    // Dois elementos fixos (o ponto em `difference` precisa misturar com a página, a etiqueta não).
    const x = gsap.quickTo(alvos, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(alvos, 'y', { duration: 0.35, ease: 'power3' })
    let estado: Estado = 'oculto'
    let primeiro = true

    const aplicar = (novo: Estado, texto?: string) => {
      if (texto && novo === 'etiqueta' && etiqueta.current)
        etiqueta.current.textContent = `${texto} ↗`
      if (texto && novo === 'bolha' && bolhaTexto.current) bolhaTexto.current.textContent = texto
      if (novo === estado) return
      estado = novo
      el.dataset.estado = novo
    }

    let ultimo: { x: number; y: number } | null = null
    const classificar = (alvo: Element | null) => {
      // Áreas com cursor próprio (trilho do carrossel de projetos): o ponto some.
      if (alvo?.closest('[data-cursor-oculto]')) {
        aplicar('oculto')
        return
      }
      const comBolha = alvo?.closest<HTMLElement>('[data-cursor-bolha]')
      if (comBolha) {
        aplicar('bolha', comBolha.dataset.cursorBolha)
        return
      }
      const comEtiqueta = alvo?.closest<HTMLElement>('[data-cursor]')
      if (comEtiqueta) aplicar('etiqueta', comEtiqueta.dataset.cursor)
      else if (alvo?.closest(CAMPO)) aplicar('oculto')
      else if (alvo?.closest(INTERATIVO)) aplicar('alvo')
      else aplicar('ponto')
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (primeiro) {
        gsap.set(alvos, { x: e.clientX, y: e.clientY })
        primeiro = false
      }
      ultimo = { x: e.clientX, y: e.clientY }
      x(e.clientX)
      y(e.clientY)
      classificar(e.target as Element | null)
    }
    // A página rola por baixo de um mouse parado: sem isso a etiqueta "ver projeto" ficava presa
    // nas seções seguintes. Ao rolar, etiqueta e anel voltam a ser o ponto (fade de 150ms) e o que
    // está sob o ponteiro é conferido uma vez, 120ms depois que a rolagem para: o hit-test força
    // layout e, por quadro, pesava na rolagem.
    let final = 0
    const reclassificar = () => {
      if (ultimo) classificar(document.elementFromPoint(ultimo.x, ultimo.y))
    }
    const onScroll = () => {
      if (!ultimo) return
      if (estado === 'etiqueta' || estado === 'alvo' || estado === 'bolha') aplicar('ponto')
      clearTimeout(final)
      final = window.setTimeout(reclassificar, 120)
    }
    const sair = () => {
      ultimo = null
      aplicar('oculto')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.documentElement.addEventListener('pointerleave', sair)
    window.addEventListener('blur', sair)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      clearTimeout(final)
      document.documentElement.removeEventListener('pointerleave', sair)
      window.removeEventListener('blur', sair)
      gsap.killTweensOf(alvos)
    }
  }, [ligado])

  if (!ligado) return null
  return (
    <div ref={raiz} aria-hidden data-estado="oculto" className="group/cursor contents">
      <span
        ref={ponto}
        className="pointer-events-none fixed top-0 left-0 z-[130] -mt-1 -ml-1 block size-2 rounded-full border border-branco bg-branco mix-blend-difference transition-[width,height,margin,background-color,opacity] duration-300 ease-out-expo group-data-[estado=alvo]/cursor:-mt-4 group-data-[estado=alvo]/cursor:-ml-4 group-data-[estado=alvo]/cursor:size-8 group-data-[estado=alvo]/cursor:bg-transparent group-data-[estado=bolha]/cursor:opacity-0 group-data-[estado=etiqueta]/cursor:opacity-0 group-data-[estado=oculto]/cursor:opacity-0"
      />
      <span
        ref={etiqueta}
        className="pointer-events-none fixed top-3 left-3 z-[130] block origin-top-left scale-75 rounded-sm bg-azul px-2.5 py-1.5 text-xs whitespace-nowrap text-branco opacity-0 transition-[opacity,scale] duration-150 ease-out-expo group-data-[estado=etiqueta]/cursor:scale-100 group-data-[estado=etiqueta]/cursor:opacity-100"
      />
      {/* A bolha: o de fora segue o mouse (transform do GSAP); o de dentro cresce (`scale` do CSS,
          que o GSAP absorveria se estivesse no mesmo elemento). */}
      <span
        ref={bolha}
        className="pointer-events-none fixed top-0 left-0 z-[130] -mt-8 -ml-8 block size-16 opacity-0 transition-opacity duration-300 ease-out-expo group-data-[estado=bolha]/cursor:opacity-100"
      >
        <span
          ref={bolhaTexto}
          className="grid size-full scale-50 place-items-center rounded-full bg-azul px-2 text-center text-[13px] leading-[1.1] font-medium text-branco transition-[scale] duration-300 ease-out-expo group-data-[estado=bolha]/cursor:scale-100"
        />
      </span>
    </div>
  )
}
