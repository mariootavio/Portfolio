import clsx from 'clsx'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router'
import { abrirCard, animarCards, fecharCard } from '~/components/projeto/animarCards'
import { CardProjeto } from '~/components/projeto/CardProjeto'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { paginaProjetos as t, seoTextos } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { contarPorCategoria, ROTULO_CATEGORIA, type Categoria } from '~/content/stack'
import { MSG, SITE_URL } from '~/lib/config'
import {
  Flip,
  getLenis,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  SplitText,
  useGSAP,
} from '~/lib/gsap'
import { seo } from '~/lib/seo'
import type { HandleRota } from '~/lib/viradas'
import { FechamentoPixels } from '~/sections/FechamentoPixels'

/** Termina no banner azul do CTA: o footer sobe com virada (rodada 8). */
export const handle: HandleRota = { temaFim: 'azul' }

export const meta = () =>
  seo({
    ...seoTextos.projetos,
    path: '/projetos',
    image: '/og/projetos.png',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: seoTextos.projetos.title,
      numberOfItems: projetos.length,
      itemListElement: projetos.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.nome,
        url: new URL(`/projetos/${p.slug}`, SITE_URL).href,
      })),
    },
  })

/** Ordem dos filtros (rodada 28). */
const CATEGORIAS: Categoria[] = ['Todos', 'Institucional', 'Landing page', 'App']
const CONTAGEM = contarPorCategoria()
/** Valor na URL (`?tipo=apps`) de cada categoria. */
const PARAM: Record<Categoria, string | null> = {
  Todos: null,
  'Landing page': 'landing-pages',
  Institucional: 'institucionais',
  App: 'apps',
}
const semInscricao = () => () => {}
const daUrl = (v: string | null): Categoria =>
  (Object.keys(PARAM) as Categoria[]).find((c) => PARAM[c] === v) ?? 'Todos'
/** Header fixo: 16px do topo + 64px de barra; a linha de filtros cola logo abaixo. */
const TOPO_FILTROS = 84

/**
 * Página `/projetos` (rodada 28). Fundo preto liso: a única textura é o campo de pontos estático do
 * hero, que some até o fim dele. Hero com a pílula "Portfólio", o H1 com a contagem em sobrescrito
 * (letras sobem com SplitText; os números entram com ScrambleText) e o subtítulo. Filtros em
 * pílulas (`aria-pressed`), colados abaixo do header ao rolar, com o tipo na URL (`?tipo=apps`,
 * `history.replaceState`); o HTML pré-renderizado é "Todos", com os 13 cards. Troca de filtro com
 * GSAP Flip. Mesma grade e card da home. Fim: o CTA azul com a mensagem da página.
 */
