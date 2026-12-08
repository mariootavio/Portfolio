import { Fragment, useMemo, useRef } from 'react'
import { Link } from 'react-router'
import { NaoEncontrada } from '~/components/shell/NaoEncontrada'
import { AnchorTabs, type Aba } from '~/components/projeto/AnchorTabs'
import { FlowGallery } from '~/components/projeto/FlowGallery'
import { PhoneJourney } from '~/components/projeto/PhoneJourney'
import { NextProject } from '~/components/projeto/NextProject'
import { SiteViewer } from '~/components/projeto/SiteViewer'
import { Bracketed } from '~/components/ui/Bracketed'
import { Button } from '~/components/ui/Button'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { jornada, manifestApp, manifestSite } from '~/content/capturas'
import { caseRotulos, seoTextos } from '~/content/copy'
import { getProjeto, numeroProjeto, proximoProjeto, type Projeto } from '~/content/projetos'
import { initAppear } from '~/lib/appear'
import { MSG, SITE_URL, wa } from '~/lib/config'
import { gsap, useGSAP } from '~/lib/gsap'
import { seo } from '~/lib/seo'
import type { Route } from './+types/projeto'

/** Imagem OG do case (`npm run og`); sem ela, a da home. */
const ogDe = (slug: string) => `/og/og-${slug}.png`

export const meta = ({ params }: Route.MetaArgs) => {
  const p = getProjeto(params.slug)
  if (!p) return seo({ title: seoTextos.naoEncontrada, noindex: true })
  const url = new URL(`/projetos/${p.slug}`, SITE_URL).href
  return seo({
    title: seoTextos.case(p.nome, p.tipo),
    description: p.resumo,
    path: `/projetos/${p.slug}`,
    type: 'article',
    image: ogDe(p.slug),
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: p.nome,
      description: p.resumo,
      url,
      image: new URL(ogDe(p.slug), SITE_URL).href,
      genre: p.tipo,
      keywords: p.stack.join(', '),
      inLanguage: 'pt-BR',
      creator: { '@type': 'Person', name: 'Mario Otavio', url: SITE_URL },
    },
  })
}

/** `Página inicial do site da Cardio Dherma, saúde · clínica médica` (COPY §4.4). */
const altDaCaptura = (p: Projeto) =>
  `Página inicial do site ${p.nome}, ${p.categoria.toLowerCase()}`

type Secao = { id: string; aba: string; titulo: string; conteudo: React.ReactNode }

/**
 * Case `/projetos/:slug` (prompt 12; DESIGN §6.11, §6.15; COPY §4). Seções sem texto não
 * renderizam e a aba some. Nunca cita a empresa onde o projeto foi feito; o único link externo é
 * o da landing do Amparo.
 */
