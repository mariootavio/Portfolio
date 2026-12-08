import clsx from 'clsx'
import { Link } from 'react-router'

type Props = {
  /** O cursor `_` pisca (steps(1), 1.1s). Parado com movimento reduzido. */
  blink?: boolean
  /** Vira link para `/` com aria-label (uso no header). */
  link?: boolean
  className?: string
}

/**
 * Monograma `MO_` (DESIGN §6.1). Inline para herdar a cor do tema com `currentColor` no M e no O;
 * o cursor é sempre `azul`. A altura vem do `className` (`h-6` no header, `h-5` compacto).
 * Paths de `app/assets/brand/mo-monograma-*.svg`.
 */
export function Monogram({ blink, link, className }: Props) {
  const svg = (
    <svg
      viewBox="0 0 116 48"
      className={clsx('h-6 w-auto', className)}
      aria-hidden={link ? true : undefined}
      role={link ? undefined : 'img'}
      aria-label={link ? undefined : 'Mario Otavio'}
      focusable="false"
    >
      <g fill="currentColor">
        <path d="M0 48V0h12l10 22L32 0h12v48H34V20l-8 16h-8l-8-16v28z" />
        <path
          fillRule="evenodd"
          d="M58 0h24a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8zm2 10v28h20V10z"
        />
      </g>
      <rect
        x="96"
        y="40"
        width="20"
        height="8"
        className={clsx('fill-azul', blink && 'cursor-pisca')}
      />
    </svg>
  )

  if (!link) return svg
  return (
    <Link
      to="/"
      aria-label="Mario Otavio, início"
      data-logo
      className="inline-flex min-h-11 items-center rounded-sm text-texto"
    >
      {svg}
    </Link>
  )
}
