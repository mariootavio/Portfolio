import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { cardProjeto as t } from '~/content/copy'
import { ROTULO_TIPO, type Projeto } from '~/content/projetos'
import { CapaAppViva } from './CapaAppViva'
import { CapaApresentacao, type PrioridadeCapa, type VarianteCapa } from './CapaApresentacao'

type Props = {
  projeto: Projeto
  variante?: VarianteCapa
  prioridade?: PrioridadeCapa
  /** Nível do título (h2 na /projetos e no "Próximo projeto"). */
  titulo?: 'h2' | 'h3'
  className?: string
}

const MAX_TAGS = 3
/** Larguras da capa na grade: 2 colunas a partir de 768 (container 1440/1280, gap 32), 1 abaixo. */
const SIZES_CAPA =
  '(min-width: 1500px) 704px, (min-width: 1344px) 624px, (min-width: 768px) calc((100vw - 96px) / 2), calc(100vw - 40px)'

/**
 * Card do projeto. O card inteiro é um link só para o case.
 * - `card` (grade da /projetos, rodada 31): a capa composta em paisagem 4:3 (`capa-card.webp`,
 *   gerada por `scripts/gerar-capas.mjs`), raio 16 e borda branca a 6%; 14px abaixo, nome (22px),
 *   descrição de 1 linha (15px) e "Tipo · Categoria · Papel" + até 3 tags. Hover (mouse): a imagem
 *   vai a 1.04 e a pílula branca "Ver projeto ↗" aparece no centro (CSS, `.card-capa`).
 * - `grande` ("Próximo projeto" dos cases, rodada 28): o palco da CapaApresentacao em largura total,
 *   com o hover dos dispositivos (`animarCards.ts`) e o círculo ↗.
 * Entrada (clip da capa, uma vez) e filtros (Flip) em `animarCards.ts` e na rota.
 */
export function CardProjeto({
  projeto: p,
  variante = 'card',
  prioridade,
  titulo = 'h3',
  className,
}: Props) {
  const Titulo = titulo
  const tags = p.stack.slice(0, MAX_TAGS)
  const resto = p.stack.length - tags.length
  const descricao = useId()
  const grande = variante === 'grande'
  const base = `/projetos/${p.slug}/capa-card`

  return (
    <article data-card-projeto className={clsx('card-apresentacao', className)}>
      <Link
        to={`/projetos/${p.slug}`}
        aria-label={t.aria(p.nome)}
        aria-describedby={descricao}
        className="card-link block rounded-[16px] outline-none"
      >
        {grande ? (
          <div className="card-moldura">
            <CapaApresentacao projeto={p} variante="grande" prioridade={prioridade} />
          </div>
        ) : (
          <div className="card-moldura card-moldura--capa">
            <div data-capa={p.slug} className="card-capa">
              {p.cena ? (
                <CapaAppViva
                  projeto={p}
                  prioridade={!!prioridade}
                  rotulo={t.altCapa(p.nome, ROTULO_TIPO[p.tipo], true)}
                />
              ) : (
                <img
                  src={`${base}-640.webp`}
                  srcSet={`${base}-640.webp 640w, ${base}.webp 1280w`}
                  sizes={SIZES_CAPA}
                  alt={t.altCapa(p.nome, ROTULO_TIPO[p.tipo], p.tipo === 'App')}
                  width={1280}
                  height={960}
                  loading={prioridade ? 'eager' : 'lazy'}
                  fetchPriority={prioridade === 'alta' ? 'high' : undefined}
                  decoding="async"
                />
              )}
              <span aria-hidden className="card-capa-pilula">
                {t.verProjeto} ↗
              </span>
            </div>
          </div>
        )}

        <div
          data-card-texto
          className={clsx('flex items-center justify-between gap-4', grande ? 'mt-4' : 'mt-3.5')}
        >
          <Titulo
            className={clsx(
              'min-w-0 truncate font-display leading-tight font-semibold tracking-[-0.01em] text-branco',
              grande ? 'text-[22px] md:text-[28px]' : 'text-[22px]',
            )}
          >
            {p.nome}
          </Titulo>
          {grande && (
            <span aria-hidden className="card-seta">
              <ArrowUpRight className="size-[18px]" strokeWidth={1.75} />
            </span>
          )}
        </div>

        {/* Descrição e linha de tipo/tags: o nome do link é o aria-label ("Ver o projeto X"), que
            precisa conter o texto visível (WCAG 2.5.3); por isso elas ficam aria-hidden e a
            descrição entra como aria-describedby. */}
        <span
          id={descricao}
          aria-hidden
          data-card-texto
          className={clsx(
            'mt-1.5 line-clamp-2 text-nevoa md:line-clamp-1',
            grande ? 'text-base' : 'text-[15px]',
          )}
        >
          {p.resumo}
        </span>

        <div
          aria-hidden
          data-card-texto
          className={clsx(
            'mt-3.5 flex flex-col gap-3',
            grande && 'md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6',
          )}
        >
          <span className="min-w-0 text-sm text-nevoa">
            {ROTULO_TIPO[p.tipo]} · {p.categoria} · {p.papel}
          </span>
          <span className="flex flex-wrap gap-1.5">
            {tags.map((s) => (
              <span key={s} className="card-tag">
                {s}
              </span>
            ))}
            {resto > 0 && <span className="card-tag tabular-nums">+{resto}</span>}
          </span>
        </div>
      </Link>
    </article>
  )
}
