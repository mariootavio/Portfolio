import { Link } from 'react-router'
import { Bracketed } from '~/components/ui/Bracketed'
import { projetosHome } from '~/content/copy'
import type { Projeto } from '~/content/projetos'

type Props = { projeto: Projeto; numero: number }

/**
 * ProjectTile (DESIGN §6.7): capa 3:2 em `Bracketed`, `03 /` + "Tipo · Categoria", título, resumo
 * de 1 linha, tags e o selo de em desenvolvimento. O card inteiro é clicável: o link fica no título
 * e cobre o card pelo `::after` (um único link por card para o leitor de tela).
 * Os apps não têm capa de site: usam o card da roda (celular sobre preto, `contain`).
 */
export function ProjectTile({ projeto: p, numero }: Props) {
  const app = p.tipo === 'App'
  const base = `/images/projetos/${p.slug}/${app ? 'roda' : 'capa'}`
  return (
    <article className="group relative flex flex-col" data-cursor="ver projeto">
      <Bracketed>
        <div className="aspect-3/2 overflow-hidden rounded-media bg-preto">
          <picture>
            <source type="image/avif" srcSet={`${base}.avif`} />
            <img
              src={`${base}.webp`}
              alt=""
              width={app ? 600 : 1800}
              height={app ? 800 : 1200}
              loading="lazy"
              className={`size-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] ${app ? 'object-contain' : 'object-cover object-top'}`}
            />
          </picture>
        </div>
      </Bracketed>
      <p className="mt-6 label text-texto-2">
        <span className="text-rotulo">{String(numero).padStart(2, '0')} /</span> {p.tipo} ·{' '}
        {p.categoria}
      </p>
      <h2 className="mt-2 flex flex-wrap items-center gap-3 h3">
        <Link
          to={`/projetos/${p.slug}`}
          className="after:absolute after:inset-0 after:rounded-media focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[var(--t-foco)]"
        >
          {p.nome}
        </Link>
        {p.status === 'em-desenvolvimento' && (
          <span className="inline-flex items-center rounded-md border border-linha-escura px-2 py-1 font-mono text-[11px] font-normal text-nevoa">
            {projetosHome.selo}
          </span>
        )}
      </h2>
      <p className="mt-2 line-clamp-1 small text-texto-2">{p.resumo}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.stack.slice(0, 4).map((t) => (
          <li
            key={t}
            className="inline-flex h-7 items-center rounded-lg border border-linha px-2 tag text-texto-2"
          >
            {t}
          </li>
        ))}
      </ul>
    </article>
  )
}
