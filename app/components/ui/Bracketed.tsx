import clsx from 'clsx'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** Legenda mono abaixo: `FIG.03 — CARDIO DHERMA / HOME`. */
  legenda?: string
  className?: string
}

const CANTOS = [
  'top-[var(--b)] left-[var(--b)] border-t border-l',
  'top-[var(--b)] right-[var(--b)] border-t border-r',
  'bottom-[var(--b)] left-[var(--b)] border-b border-l',
  'bottom-[var(--b)] right-[var(--b)] border-b border-r',
]

/**
 * Mídia com colchetes de mira (DESIGN §6.5): 4 cantos de 14px / 1px na cor `destaque` do tema,
 * afastados 8px da imagem; no hover se aproximam 4px (0.4s).
 */
export function Bracketed({ children, legenda, className }: Props) {
  return (
    <figure className={clsx('group/br m-0', className)}>
      <div className="relative [--b:-8px] hover:[--b:-4px]">
        {children}
        {CANTOS.map((c) => (
          <span
            key={c}
            aria-hidden
            className={clsx(
              'pointer-events-none absolute size-3.5 border-destaque transition-[top,right,bottom,left] duration-400 ease-out-expo',
              c,
            )}
          />
        ))}
      </div>
      {legenda && <figcaption className="mt-4 label text-texto-2">{legenda}</figcaption>}
    </figure>
  )
}
