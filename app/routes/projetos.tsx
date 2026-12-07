import { Link } from 'react-router'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { paginaProjetos, seoTextos } from '~/content/copy'
import { numeroProjeto, projetos } from '~/content/projetos'
import { seo } from '~/lib/seo'

export const meta = () => seo({ ...seoTextos.projetos, path: '/projetos' })

/** Lista provisória (prompt 11 faz a página real), já com todo o texto indexável. */
export default function Projetos() {
  return (
    <main id="conteudo">
      <ThemeSection tema="escuro" containerClassName="pt-32">
        <SectionLabel
          rotulo={paginaProjetos.rotulo}
          indice={paginaProjetos.indice(projetos.length)}
        />
        <h1 className="mt-10 display-xl">{paginaProjetos.h1}</h1>
        <p className="mt-6 lead text-texto-2">{paginaProjetos.intro}</p>
        <ul className="mt-16 border-t border-linha">
          {projetos.map((p) => (
            <li key={p.slug} className="border-b border-linha">
              <Link
                to={`/projetos/${p.slug}`}
                className="grid min-h-11 grid-cols-12 gap-4 py-5 md:gap-6"
              >
                <span className="col-span-2 code text-texto-2 md:col-span-1">
                  {numeroProjeto(p.slug)}
                </span>
                <span className="col-span-10 h3 md:col-span-5">{p.nome}</span>
                <span className="col-span-10 col-start-3 label text-texto-2 md:col-span-6 md:col-start-auto">
                  {p.tipo} · {p.categoria}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </ThemeSection>
    </main>
  )
}
