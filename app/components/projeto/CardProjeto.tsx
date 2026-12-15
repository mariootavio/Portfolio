import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { cardProjeto as t } from '~/content/copy'
import { ROTULO_TIPO, type Projeto } from '~/content/projetos'
import { CapaApresentacao, type PrioridadeCapa, type VarianteCapa } from './CapaApresentacao'

type Props = {
  projeto: Projeto
  variante?: VarianteCapa
  prioridade?: PrioridadeCapa
  /** Nível do título (h3 nas grades; o "Próximo projeto" do case usa h2). */
  titulo?: 'h2' | 'h3'
  className?: string
}

const MAX_TAGS = 3

/**
 * Card do projeto (rodada 28): o card inteiro é um link só para o case. Palco (CapaApresentacao)
 * e, 16px abaixo, sem texto sobre a imagem: nome + círculo com ↗; descrição de 1 linha (2 no
 * mobile); "Tipo · Categoria · Papel" e até 3 tags + "+N". Todos os projetos com o mesmo peso.
 * Entrada e hover em `animarCards.ts` (GSAP); o círculo enche de azul em CSS (`.card-seta`).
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

  return (
    <article data-card-projeto className={clsx('card-apresentacao', className)}>
      <Link
        to={`/projetos/${p.slug}`}
        aria-label={t.aria(p.nome)}
        aria-describedby={descricao}
        className="card-link block rounded-[20px] outline-none"
      >
        <div data-cursor-bolha={t.bolha} className="card-moldura">
          <CapaApresentacao projeto={p} variante={variante} prioridade={prioridade} />
        </div>

        <div data-card-texto className="mt-4 flex items-center justify-between gap-4">
          <Titulo className="min-w-0 truncate font-display text-[22px] leading-tight font-semibold tracking-[-0.01em] text-branco md:text-[28px]">
            {p.nome}
          </Titulo>
          <span aria-hidden className="card-seta">
            <ArrowUpRight className="size-[18px]" strokeWidth={1.75} />
          </span>
        </div>

        {/* Descrição e linha de tipo/tags: o nome do link é o aria-label ("Ver o projeto X"), que
            precisa conter o texto visível (WCAG 2.5.3); por isso elas ficam aria-hidden e a
            descrição entra como aria-describedby. */}
        <span
          id={descricao}
          aria-hidden
          data-card-texto
          className="mt-2 line-clamp-2 text-base text-nevoa md:line-clamp-1"
        >
          {p.resumo}
        </span>

        <div
          aria-hidden
          data-card-texto
          className="mt-4 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-6"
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
