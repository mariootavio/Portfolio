import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { caseRotulos } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { textoSobre } from '~/lib/contraste'
import { TelaExplodida } from './TelaExplodida'

/**
 * NextProject (DESIGN §6.15): card grande na cor do próximo projeto, nome em `display-xl`;
 * no hover a imagem sobe (o nome não embaralha: ajuste de 08/12). Texto branco ou preto pelo contraste da cor.
 */
export function NextProject({ projeto: p }: { projeto: Projeto }) {
  const cor = p.cor ?? '#121419'
  const claro = textoSobre(cor) === 'preto'
  const app = p.tipo === 'App'

  return (
    <Link
      to={`/projetos/${p.slug}`}
      data-cursor="ver projeto"
      className="group relative block overflow-clip rounded-media"
      style={{ background: cor, color: claro ? '#0a0b0d' : '#ffffff' }}
    >
      <div className="grid min-h-[320px] grid-cols-12 gap-x-6 p-6 md:min-h-[420px] md:p-10">
        <div className="relative z-10 col-span-12 flex flex-col justify-between gap-10 md:col-span-7">
          <p className="label opacity-80">{caseRotulos.proximo}</p>
          <div>
            <span className="block display-xl break-words">{p.nome}</span>
            <span className="mt-4 inline-flex items-center gap-2 label opacity-80">
              {p.tipo} · {p.categoria}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
        <div className="relative col-span-12 mt-8 md:col-span-5 md:mt-0">
          {app ? (
            <TelaExplodida
              projeto={p}
              className="mx-auto w-[44%] md:absolute md:inset-0 md:m-auto"
            />
          ) : (
            <img
              src={`/images/projetos/${p.slug}/capa-900.webp`}
              srcSet={`/images/projetos/${p.slug}/capa-900.webp 900w, /images/projetos/${p.slug}/capa.webp 1800w`}
              sizes="(min-width: 768px) 42vw, 100vw"
              alt=""
              width={900}
              height={600}
              loading="lazy"
              decoding="async"
              className="w-full translate-y-6 rounded-card object-cover object-top shadow-[0_24px_50px_rgb(0_0_0/0.35)] transition-transform duration-700 ease-out-expo group-hover:translate-y-0 md:absolute md:inset-x-0 md:top-6 md:h-[calc(100%+40px)]"
            />
          )}
        </div>
      </div>
    </Link>
  )
}
