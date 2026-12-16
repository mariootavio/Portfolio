import { useRef } from 'react'
import { Link } from 'react-router'
import { NaoEncontrada } from '~/components/shell/NaoEncontrada'
import { AnchorTabs, type Aba } from '~/components/projeto/AnchorTabs'
import { FlowGallery } from '~/components/projeto/FlowGallery'
import { PhoneJourney } from '~/components/projeto/PhoneJourney'
import { animarCards } from '~/components/projeto/animarCards'
import { CardProjeto } from '~/components/projeto/CardProjeto'
import { SiteViewer } from '~/components/projeto/SiteViewer'
import { VideoPrototipo } from '~/components/projeto/VideoPrototipo'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { jornada, manifestApp, manifestSite } from '~/content/capturas'
import { cardProjeto, caseRotulos, seoTextos } from '~/content/copy'
import {
  getProjeto,
  numeroProjeto,
  proximoProjeto,
  ROTULO_TIPO,
  type Projeto,
} from '~/content/projetos'
import { initAppear } from '~/lib/appear'
import { MSG, SITE_URL, wa } from '~/lib/config'
import { gsap, useGSAP } from '~/lib/gsap'
import { seo } from '~/lib/seo'
import type { Route } from './+types/projeto'

/** Imagem OG do case: a CapaApresentacao em 1200×630 (`scripts/build-og.mjs`, rodada 28). */
const ogDe = (slug: string) => `/og/${slug}.png`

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

