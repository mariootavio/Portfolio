import clsx from 'clsx'
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router'
import { abrirCard, animarCards, fecharCard } from '~/components/projeto/animarCards'
import { CardProjeto } from '~/components/projeto/CardProjeto'
import { CampoPontos } from '~/components/ui/CampoPontos'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { paginaProjetos as t, seoTextos, sobre } from '~/content/copy'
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
/** Anos em tecnologia: o mesmo número do Sobre (COPY.md). */
const ANOS = sobre.numeros.find((n) => n.rotulo === 'anos em tecnologia')!.valor
/** Big numbers (rodada 33): calculados de `projetos.ts`, menos os anos. */
const NUMEROS = [
  { valor: projetos.length, rotulo: t.numeros.total },
  { valor: CONTAGEM.Institucional + CONTAGEM['Landing page'], rotulo: t.numeros.sites },
  { valor: CONTAGEM.App, rotulo: t.numeros.apps },
  { valor: ANOS, rotulo: t.numeros.anos },
]

/**
 * Página `/projetos` (rodada 28; rodada 33: hero centralizado, big numbers, filtros no fluxo).
 * Rodada 36: o fundo do hero (título, subtítulo e big numbers) é o `CampoPontos`: campo de pontos
 * azuis que reage ao cursor e os símbolos de navegador e celular, num canvas só; um brilho azul a 8%
 * atrás do título; o campo some no pé do hero, antes dos filtros e da grade.
 * Hero centralizado com a pílula "Portfólio", o H1 (letras sobem com SplitText) e o
 * subtítulo. Big numbers calculados, menores (rodada 36: até 64px, numa linha de até 880px); contam
 * de 0 uma vez ao entrar (0,9s); o valor final está no HTML.
 * Filtros em pílulas (`aria-pressed`) centralizados, com o tipo na URL (`?tipo=apps`,
 * `history.replaceState`); o HTML pré-renderizado é "Todos", com os 13 cards. Troca de filtro com
 * GSAP Flip. Fim: o CTA azul com a mensagem da página.
 */
export default function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const numeros = useRef<HTMLDListElement>(null)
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

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const h1 = titulo.current!
        const palavra = h1.querySelector<HTMLElement>('[data-palavra]')!
        const split = SplitText.create(palavra, { type: 'chars', mask: 'chars', aria: 'none' })
        const tl = gsap.timeline({ delay: 0.15 })
        tl.from(split.chars, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.03 })
        tl.from('[data-hero-sub]', { opacity: 0, y: 16, duration: 0.8, ease: 'expo.out' }, 0.35)

        // Big numbers: uma vez ao entrar, cada um conta de 0 ao valor (inteiro) e o rótulo sobe
        // 12px. O valor final já está no HTML; com movimento reduzido este bloco não roda.
        const dl = numeros.current!
        const valores = gsap.utils.toArray<HTMLElement>('[data-conta]', dl)
        const rotulos = gsap.utils.toArray<HTMLElement>('[data-conta-rotulo]', dl)
        valores.forEach((el) => (el.textContent = '0'))
        const tn = gsap.timeline({ scrollTrigger: { trigger: dl, start: 'top 85%', once: true } })
        valores.forEach((el, i) => {
          const n = { v: 0 }
          tn.to(
            n,
            {
              v: Number(el.dataset.conta),
              duration: 0.9,
              ease: 'power2.out',
              snap: { v: 1 },
              onUpdate: () => {
                el.textContent = String(n.v)
              },
            },
            i * 0.1,
          )
        })
        tn.from(rotulos, { y: 8, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1 }, 0)
        return () => {
          split.revert()
          valores.forEach((el) => (el.textContent = el.dataset.conta!))
        }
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
        {/* Hero (rodada 36): campo de pontos + símbolos num canvas, brilho atrás do título. */}
        <div className="relative">
          <CampoPontos
            titulo={titulo}
            className="projetos-campo pointer-events-none absolute inset-0 block size-full"
          />
          <div aria-hidden className="projetos-brilho pointer-events-none absolute" />
          <div className="relative container-site pt-36 text-center md:pt-44">
            <SectionLabel rotulo={t.rotulo} />
            <h1 ref={titulo} className="mt-4 display-xl lg:mt-6">
              <span className="sr-only">{t.h1}</span>
              <span aria-hidden data-palavra>
                {t.h1}
              </span>
            </h1>
            <p data-hero-sub className="mx-auto mt-8 lead max-w-160! text-balance text-nevoa">
              {t.intro}
            </p>
            {/* Big numbers (rodada 33; rodada 36 menores): sem linhas nem bordas, numa linha de
                até 880px; 2×2 abaixo de 768px. 48px acima e 64px abaixo (40/48 no mobile). */}
            <dl
              ref={numeros}
              className="mx-auto grid max-w-[880px] grid-cols-2 gap-x-6 gap-y-8 pt-10 pb-12 md:grid-cols-4 md:pt-12 md:pb-16"
            >
              {NUMEROS.map((n) => (
                <div key={n.rotulo} className="flex flex-col-reverse items-center">
                  <dt data-conta-rotulo className="mt-1.5 text-sm text-nevoa">
                    {n.rotulo}
                  </dt>
                  <dd data-conta={n.valor} className="numero-projetos">
                    {n.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="container-site pb-[clamp(72px,8vw,128px)]">
          <div
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
            role="group"
            aria-label={t.filtros}
            className="flex flex-wrap justify-center gap-2"
          >
            {CATEGORIAS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filtro === c}
                onClick={() => filtrar(c)}
                className={clsx(
                  'relative inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-300 after:absolute after:inset-x-0 after:-inset-y-0.5 after:content-[""]',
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
          <p className="sr-only" aria-live="polite">
            {anuncio}
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-12 md:grid-cols-2">
            {projetos.map((p, i) => (
              <li key={p.slug} data-tile hidden={!visiveis.has(p)}>
                <CardProjeto
                  projeto={p}
                  titulo="h2"
                  prioridade={i === 0 ? 'alta' : i < 2 ? 'eager' : undefined}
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
