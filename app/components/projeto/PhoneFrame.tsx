import clsx from 'clsx'
import type { ReactNode } from 'react'

/**
 * Moldura de celular própria (DESIGN §6.12): raio 44, borda 10px `grafite`, sem marca.
 * A tela dentro ocupa a largura e corta o que passar da proporção.
 */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        'relative aspect-[390/844] overflow-hidden rounded-[44px] border-[10px] border-grafite bg-preto shadow-[0_24px_60px_rgb(0_0_0/0.45)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
