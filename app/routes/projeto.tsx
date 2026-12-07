import { NaoEncontrada } from '~/components/shell/NaoEncontrada'
import { Button } from '~/components/ui/Button'
import { Chip } from '~/components/ui/Chip'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { caseRotulos, seoTextos } from '~/content/copy'
import { getProjeto } from '~/content/projetos'
import { MSG, wa } from '~/lib/config'
import { seo } from '~/lib/seo'
import type { Route } from './+types/projeto'

export const meta = ({ params }: Route.MetaArgs) => {
  const p = getProjeto(params.slug)
  if (!p) return seo({ title: seoTextos.naoEncontrada, noindex: true })
  return seo({
    title: seoTextos.case(p.nome, p.tipo),
    description: p.resumo,
    path: `/projetos/${p.slug}`,
    type: 'article',
  })
}

/** Case provisório (prompts 12 e 13 fazem o real), já com os metadados e o resumo. */
export default function Projeto({ params }: Route.ComponentProps) {
  const p = getProjeto(params.slug)
  if (!p) return <NaoEncontrada />

  const m = caseRotulos.meta
  return (
    <main id="conteudo">
      <ThemeSection tema="escuro" containerClassName="pt-32">
        <nav aria-label="Breadcrumb" className="label text-texto-2">
          {caseRotulos.breadcrumb(p.nome).join(' / ')}
        </nav>
        <h1 className="mt-10 display-xl">{p.nome}</h1>
        {p.status === 'em-desenvolvimento' && (
          <p className="mt-6 inline-block rounded-md border border-linha px-2 py-1 font-mono text-[11px] text-nevoa">
            {caseRotulos.selo}
          </p>
        )}
        <p className="mt-6 lead">{p.resumo}</p>
        <dl className="mt-12 grid gap-4 code md:grid-cols-3">
          {(
            [
              [m.tipo, p.tipo],
              [m.categoria, p.categoria],
              [m.papel, p.papel],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <dt className="label text-rotulo">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 label text-rotulo">{m.stack}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <li key={s}>
              <Chip>{s}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href={wa(MSG.case(p.nome))} external>
            {caseRotulos.cta}
          </Button>
          {p.link && (
            <Button href={p.link} variant="secondary" external>
              {caseRotulos.botoes.acessar.replace(' ↗', '')}
            </Button>
          )}
          <Button href="/projetos" variant="ghost-mono">
            {caseRotulos.voltar}
          </Button>
        </div>
      </ThemeSection>
    </main>
  )
}
