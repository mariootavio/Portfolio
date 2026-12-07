import clsx from 'clsx'
import type { ComponentPropsWithoutRef } from 'react'

type Props = {
  children: string
  /** Variante `count`: número à direita em `texto-2` (`React 6`). */
  count?: number
  /** Estado selecionado (só quando é botão): `aria-pressed`, borda e texto `destaque`. */
  selected?: boolean
  className?: string
} & Omit<ComponentPropsWithoutRef<'button'>, 'children'>

const base =
  'tag relative inline-flex h-8 items-center gap-2 rounded-lg border px-2.5 whitespace-nowrap transition-colors duration-300 ease-out-expo'

/**
 * Chip / Tag (DESIGN §6.4). Com `onClick` vira botão (área de toque de 44px via ::after);
 * sem, é um rótulo estático.
 */
export function Chip({ children, count, selected, className, onClick, ...rest }: Props) {
  const conteudo = (
    <>
      <span>{children}</span>
      {count !== undefined && (
        <span className="text-texto-2 tabular-nums" aria-label={`, ${count}`}>
          {count}
        </span>
      )}
    </>
  )

  if (!onClick) {
    return <span className={clsx(base, 'border-linha text-texto', className)}>{conteudo}</span>
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected ?? false}
      className={clsx(
        base,
        'cursor-pointer after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-[""]',
        selected ? 'border-destaque text-destaque' : 'border-linha text-texto hover:border-texto-2',
        className,
      )}
      {...rest}
    >
      {conteudo}
    </button>
  )
}
