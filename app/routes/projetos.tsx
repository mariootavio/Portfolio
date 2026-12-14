import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ProjectTile } from '~/components/projeto/ProjectTile'
import { Chip } from '~/components/ui/Chip'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { paginaProjetos, seoTextos } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { contarPorCategoria, ROTULO_CATEGORIA, type Categoria } from '~/content/stack'
import { initAppear } from '~/lib/appear'
import { SITE_URL } from '~/lib/config'
import { Flip, gsap, prefersReducedMotion, useGSAP } from '~/lib/gsap'
import { seo } from '~/lib/seo'
import type { HandleRota } from '~/lib/viradas'
import { Fechamento } from '~/sections/Fechamento'

/** Termina no banner azul do CTA: o footer sobe com virada (rodada 8). */
export const handle: HandleRota = { temaFim: 'azul' }

export const meta = () =>
  seo({
    ...seoTextos.projetos,
    path: '/projetos',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: seoTextos.projetos.title,
      itemListElement: projetos.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.nome,
        url: new URL(`/projetos/${p.slug}`, SITE_URL).href,
      })),
    },
  })

const CATEGORIAS: Categoria[] = ['Todos', 'Landing page', 'Institucional', 'App']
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

/**
 * Página `/projetos` (prompt 11; DESIGN §6.7; COPY §3). Filtro por tipo na URL (`?tipo=apps`);
 * o HTML pré-renderizado mostra "Todos" e o filtro da URL é aplicado depois da hidratação.
 */
export default function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const [params, setParams] = useSearchParams()
  const hidratado = useSyncExternalStore(
    semInscricao,
    () => true,
    () => false,
  )
  const [anuncio, setAnuncio] = useState('')
  const estadoFlip = useRef<Flip.FlipState | null>(null)

  // Filtro vindo da URL, só depois da hidratação (o HTML pré-renderizado é sempre "Todos").
  const filtro: Categoria = hidratado ? daUrl(params.get('tipo')) : 'Todos'

  const visiveis = useMemo(
    () => projetos.filter((p) => filtro === 'Todos' || p.tipo === filtro),
    [filtro],
  )

  const filtrar = (c: Categoria) => {
    if (c === filtro) return
    if (!prefersReducedMotion())
      estadoFlip.current = Flip.getState(raiz.current!.querySelectorAll('[data-tile]'))
    setAnuncio(paginaProjetos.anuncio(CONTAGEM[c]))
    const v = PARAM[c]
    setParams(v ? { tipo: v } : {}, { replace: true, preventScrollReset: true })
  }

  useLayoutEffect(() => {
    const estado = estadoFlip.current
    if (!estado) return
    estadoFlip.current = null
    Flip.from(estado, {
      duration: 0.5,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' },
        ),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2 }),
    })
  }, [filtro])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => initAppear(raiz.current!))
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <main id="conteudo">
      <ThemeSection ref={raiz} tema="escuro" containerClassName="pt-32 md:pt-36">
        <nav aria-label="Breadcrumb" className="label text-texto-2">
          <ol className="flex flex-wrap gap-2">
            {paginaProjetos.breadcrumb.map((b, i) => (
              <li key={b} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === 0 ? (
                  <Link to="/" className="hover:text-texto">
                    {b}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-texto">
                    {b}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <SectionLabel
          className="mt-10"
          rotulo={`${paginaProjetos.rotulo} · ${paginaProjetos.anuncio(projetos.length)}`}
        />
        <h1 className="mt-4 display-xl lg:mt-6">{paginaProjetos.h1}</h1>
        <p className="mt-8 lead text-texto-2">{paginaProjetos.intro}</p>

        <div
          className="mt-14 flex flex-wrap gap-2 md:mt-20"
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
        <p className="sr-only" aria-live="polite">
          {anuncio}
        </p>

        {visiveis.length === 0 ? (
          <p className="mt-12 body text-texto-2">{paginaProjetos.vazio}</p>
        ) : (
          <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
            {projetos.map((p, i) => (
              <li key={p.slug} data-tile hidden={!visiveis.includes(p)} className="px-2">
                <ProjectTile projeto={p} numero={i + 1} eager={i < 3} />
              </li>
            ))}
          </ul>
        )}
      </ThemeSection>
      <Fechamento />
    </main>
  )
}
