import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router'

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
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap select-none'

/**
 * `btn-fill` / `btn-primary` / `btn-secondary` estão em `index.css` (hover com fundo preenchendo
 * de baixo para cima, em CSS puro). As cores mudam pelo `data-theme` da seção.
 */
const variants: Record<Variant, string> = {
  primary: 'btn-fill btn-primary h-12 rounded-sm px-5 text-[0.9375rem] font-medium',
  secondary: 'btn-fill btn-secondary h-12 rounded-sm px-5 text-[0.9375rem] font-medium',
  'ghost-mono': 'label min-h-11 px-1 text-texto',
}

/**
 * Botão (DESIGN §6.3, ajuste aprovado em 08/12). `href` vira link (interno com <Link>, externo com
 * <a>); sem `href`, <button>. Hover/foco: um fundo sobe de baixo para cima e a cor do texto troca
 * junto; a seta anda 2px na diagonal. O rótulo nunca muda de caractere (sem scramble). Nenhuma
 * largura muda no hover.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', children, external, icon, className, ...rest } = props

  const seta =
    icon === null
      ? null
      : (icon ??
        (variant === 'primary' || external ? (
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-[350ms] ease-[cubic-bezier(.7,0,.3,1)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-focus-visible/btn:translate-x-0.5 group-focus-visible/btn:-translate-y-0.5 motion-reduce:transition-none"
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
            'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out-expo group-hover/btn:bg-[length:100%_1px] group-focus-visible/btn:bg-[length:100%_1px]',
        )}
      >
        {children}
      </span>
      {seta}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </>
  )

  const cls = clsx(base, variants[variant], className)

  if (rest.href !== undefined) {
    const { href, ...a } = rest as AsLink
    if (external || /^(https?:|mailto:|tel:)/.test(href) || href.endsWith('.pdf')) {
      return (
        <a
          href={href}
          className={cls}
          {...(external ? { target: '_blank', rel: 'noopener' } : {})}
          {...a}
        >
          {conteudo}
        </a>
      )
    }
    return (
      <Link to={href} className={cls} {...a}>
        {conteudo}
      </Link>
    )
  }

  const { type = 'button', ...b } = rest as AsButton
  return (
    <button type={type} className={cls} {...b}>
      {conteudo}
    </button>
  )
}
