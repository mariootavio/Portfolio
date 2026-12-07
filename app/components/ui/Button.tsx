import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router'
import { useScramble } from '~/lib/useScramble'

type Variant = 'primary' | 'secondary' | 'ghost-mono'

type Common = {
  variant?: Variant
  children: string
  /** Abre em nova aba: `target="_blank" rel="noopener"` + ↗ + "(abre em nova aba)". */
  external?: boolean
  /** Ícone à direita (padrão do primary: ArrowUpRight). `null` remove. */
  icon?: ReactNode | null
  className?: string
}

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'>
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'children'>

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-[0.98]'

const variants: Record<Variant, string> = {
  primary:
    'h-12 rounded-sm bg-azul px-5 text-[0.9375rem] font-medium text-branco hover:bg-[color-mix(in_oklab,var(--color-azul),white_8%)]',
  secondary:
    'h-12 rounded-sm border border-linha px-5 text-[0.9375rem] font-medium text-texto hover:border-destaque',
  'ghost-mono': 'label min-h-11 px-1 text-texto',
}

/**
 * Botão (DESIGN §6.3). `href` vira link (interno com <Link>, externo com <a>); sem `href`, <button>.
 * O rótulo embaralha no hover (só desktop, sem movimento reduzido).
 */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', children, external, icon, className, ...rest } = props
  const { ref, onEnter } = useScramble<HTMLSpanElement>()

  const seta =
    icon === null
      ? null
      : (icon ??
        (variant === 'primary' || external ? (
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        ) : null))

  const conteudo = (
    <>
      {variant === 'ghost-mono' && (
        <span aria-hidden className="text-destaque">
          &gt;
        </span>
      )}
      <span
        className={clsx(
          variant === 'ghost-mono' &&
            'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/btn:bg-[length:100%_1px]',
        )}
      >
        <span ref={ref}>{children}</span>
      </span>
      {seta}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </>
  )

  const cls = clsx(base, variants[variant], className)

  if (rest.href !== undefined) {
    const { href, onMouseEnter, ...a } = rest as AsLink
    const handlers = {
      onMouseEnter: (e: React.MouseEvent<HTMLAnchorElement>) => {
        onEnter()
        onMouseEnter?.(e)
      },
    }
    if (external || /^(https?:|mailto:|tel:)/.test(href) || href.endsWith('.pdf')) {
      return (
        <a
          href={href}
          className={cls}
          {...(external ? { target: '_blank', rel: 'noopener' } : {})}
          {...a}
          {...handlers}
        >
          {conteudo}
        </a>
      )
    }
    return (
      <Link to={href} className={cls} {...a} {...handlers}>
        {conteudo}
      </Link>
    )
  }

  const { onMouseEnter, type = 'button', ...b } = rest as AsButton
  return (
    <button
      type={type}
      className={cls}
      {...b}
      onMouseEnter={(e) => {
        onEnter()
        onMouseEnter?.(e)
      }}
    >
      {conteudo}
    </button>
  )
}
