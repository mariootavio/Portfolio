import clsx from 'clsx'

type Props = {
  /** Nome da seção: `Projetos`. */
  rotulo: string
  className?: string
}

/**
 * Eyebrow da seção (ajuste de 08/12): Archivo 500, 14px, sentence case, na cor secundária do
 * tema. Sem colchetes, número, índice técnico nem embaralhamento.
 */
export function SectionLabel({ rotulo, className }: Props) {
  return <p className={clsx('label text-texto-2', className)}>{rotulo}</p>
}
