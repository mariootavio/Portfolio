import clsx from 'clsx'
import { useState } from 'react'
import { Link } from 'react-router'
import { manifestApp } from '~/content/capturas'
import { projetosHome } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { TelaImg } from './TelaImg'

type Props = {
  projeto: Projeto
  /** Número na ordem de `projetos.ts` (01–13). */
  numero: number
  /** Card atual do carrossel. */
  atual: boolean
  /** Apaga os cards fora de foco (desktop/tablet; no celular todos ficam inteiros). */
  apagar: boolean
  /** Modo preso (desktop): resumo em 1 linha. */
  preso: boolean
  /** Os 2 primeiros cards carregam as imagens sem `lazy`. */
  prioridade?: boolean
  onFocus?: () => void
}

const nn = (i: number) => String(i).padStart(2, '0')

/**
 * Card do carrossel de projetos (`mockup/secoes.html`). O card inteiro é um link para o case.
 * Mídia 16:11 na cor do projeto, com brilho radial em cima e colchetes de mira que abrem no hover.
 * Site: barra de navegador + captura; no hover a captura longa rola para baixo (4s).
 * App: duas telas de celular levemente giradas que sobem no hover.
 */
/** Largura exibida da captura (card de até 520px menos as margens de 18px). */
const SIZES =
  '(min-width: 1024px) 484px, (min-width: 768px) min(60vw - 36px, 484px), calc(84vw - 36px)'

export function ProjetoCard({
  projeto: p,
  numero,
  atual,
  apagar,
  preso,
  prioridade,
  onFocus,
}: Props) {
  const app = p.tipo === 'App'
  // A captura longa só entra no 1º hover (não pesa o carregamento).
  const [longa, setLonga] = useState(false)
  const telas = app ? manifestApp(p.slug)?.fluxos[0]?.telas : undefined

  return (
    <Link
      to={`/projetos/${p.slug}`}
      data-card
      onFocus={onFocus}
      onMouseEnter={() => setLonga(true)}
      draggable={false}
      className={clsx(
        'group/card flex origin-bottom-left flex-col gap-4 transition-[opacity,scale] duration-[500ms,600ms] ease-[ease,cubic-bezier(.16,1,.3,1)]',
        apagar && !atual ? 'scale-[0.97] opacity-45' : 'scale-100 opacity-100',
      )}
    >
      {/* Mídia */}
      <div
        className="relative aspect-[16/11] overflow-hidden rounded-[20px] border border-branco/8"
        style={{ background: p.cor ?? 'var(--color-grafite)' }}
      >
        {app ? (
          <>
            {telas?.[0] && (
              <div className="absolute -bottom-11 left-[15%] aspect-[9/19] w-[33%] -rotate-4 overflow-hidden rounded-[26px] border-[7px] border-grafite bg-[#0e1014] transition-transform duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:-translate-y-3">
                <TelaImg slug={p.slug} tela={telas[0]} eager={prioridade} />
              </div>
            )}
            {telas?.[1] && (
              <div className="absolute right-[15%] -bottom-[74px] aspect-[9/19] w-[33%] rotate-3 overflow-hidden rounded-[26px] border-[7px] border-grafite bg-[#0e1014] transition-transform duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:-translate-y-[18px]">
                <TelaImg slug={p.slug} tela={telas[1]} eager={prioridade} />
              </div>
            )}
          </>
        ) : (
          <>
            <div className="absolute inset-x-[18px] top-[18px] z-[2] flex h-[30px] items-center gap-1.5 rounded-t-[10px] bg-grafite px-3">
              <i className="size-[7px] rounded-full bg-linha-escura" />
              <i className="size-[7px] rounded-full bg-linha-escura" />
              <i className="size-[7px] rounded-full bg-linha-escura" />
              <span className="ml-2.5 truncate font-mono text-[11px] text-nevoa">
                projeto/{p.slug}
              </span>
            </div>
            <div className="[container-type:size] absolute inset-x-[18px] top-12 bottom-0 overflow-hidden bg-[#0e1014]">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`/images/projetos/${p.slug}/capa-520.avif 520w, /images/projetos/${p.slug}/capa-1040.avif 1040w`}
                  sizes={SIZES}
                />
                <img
                  src={`/images/projetos/${p.slug}/capa-520.webp`}
                  srcSet={`/images/projetos/${p.slug}/capa-520.webp 520w, /images/projetos/${p.slug}/capa-1040.webp 1040w`}
                  sizes={SIZES}
                  alt=""
                  width={520}
                  height={347}
                  loading={prioridade ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className="absolute inset-x-0 top-0 w-full"
                />
              </picture>
              {longa && (
                <img
                  src={`/images/projetos/${p.slug}/desktop/home-01.webp`}
                  alt=""
                  width={1440}
                  height={2000}
                  decoding="async"
                  draggable={false}
                  className="absolute inset-x-0 top-0 w-full opacity-0 transition-[opacity,translate] duration-[300ms,4s] ease-[cubic-bezier(.45,0,.2,1)] group-hover/card:-translate-y-[calc(100%-100cqh)] group-hover/card:opacity-100 group-hover/card:will-change-transform"
                />
              )}
            </div>
          </>
        )}
        {/* Brilho radial em cima */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(120%_80%_at_50%_0%,rgb(255_255_255/0.12),transparent_60%)]"
        />
        {/* Colchetes de mira: abrem 5px no hover (por transform, sem mexer em top/left) */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-2.5 left-2.5 z-[3] size-3.5 border-t border-l border-azul-claro transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:-translate-[5px]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-2.5 bottom-2.5 z-[3] size-3.5 border-r border-b border-azul-claro transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)] group-hover/card:translate-[5px]"
        />
      </div>

      {/* Texto */}
      <div className="flex justify-between gap-3 font-mono text-xs font-medium tracking-[0.06em] text-nevoa uppercase">
        <span className="min-w-0 truncate">
          <b className="font-medium text-azul-claro">{nn(numero)} /</b> {p.tipo} · {p.categoria}
        </span>
        {p.status === 'em-desenvolvimento' && (
          <span className="shrink-0 rounded-md border border-linha-escura px-[7px] py-[3px] text-[10px] tracking-normal">
            {projetosHome.selo}
          </span>
        )}
      </div>
      <h3 className="-mt-1 font-sans text-[clamp(1.375rem,1.8vw,1.75rem)] leading-[1.15] font-semibold">
        {p.nome}
      </h3>
      <p
        className={clsx('-mt-1.5 text-[15px] text-nevoa', preso ? 'line-clamp-1' : 'line-clamp-2')}
      >
        {p.resumo}
      </p>
      <div className="flex items-center justify-between gap-3">
        <ul className="flex min-w-0 gap-1.5 overflow-clip">
          {p.stack.slice(0, 3).map((t) => (
            <li
              key={t}
              className="inline-flex h-[26px] shrink-0 items-center rounded-md border border-linha-escura px-2 font-mono text-[11px] text-[#c9ccd2]"
            >
              {t}
            </li>
          ))}
        </ul>
        <span className="shrink-0 font-mono text-[13px] font-medium whitespace-nowrap text-branco transition-colors duration-300 group-hover/card:text-azul-claro">
          <span className="text-azul-claro">&gt; </span>
          {projetosHome.verProjeto}
        </span>
      </div>
    </Link>
  )
}
