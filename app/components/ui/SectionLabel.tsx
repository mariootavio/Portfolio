import clsx from 'clsx'
import { useEffect, useRef } from 'react'

type Props = {
  rotulo: string
  className?: string
}

/**
 * Rótulo de seção (08/12): pílula de 32px com o ponto azul pulsando (cores pelo tema:
 * `--t-pilula-*` em `index.css`). O mesmo em todas as seções e páginas. Entra com fade + y 8px
 * quando chega na tela (o IntersectionObserver só põe `data-visto` uma vez); com movimento
 * reduzido ou sem JS, já aparece.
 */
export function SectionLabel({ rotulo, className }: Props) {
  const el = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const p = el.current
    if (!p) return
    p.setAttribute('data-entra', '')
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        p.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(p)
    return () => io.disconnect()
  }, [])

  return (
    <p ref={el} className={clsx('rotulo-pilula', className)}>
      <span aria-hidden className="rotulo-ponto" />
      {rotulo}
    </p>
  )
}