export default function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const sentinela = useRef<HTMLDivElement>(null)
  const filtros = useRef<HTMLDivElement>(null)
  const [params] = useSearchParams()
  const hidratado = useSyncExternalStore(
    semInscricao,
    () => true,
    () => false,
  )
  const [escolhido, setEscolhido] = useState<Categoria | null>(null)
  const [anuncio, setAnuncio] = useState('')
  const estadoFlip = useRef<Flip.FlipState | null>(null)

  // Filtro: o escolhido na página; antes de escolher, o da URL (só depois da hidratação).
  const filtro: Categoria = escolhido ?? (hidratado ? daUrl(params.get('tipo')) : 'Todos')

  const visiveis = useMemo(
    () => new Set(projetos.filter((p) => filtro === 'Todos' || p.tipo === filtro)),
    [filtro],
  )

  const filtrar = (c: Categoria) => {
    if (c === filtro) return
    if (!prefersReducedMotion())
      estadoFlip.current = Flip.getState(raiz.current!.querySelectorAll('[data-tile]'))
    setAnuncio(t.anuncio(CONTAGEM[c]))
    setEscolhido(c)
    const url = new URL(window.location.href)
    const v = PARAM[c]
    if (v) url.searchParams.set('tipo', v)
    else url.searchParams.delete('tipo')
    window.history.replaceState(window.history.state, '', url)
  }

  // Troca de filtro: os que ficam se reorganizam; os que saem somem (opacidade + escala 0.96); os que
  // entram abrem com o mesmo clip da entrada do card. Depois, o Lenis e o ScrollTrigger remedem.
  useLayoutEffect(() => {
    const estado = estadoFlip.current
    const remedir = () => {
      getLenis()?.resize()
      ScrollTrigger.refresh()
    }
    if (!estado) {
      remedir()
      return
    }
    estadoFlip.current = null
    Flip.from(estado, {
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) =>
        els.forEach((li) => {
          gsap.set(li, { opacity: 1, scale: 1 })
          const card = li.querySelector<HTMLElement>('[data-card-projeto]')
          if (!card) return
          fecharCard(card)
          abrirCard(card, 0.15)
        }),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.35, ease: 'power2.in' }),
      onComplete: remedir,
    })
  }, [filtro])

  // Linha de filtros: o fundo só aparece quando ela está colada abaixo do header.
  useEffect(() => {
    const s = sentinela.current
    const f = filtros.current
    if (!s || !f) return
    const io = new IntersectionObserver(
      ([e]) =>
        f.toggleAttribute(
          'data-colado',
          !e.isIntersecting && e.boundingClientRect.top < TOPO_FILTROS,
        ),
      { rootMargin: `-${TOPO_FILTROS}px 0px 0px 0px` },
    )
    io.observe(s)
    return () => io.disconnect()
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const h1 = titulo.current!
        const palavra = h1.querySelector<HTMLElement>('[data-palavra]')!
        const numero = h1.querySelector<HTMLElement>('[data-numero]')!
        const split = SplitText.create(palavra, { type: 'chars', mask: 'chars', aria: 'none' })
        const tl = gsap.timeline({ delay: 0.15 })
        tl.from(split.chars, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.03 })
        tl.from(
          numero,
          {
            duration: 0.9,
            scrambleText: { text: numero.textContent ?? '', chars: '0123456789', speed: 0.6 },
          },
          0.25,
        )
        tl.from('[data-hero-sub]', { opacity: 0, y: 16, duration: 0.8, ease: 'expo.out' }, 0.35)
        return () => split.revert()
      })
      const desfazer = animarCards(raiz.current!)
      return () => {
        mm.revert()
        desfazer()
      }
    },
    { scope: raiz },
  )

  return (
    <main id="conteudo">
      <section
        ref={raiz}
        data-theme="escuro"
        data-tema="escuro"
        className="relative overflow-clip bg-fundo text-texto"
      >
        {/* Hero: o campo de pontos (estático, 7%) fica só aqui e some até o fim dele. */}
        <div className="relative">
          <div aria-hidden className="projetos-campo pointer-events-none absolute inset-0" />
          <div className="relative container-site pt-36 pb-14 md:pt-44 md:pb-20">
            <SectionLabel rotulo={t.rotulo} />
            <h1 ref={titulo} className="mt-4 display-xl lg:mt-6">
              <span className="sr-only">{t.h1}</span>
              <span aria-hidden data-palavra>
                {t.h1}
              </span>
              <sup className="ml-[0.06em] align-super text-[0.32em] leading-none tracking-normal text-azul-claro">
                (<span data-numero>{projetos.length}</span>)
              </sup>
            </h1>
            <p data-hero-sub className="mt-8 lead text-nevoa">
              {t.intro}
            </p>
          </div>
        </div>

        <div className="container-site pb-[clamp(72px,8vw,128px)]">
          <div ref={sentinela} aria-hidden className="h-px" />
          <div
            ref={filtros}
            className="filtros-projetos sticky z-20 -mx-(--gutter) px-(--gutter) py-3"
            style={{ top: TOPO_FILTROS, ['--topo-filtros' as string]: `${TOPO_FILTROS}px` }}
          >
            <div
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="group"
              aria-label={t.filtros}
              className="sem-barra -mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) gap-2 overflow-x-auto px-(--gutter) md:mx-0 md:overflow-visible md:px-0"
            >
              {CATEGORIAS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={filtro === c}
                  onClick={() => filtrar(c)}
                  className={clsx(
                    'relative inline-flex h-10 shrink-0 cursor-pointer snap-start items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-300 after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[""]',
                    filtro === c
                      ? 'border-branco bg-branco text-preto'
                      : 'border-branco/10 text-branco hover:border-branco/30',
                  )}
                >
                  {ROTULO_CATEGORIA[c]}
                  <span
                    className={clsx(
                      'text-xs tabular-nums',
                      filtro === c ? 'text-chumbo' : 'text-nevoa',
                    )}
                    aria-label={`, ${CONTAGEM[c]}`}
                  >
                    {CONTAGEM[c]}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {anuncio}
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
            {projetos.map((p, i) => (
              <li key={p.slug} data-tile hidden={!visiveis.has(p)}>
                <CardProjeto
                  projeto={p}
                  titulo="h2"
                  prioridade={i === 0 ? 'alta' : i < 3 ? 'eager' : undefined}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FechamentoPixels mensagem={MSG.projetos} />
    </main>
  )
}
