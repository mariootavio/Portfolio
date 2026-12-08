import clsx from 'clsx'
import { useState } from 'react'
import { Link } from 'react-router'
import { manifestApp } from '~/content/capturas'
import { projetosHome } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { PhoneFrame } from './PhoneFrame'
import { TelaImg } from './TelaImg'

type Props = {
  projeto: Projeto
  /** Número na ordem de `projetos.ts` (01–13). */
  numero: number
  /** Card atual do carrossel (os outros ficam apagados no modo preso). */
  atual: boolean
  /** Modo preso (desktop): resumo em 1 linha e cards fora de foco apagados. */
  preso: boolean
  onFocus?: () => void
}

const nn = (i: number) => String(i).padStart(2, '0')

const CANTOS = [
  'top-(--c) left-(--c) border-t border-l',
  'top-(--c) right-(--c) border-t border-r',
  'bottom-(--c) left-(--c) border-b border-l',
  'bottom-(--c) right-(--c) border-b border-r',
]

/**
 * Card do carrossel de projetos da home (remodelagem de 08/12). O card inteiro é um link para o
 * case. Mídia 16:11 na cor do projeto, com brilho em cima e colchetes que abrem no hover.
 * Site: barra de navegador + capa; no hover a captura longa rola para baixo (4s).
 * App: duas telas de celular levemente giradas que sobem no hover.
 */
export function ProjetoCard({ projeto: p, numero, atual, preso, onFocus }: Props) {
  const app = p.tipo === 'App'
  // A captura longa só entra no 1º hover (não pesa o carregamento).
  const [longa, setLonga] = useState(false)
  const telas = app ? manifestApp(p.slug)?.fluxos[0]?.telas : undefined
  const segunda = telas?.[1] ?? telas?.[0]

  return (
    <Link
      to={`/projetos/${p.slug}`}
      data-card
      onFocus={onFocus}
      onMouseEnter={() => setLonga(true)}
      draggable={false}
      className={clsx(
        'group/card block shrink-0 snap-start transition-[opacity,scale] duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
        preso && !atual ? 'scale-[0.97] opacity-45' : 'scale-100 opacity-100',
      )}
    >
      {/* Mídia */}
      <div className="relative [--c:0px] group-hover/card:[--c:-5px] group-focus-visible/card:[--c:-5px]">
        <div
          className="relative aspect-[16/11] overflow-hidden rounded-[20px] border border-branco/8"
          style={{ background: p.cor ?? 'var(--color-grafite)' }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(120%_70%_at_50%_0%,rgb(255_255_255/0.22),transparent_60%)]"
          />
          {app ? (
            <div className="absolute inset-0 flex items-end justify-center gap-[6%] pt-[8%]">
              <img
                src={`/images/projetos/${p.slug}/roda-300.webp`}
                alt=""
                width={300}
                height={400}
                loading="lazy"
                draggable={false}
                className="w-[34%] translate-y-[18%] -rotate-6 rounded-[18px] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:translate-y-[8%]"
              />
              {segunda && (
                <PhoneFrame className="w-[30%] translate-y-[22%] rotate-6 rounded-[22px] border-[6px] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:translate-y-[10%]">
                  <TelaImg slug={p.slug} tela={segunda} />
                </PhoneFrame>
              )}
            </div>
          ) : (
            <div className="absolute inset-x-[6%] top-[9%] bottom-0 flex flex-col overflow-hidden rounded-t-[12px] bg-grafite shadow-[0_20px_40px_rgb(0_0_0/0.35)]">
              <div className="flex h-7 shrink-0 items-center gap-1.5 px-3">
                <i className="size-1.5 rounded-full bg-linha-escura" />
                <i className="size-1.5 rounded-full bg-linha-escura" />
                <i className="size-1.5 rounded-full bg-linha-escura" />
                <span className="ml-2 truncate font-mono text-[10px] text-nevoa">
                  projeto/{p.slug}
                </span>
              </div>
              <div className="[container-type:size] relative flex-1 overflow-hidden bg-preto">
                <img
                  src={`/images/projetos/${p.slug}/capa-900.webp`}
                  alt=""
                  width={900}
                  height={600}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-x-0 top-0 w-full"
                />
                {longa && (
                  <img
                    src={`/images/projetos/${p.slug}/desktop/home-01.webp`}
                    alt=""
                    width={1440}
                    height={2000}
                    draggable={false}
                    className="absolute inset-x-0 top-0 w-full opacity-0 transition-[opacity,translate] duration-[4s] ease-[cubic-bezier(.7,0,.3,1)] group-hover/card:-translate-y-[calc(100%-100cqh)] group-hover/card:opacity-100"
                  />
                )}
              </div>
            </div>
          )}
        </div>
        {CANTOS.map((c) => (
          <span
            key={c}
            aria-hidden
            className={clsx(
              'pointer-events-none absolute size-3.5 border-azul-claro transition-[top,right,bottom,left] duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
              c,
            )}
          />
        ))}
      </div>

      {/* Texto */}
      <div className="mt-5 flex items-center gap-3">
        <p className="min-w-0 truncate label text-texto-2">
          <span className="text-azul-claro">{nn(numero)} /</span> {p.tipo} · {p.categoria}
        </p>
        {p.status === 'em-desenvolvimento' && (
          <span className="shrink-0 rounded-md border border-linha-escura px-2 py-0.5 font-mono text-[10px] text-nevoa">
            {projetosHome.selo}
          </span>
        )}
      </div>
      <h3 className="mt-2 h3">{p.nome}</h3>
      <p className={clsx('mt-2 small text-nevoa', preso ? 'truncate' : 'line-clamp-2')}>
        {p.resumo}
      </p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <ul className="flex min-w-0 flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-texto-2">
          {p.stack.slice(0, 3).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <span className="shrink-0 font-mono text-xs text-texto-2 transition-colors duration-300 group-hover/card:text-azul-claro">
          <span className="text-azul-claro">&gt;</span> {projetosHome.verProjeto}
        </span>
      </div>
    </Link>
  )
}
