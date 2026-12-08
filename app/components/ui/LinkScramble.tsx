import { Link, type LinkProps } from 'react-router'
import { useScramble } from '~/lib/useScramble'

type Props = Omit<LinkProps, 'children'> & { children: string; extra?: React.ReactNode }

/**
 * Link interno cujo rótulo embaralha no hover/foco (DESIGN §7): 400ms, só desktop com movimento,
 * sempre termina no texto final.
 */
export function LinkScramble({ children, extra, onMouseEnter, onFocus, ...rest }: Props) {
  const { ref, onEnter } = useScramble<HTMLSpanElement>()
  return (
    <Link
      {...rest}
      onMouseEnter={(e) => {
        onEnter()
        onMouseEnter?.(e)
      }}
      onFocus={(e) => {
        onEnter()
        onFocus?.(e)
      }}
    >
      <span ref={ref}>{children}</span>
      {extra}
    </Link>
  )
}
