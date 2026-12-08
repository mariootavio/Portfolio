import clsx from 'clsx'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Legenda abaixo, em Archivo: `Cardio Dherma, home`. */
  legenda?: string
  className?: string
}

/**
 * Mídia com legenda opcional. Os colchetes de mira dos cantos saíram no ajuste de 08/12 (a
 * estética técnica ficou só nos fundos); o nome do componente ficou para não espalhar a troca.
 */
export function Bracketed({ children, legenda, className }: Props) {
  return (
    <figure className={clsx('m-0', className)}>
      {children}
      {legenda && <figcaption className="mt-4 label text-texto-2">{legenda}</figcaption>}
    </figure>
  )
}