export default function Projeto({ params }: Route.ComponentProps) {
  const p = getProjeto(params.slug)
  const raiz = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => initAppear(raiz.current!))
      return () => mm.revert()
    },
    { scope: raiz, dependencies: [params.slug], revertOnUpdate: true },
  )

  const secoes = useMemo<Secao[]>(() => {
    if (!p) return []
    const r = caseRotulos
    const out: Secao[] = []
    const texto = (t: string) => <p className="body text-texto-2">{t}</p>
    if (p.visaoGeral)
      out.push({
        id: 'visao-geral',
        aba: r.abas[0],
        titulo: r.secoes[0],
        conteudo: texto(p.visaoGeral),
      })
    if (p.desafio)
      out.push({ id: 'desafio', aba: r.abas[1], titulo: r.secoes[1], conteudo: texto(p.desafio) })
    if (p.oQueFiz?.length)
      out.push({
        id: 'o-que-eu-fiz',
        aba: r.abas[2],
        titulo: r.secoes[2],
        conteudo: (
          <ul className="flex flex-col gap-4">
            {p.oQueFiz.map((t) => (
              <li key={t} className="flex body gap-3 text-texto-2">
                <span aria-hidden className="text-azul-claro">
                  →
                </span>
                {t}
              </li>
            ))}
          </ul>
        ),
      })
    return out
  }, [p])

  if (!p) return <NaoEncontrada />

  const manifest = manifestSite(p.slug)
  const app = manifestApp(p.slug)
  const etapas = app ? jornada(app) : []
  const temFerramentas = !!p.ferramentas?.length
  // Único link externo: a landing do Amparo (também no case do app, que leva para ela).
  const linkExterno =
    p.link ?? (p.slug === 'amparo-app' ? getProjeto('amparo-landing')?.link : undefined)
  const abas: Aba[] = [
    ...secoes.map((s) => ({ id: s.id, rotulo: s.aba })),
    ...(manifest ? [{ id: 'visualizacao', rotulo: caseRotulos.abas[3] }] : []),
    ...(etapas.length ? [{ id: 'jornada', rotulo: caseRotulos.app.jornada }] : []),
    ...(app ? [{ id: 'telas', rotulo: caseRotulos.app.telas }] : []),
    ...(temFerramentas ? [{ id: 'ferramentas', rotulo: caseRotulos.abas[4] }] : []),
    ...(p.resultado ? [{ id: 'resultado', rotulo: caseRotulos.abas[5] }] : []),
  ]
  const m = caseRotulos.meta
  const proximo = proximoProjeto(p.slug)
  // As seções são numeradas na ordem em que aparecem (as vazias não contam) = ordem das abas.
  const numero = (id: string) => String(abas.findIndex((a) => a.id === id) + 1).padStart(2, '0')
  const capa = `/images/projetos/${p.slug}/${p.tipo === 'App' ? 'roda' : 'capa'}`

  return (
    <main id="conteudo" ref={raiz}>
      {/* Hero do case */}
      <ThemeSection tema="escuro" containerClassName="pt-32 md:pt-36 pb-12 md:pb-16">
        <nav aria-label="Breadcrumb" className="label text-texto-2">
          <ol className="flex flex-wrap gap-2">
            {caseRotulos.breadcrumb(p.nome).map((b, i, arr) => (
              <li key={b} className="flex gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === arr.length - 1 ? (
                  <span aria-current="page" className="text-texto">
                    {b}
                  </span>
                ) : (
                  <Link to={i === 0 ? '/' : '/projetos'} className="hover:text-texto">
                    {b}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="mt-12 label text-rotulo">
          {numeroProjeto(p.slug)} / {p.tipo} · {p.categoria}
        </p>
        <h1 className="mt-4 display-xl break-words">{p.nome}</h1>
        {p.status === 'em-desenvolvimento' && (
          <p className="mt-6 inline-flex rounded-md border border-linha px-2 py-1 font-mono text-[11px] text-nevoa">
            {caseRotulos.selo}
          </p>
        )}
        <p className="mt-6 lead text-texto-2">{p.resumo}</p>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-linha pt-6 md:grid-cols-4">
          {(
            [
              [m.tipo, p.tipo],
              [m.categoria, p.categoria],
              [m.papel, p.papel],
              [m.stack, p.stack.join(' · ')],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className={k === m.stack ? 'col-span-2 md:col-span-1' : undefined}>
              <dt className="label text-rotulo">{k}</dt>
              <dd className="mt-2 code text-texto">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap gap-3">
          {manifest && (
            <Button href="#visualizacao" icon={null}>
              {caseRotulos.botoes.verCompleto}
            </Button>
          )}
          {(etapas.length > 0 || app) && (
            <Button href={etapas.length ? '#jornada' : '#telas'} icon={null}>
              {caseRotulos.botoes.verCompleto}
            </Button>
          )}
          {linkExterno && (
            <Button href={linkExterno} variant="secondary" external>
              {caseRotulos.botoes.acessar.replace(' ↗', '')}
            </Button>
          )}
        </div>
      </ThemeSection>

      {/* Capa sobre o bloco na cor do cliente */}
      <div className="container-site pb-16 md:pb-24">
        <div
          className="rounded-media px-[6%] pt-[6%] md:px-[10%] md:pt-[7%]"
          style={{ background: p.cor ?? 'var(--color-grafite)' }}
        >
          <Bracketed>
            <picture>
              <source
                type="image/avif"
                srcSet={
                  p.tipo === 'App' ? `${capa}.avif` : `${capa}-900.avif 900w, ${capa}.avif 1800w`
                }
                sizes="(min-width: 1500px) 1150px, 80vw"
              />
              <img
                src={`${capa}.webp`}
                srcSet={p.tipo === 'App' ? undefined : `${capa}-900.webp 900w, ${capa}.webp 1800w`}
                sizes="(min-width: 1500px) 1150px, 80vw"
                fetchPriority="high"
                alt={p.tipo === 'App' ? '' : altDaCaptura(p)}
                width={p.tipo === 'App' ? 600 : 1800}
                height={p.tipo === 'App' ? 800 : 1200}
                className={
                  p.tipo === 'App'
                    ? 'mx-auto block max-h-[560px] w-auto'
                    : 'block aspect-3/2 w-full rounded-t-card object-cover object-top'
                }
              />
            </picture>
          </Bracketed>
        </div>
      </div>

      {abas.length > 1 && <AnchorTabs abas={abas} />}

      <ThemeSection tema="escuro" grade containerClassName="pt-16 md:pt-24">
        {secoes.map((s) => (
          <Fragment key={s.id}>
            <SecaoCase id={s.id} numero={numero(s.id)} titulo={s.titulo}>
              {s.conteudo}
            </SecaoCase>
          </Fragment>
        ))}

        {manifest && (
          <section id="visualizacao" className="scroll-mt-[150px] pb-20 md:pb-28">
            <TituloSecao numero={numero('visualizacao')} titulo={caseRotulos.secoes[3]} />
            <div className="mt-10">
              <SiteViewer
                slug={p.slug}
                manifest={manifest}
                alt={altDaCaptura(p)}
                comAbas={abas.length > 1}
              />
            </div>
          </section>
        )}

        {etapas.length > 0 && (
          <section id="jornada" className="scroll-mt-[150px] pb-20 md:pb-28">
            <TituloSecao numero={numero('jornada')} titulo={caseRotulos.app.jornada} />
            <div className="mt-10">
              <PhoneJourney slug={p.slug} etapas={etapas} />
            </div>
          </section>
        )}

        {app && (
          <section id="telas" className="scroll-mt-[150px] pb-20 md:pb-28">
            <TituloSecao numero={numero('telas')} titulo={caseRotulos.app.telas} />
            <div className="mt-10">
              <FlowGallery slug={p.slug} fluxos={app.fluxos} />
            </div>
          </section>
        )}

        {temFerramentas && (
          <SecaoCase id="ferramentas" numero={numero('ferramentas')} titulo={caseRotulos.secoes[4]}>
            <ul className="flex flex-col">
              {p.ferramentas!.map((f) => (
                <li
                  key={f.nome}
                  className="flex flex-col gap-1 border-t border-linha py-4 md:flex-row md:gap-6"
                >
                  <span className="tag text-texto md:w-48 md:shrink-0">{f.nome}</span>
                  <span className="small text-texto-2">{f.uso}</span>
                </li>
              ))}
            </ul>
          </SecaoCase>
        )}

        {p.resultado && (
          <SecaoCase id="resultado" numero={numero('resultado')} titulo={caseRotulos.secoes[5]}>
            <p className="body text-texto-2">{p.resultado}</p>
          </SecaoCase>
        )}

        {/* Fim: próximo projeto, voltar e CTA */}
        <div data-appear className="pb-8">
          <NextProject projeto={proximo} />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={wa(MSG.case(p.nome))} external>
              {caseRotulos.cta}
            </Button>
            <Button href="/projetos" variant="ghost-mono">
              {caseRotulos.voltar}
            </Button>
          </div>
        </div>
      </ThemeSection>
    </main>
  )
}

/** Título da seção + número gigante (`01 Visão geral` vira "Visão geral" + `01`). */
function TituloSecao({ numero: num, titulo }: { numero: string; titulo: string }) {
  return (
    <div className="grid grid-cols-12 items-end gap-x-4 md:gap-x-6">
      <h2 className="col-span-9 display-l md:col-span-7">{titulo.replace(/^\d+\s/, '')}</h2>
      <span
        aria-hidden
        className="col-span-3 justify-self-end numero text-texto-2 md:col-span-3 md:col-start-10"
      >
        {num}
      </span>
    </div>
  )
}

function SecaoCase({
  id,
  numero: num,
  titulo,
  children,
}: {
  id: string
  numero: string
  titulo: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-[150px] pb-20 md:pb-28">
      <TituloSecao numero={num} titulo={titulo} />
      <div data-appear className="mt-8 grid grid-cols-12 gap-x-4 md:gap-x-6">
        <div className="col-span-12 md:col-span-7">{children}</div>
      </div>
    </section>
  )
}
