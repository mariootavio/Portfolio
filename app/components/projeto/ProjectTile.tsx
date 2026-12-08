import { Link } from 'react-router'
import { projetosHome } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { TelaExplodida } from './TelaExplodida'

type Props = {
  projeto: Projeto
  numero: number
  /** 1ª linha da grade (acima da dobra). */ eager?: boolean
}

/**
 * ProjectTile (DESIGN §6.7): capa 3:2, `03 /` + "Tipo · Categoria", título, resumo
 * de 1 linha, tags e o selo de em desenvolvimento. O card inteiro é clicável: o link fica no título
 * e cobre o card pelo `::after` (um único link por card para o leitor de tela).
 * Os apps não têm capa de site: usam a TelaExplodida sobre a cor do app com pontos (08/12).
 */
export function ProjectTile({ projeto: p, numero, eager }: Props) {
  const app = p.tipo === 'App'
  const base = `/images/projetos/${p.slug}/capa`
  return (
    <article className="group relative flex flex-col" data-cursor="ver projeto">
      {app ? (
        <div
          data-theme="escuro"
          className="fundo-pontos grid aspect-3/2 place-items-center overflow-clip rounded-media"
          style={{ backgroundColor: p.cor ?? undefined }}
        >
          <TelaExplodida projeto={p} className="w-[26%]" />
        </div>
      ) : (
        <div className="aspect-3/2 overflow-hidden rounded-media bg-preto">
          <picture>
            <source
              type="image/avif"
              srcSet={`${base}-900.avif 900w, ${base}.avif 1800w`}
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
            />
            <img
              src={`${base}-900.webp`}
              srcSet={`${base}-900.webp 900w, ${base}.webp 1800w`}
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
              alt=""
              width={1800}
              height={1200}
              loading={eager ? 'eager' : 'lazy'}
              fetchPriority={eager ? 'high' : undefined}
              decoding="async"
              className="size-full object-cover object-top transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03]"
            />
          </picture>
        </div>
      )}
      <p className="mt-6 label text-texto-2">
        <span className="text-texto-2">{String(numero).padStart(2, '0')} /</span> {p.tipo} ·{' '}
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
          <span className="inline-flex items-center rounded-md border border-linha-escura px-2 py-1 tag text-nevoa">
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
