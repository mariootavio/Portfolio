import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ProjectIndex } from '~/components/projeto/ProjectIndex'
import { Button } from '~/components/ui/Button'
import { Chip } from '~/components/ui/Chip'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { projetosHome } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { contarPorCategoria, ROTULO_CATEGORIA, type Categoria } from '~/content/stack'
import { initAppear } from '~/lib/appear'
import { Flip, gsap, prefersReducedMotion, SCRAMBLE, useGSAP } from '~/lib/gsap'

const CATEGORIAS: Categoria[] = ['Todos', 'Landing page', 'Institucional', 'App']
const CONTAGEM = contarPorCategoria()
const numero = (p: (typeof projetos)[number]) => projetos.indexOf(p)

/**
 * Projetos na home `#projetos` (prompt 07; DESIGN §6.6.1; COPY §2.5): os 13 parados e legíveis,
 * como um `ls -la`. Filtro por tipo com Flip e contagem anunciada (`aria-live`).
 */
export function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const [filtro, setFiltro] = useState<Categoria>('Todos')
  const [anuncio, setAnuncio] = useState('')
  const estadoFlip = useRef<Flip.FlipState | null>(null)

  const visiveis = useMemo(
    () =>
      new Set(projetos.filter((p) => filtro === 'Todos' || p.tipo === filtro).map((p) => p.slug)),
    [filtro],
  )

  const filtrar = (c: Categoria) => {
    if (c === filtro) return
    if (!prefersReducedMotion())
      estadoFlip.current = Flip.getState(raiz.current!.querySelectorAll('[data-linha-projeto]'))
    setFiltro(c)
    setAnuncio(projetosHome.anuncio(CONTAGEM[c]))
  }

  // Reorganização com Flip: quem fica desliza, quem entra/sai faz fade de 0.2s.
  useLayoutEffect(() => {
    const estado = estadoFlip.current
    if (!estado) return
    estadoFlip.current = null
    Flip.from(estado, {
      duration: 0.45,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.2 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2 }),
    })
  }, [filtro])

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
        q('[data-scramble]').forEach((el) => {
          const texto = el.textContent ?? ''
          gsap.to(el, {
            duration: 0.6,
            scrambleText: { text: texto, chars: SCRAMBLE.rotulo, revealDelay: 0.1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <ThemeSection ref={raiz} tema="escuro" sobe id="projetos" aria-labelledby="projetos-titulo">
      <SectionLabel rotulo={projetosHome.rotulo} indice={projetosHome.indice(projetos.length)} />

      <h2 id="projetos-titulo" data-lines className="mt-12 display-xl md:mt-16">
        {projetosHome.h2}
      </h2>
      <p data-appear className="mt-8 lead text-texto-2">
        {projetosHome.intro}
      </p>

      <div className="mt-14 flex flex-col gap-6 md:mt-20 lg:flex-row lg:items-end lg:justify-between">
        <p data-appear className="code text-texto-2">
          <span className="text-azul-claro">~/mario-otavio</span>
          {projetosHome.comando.replace('~/mario-otavio', '')}
        </p>
        <div
          data-appear-stagger
          className="flex flex-wrap gap-2"
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
          role="group"
          aria-label="Filtrar projetos"
        >
          {CATEGORIAS.map((c) => (
            <Chip key={c} count={CONTAGEM[c]} selected={filtro === c} onClick={() => filtrar(c)}>
              {ROTULO_CATEGORIA[c]}
            </Chip>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {anuncio}
      </p>

      <div className="mt-8">
        <ProjectIndex projetos={projetos} numero={numero} visiveis={visiveis} />
      </div>

      <div data-appear className="mt-12">
        <Button href="/projetos" variant="secondary">
          {projetosHome.verTodos}
        </Button>
      </div>
    </ThemeSection>
  )
}
