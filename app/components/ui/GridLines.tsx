import clsx from 'clsx'
import { useEffect, useRef, type CSSProperties } from 'react'

/**
 * Grade visível (DESIGN §5): 12 linhas verticais de 1px na cor da linha do tema, alinhadas ao início
 * de cada coluna do container (gap 24px; 16px no mobile). Opacidade 1 no escuro e 0.7 no claro.
 * No mobile vira uma grade de 4 colunas (linhas das colunas 1, 4, 7 e 10), mais discreta (50%):
 * 12 linhas em 390px viram ruído.
 *
 * `desenhar` (Sobre, 08/12): tom próprio (`linha-clara` no claro, `#16191f` no escuro) e as linhas
 * descem de cima para baixo uma vez ao entrar na tela (scaleY 0 → 1, 1.2s expo, 40ms entre elas).
 * Só CSS: o IntersectionObserver põe `data-visto` uma vez e desliga. Com movimento reduzido, já
 * desenhadas (`.grade-desenha` em `index.css`).
 */
export function GridLines({ className, desenhar }: { className?: string; desenhar?: boolean }) {
  const raiz = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = raiz.current
    if (!desenhar || !el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [desenhar])

  return (
    <div
      ref={raiz}
      aria-hidden
      className={clsx(
        'pointer-events-none absolute inset-0 opacity-(--t-grade-opacidade)',
        desenhar && 'grade-desenha',
        className,
      )}
    >
      <div className="container-site grid h-full grid-cols-12 gap-4 md:gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            style={desenhar ? ({ '--i': i } as CSSProperties) : undefined}
            className={clsx(
              'h-full border-l border-linha max-md:opacity-50',
              i % 3 !== 0 && 'max-md:border-transparent',
            )}
          />
        ))}
      </div>
    </div>
  )
}