type Secao = {
  id: string
  aba: string
  titulo: string
  conteudo: React.ReactNode
  largo?: boolean
  /** Seção que só existe quando há conteúdo (Resultado): nem o TODO aparece. */
  opcional?: boolean
}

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
      const desfazerCards = animarCards(raiz.current!)
      return () => {
        mm.revert()
        desfazerCards()
      }
    },
    { scope: raiz, dependencies: [params.slug], revertOnUpdate: true },
  )

  if (!p) return <NaoEncontrada />

  const manifest = manifestSite(p.slug)
  const app = manifestApp(p.slug)
  const etapas = app ? jornada(app) : []
  const r = caseRotulos
  const temVisualizacao = !!manifest || !!app

  // Seções fixas e numeradas (COPY §4.1): 01 Visão geral · 02 O desafio · 03 O que eu fiz ·
  // 04 Visualização · 05 Ferramentas · 06 Resultado. Sem texto, a seção não vai ao ar (em dev
  // aparece um TODO para lembrar o que falta).
  const secoes: Secao[] = [
    {
      id: 'visao-geral',
      aba: r.abas[0],
      titulo: r.secoes[0],
      conteudo: p.visaoGeral && <p className="body text-texto-2">{p.visaoGeral}</p>,
    },
    {
      id: 'desafio',
      aba: r.abas[1],
      titulo: r.secoes[1],
      conteudo: p.desafio && <p className="body text-texto-2">{p.desafio}</p>,
    },
    {
      id: 'o-que-eu-fiz',
      aba: r.abas[2],
      titulo: r.secoes[2],
      conteudo: !!p.oQueFiz?.length && (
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
    },
    {
      id: 'visualizacao',
      aba: r.abas[3],
      titulo: r.secoes[3],
      largo: true,
      conteudo: temVisualizacao && (
        <>
          {manifest && (
            <SiteViewer slug={p.slug} nome={p.nome} manifest={manifest} alt={altDaCaptura(p)} />
          )}
          {etapas.length > 0 && (
            <div id="jornada" className="scroll-mt-[150px]">
              <h3 className="label text-texto-2">{r.app.jornada}</h3>
              <div className="mt-8">
                <PhoneJourney slug={p.slug} etapas={etapas} />
              </div>
            </div>
          )}
          {app && (
            <div id="telas" className="mt-24 scroll-mt-[150px]">
              <h3 className="label text-texto-2">{r.app.telas}</h3>
              <div className="mt-8">
                <FlowGallery slug={p.slug} fluxos={app.fluxos} />
              </div>
            </div>
          )}
          {app?.video && (
            <div id="video" className="mt-24 scroll-mt-[150px]">
              <h3 className="label text-texto-2">{r.app.video}</h3>
              <div className="mt-8">
                <VideoPrototipo video={app.video} rotulo={`${r.app.video} · ${p.nome}`} />
              </div>
            </div>
          )}
        </>
      ),
    },
    {
      id: 'ferramentas',
      aba: r.abas[4],
      titulo: r.secoes[4],
      conteudo: !!p.ferramentas?.length && (
        <ul className="flex flex-col">
          {p.ferramentas.map((f) => (
            <li
              key={f.nome}
              className="flex flex-col gap-1 border-t border-linha py-4 md:flex-row md:gap-6"
            >
              <span className="tag text-texto md:w-56 md:shrink-0">{f.nome}</span>
              <span className="small text-texto-2">{f.uso}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'resultado',
      aba: r.abas[5],
      titulo: r.secoes[5],
      opcional: true,
      conteudo: p.resultado && <p className="body text-texto-2">{p.resultado}</p>,
    },
  ]
  const visiveis = secoes.filter((s) => s.conteudo || (import.meta.env.DEV && !s.opcional))
  const abas: Aba[] = secoes.filter((s) => s.conteudo).map((s) => ({ id: s.id, rotulo: s.aba }))
  const m = r.meta
  const proximo = proximoProjeto(p.slug)

  return (
    <main id="conteudo" ref={raiz}>
      {/* Hero do case: título, resumo e metadados. Sites: sem imagem (a captura fica na
          visualização). Apps: abaixo dos botões, a mesma capa dos cards (a mão com a tela real,
          rodada 42; antes, a TelaExplodida). */}
      <ThemeSection tema="escuro" containerClassName="pt-32 md:pt-36 pb-12 md:pb-16">
        <nav aria-label="Breadcrumb" className="label text-texto-2">
          <ol className="flex flex-wrap gap-2">
            {r.breadcrumb(p.nome).map((b, i, arr) => (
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

        <SectionLabel
          className="mt-12"
          rotulo={`${numeroProjeto(p.slug)} / ${p.tipo} · ${p.categoria}`}
        />
        <h1 className="mt-4 display-xl break-words lg:mt-6">{p.nome}</h1>
        {p.status === 'em-desenvolvimento' && (
          <p className="mt-6 inline-flex rounded-md border border-linha px-2 py-1 tag text-nevoa">
            {r.selo}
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
              <dt className="label text-texto-2">{k}</dt>
              <dd className="mt-2 body text-texto">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap gap-3">
          {temVisualizacao && (
            <Button href="#visualizacao" icon={null}>
              {r.botoes.verCompleto}
            </Button>
          )}
          {/* "Acessar site ↗" só na landing do Amparo (o único link externo do site). */}
          {p.link && (
            <Button href={p.link} variant="secondary" external>
              {r.botoes.acessar.replace(' ↗', '')}
            </Button>
          )}
        </div>

        {p.tipo === 'App' && (
          <img
            src={`/projetos/${p.slug}/capa-card-640.webp`}
            srcSet={`/projetos/${p.slug}/capa-card-640.webp 640w, /projetos/${p.slug}/capa-card.webp 1280w`}
            sizes="(min-width: 1024px) 960px, 100vw"
            width={1280}
            height={960}
            alt={cardProjeto.altCapa(p.nome, ROTULO_TIPO[p.tipo], true)}
            decoding="async"
            className="mt-14 block aspect-4/3 w-full max-w-[960px] rounded-media object-cover"
          />
        )}
      </ThemeSection>

      {abas.length > 1 && <AnchorTabs abas={abas} />}

      <ThemeSection tema="escuro" containerClassName="pt-16 md:pt-24">
        {visiveis.map((s) => (
          <SecaoCase key={s.id} id={s.id} titulo={s.titulo} largo={s.largo}>
            {s.conteudo || (
              <p className="rounded-card border border-dashed border-linha p-4 code text-texto-2">
                TODO(Mario): texto de “{s.aba}” deste case (COPY §4.3). Só aparece em dev.
              </p>
            )}
          </SecaoCase>
        ))}

        {/* Fim: próximo projeto, voltar e CTA */}
        <div className="pb-8">
          {/* Rodada 28: a CapaApresentacao grande, com o mesmo card e hover da grade. */}
          <p className="mb-6 label text-texto-2">{cardProjeto.proximo}</p>
          <CardProjeto projeto={proximo} variante="grande" titulo="h2" />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/projetos" variant="secondary" icon={null}>
              {r.voltar}
            </Button>
            <Button href={wa(MSG.case(p.nome))} external iconeInicio={<IconeWhatsApp />}>
              {r.cta}
            </Button>
          </div>
        </div>
      </ThemeSection>
    </main>
  )
}

/** Título da seção + número gigante (`01 Visão geral` vira "Visão geral" + `01`). */
function TituloSecao({ titulo }: { titulo: string }) {
  const [num, ...resto] = titulo.split(' ')
  return (
    <div className="grid grid-cols-12 items-end gap-x-4 md:gap-x-6">
      <h2 className="col-span-9 h2-secao md:col-span-7">{resto.join(' ')}</h2>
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
  titulo,
  largo,
  children,
}: {
  id: string
  titulo: string
  /** Ocupa a largura toda (visualização); as de texto ficam nas col 1–7. */
  largo?: boolean
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-[150px] pb-20 md:pb-28">
      <TituloSecao titulo={titulo} />
      {largo ? (
        <div className="mt-10">{children}</div>
      ) : (
        <div data-appear className="mt-8 grid grid-cols-12 gap-x-4 md:gap-x-6">
          <div className="col-span-12 md:col-span-7">{children}</div>
        </div>
      )}
    </section>
  )
}
