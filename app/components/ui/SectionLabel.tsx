import clsx from 'clsx'

type Props = {
  /** `[03] PROJETOS` */
  rotulo: string
  /** Índice técnico à direita, alinhado à coluna 12: `0x03 · 13 itens`. */
  indice?: string
  className?: string
}

/**
 * Rótulo de seção (DESIGN §5): mono `label`, rótulo à esquerda na cor do tema e índice à direita
 * em `texto-2`. `data-scramble` marca os textos que embaralham ao entrar (DESIGN §7).
 */
export function SectionLabel({ rotulo, indice, className }: Props) {
  return (
    <div className={clsx('flex items-baseline justify-between gap-6 label', className)}>
      <p className="text-rotulo" data-scramble>
        {rotulo}
      </p>
      {indice && (
        <p className="text-right text-texto-2" data-scramble>
          {indice}
        </p>
      )}
    </div>
  )
}
