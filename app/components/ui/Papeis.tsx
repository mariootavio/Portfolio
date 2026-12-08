import { Fragment, useRef } from 'react'
import { hero } from '~/content/copy'
import { gsap, useGSAP } from '~/lib/gsap'
import { introStart } from '~/lib/intro'

/**
 * Papeis (DESIGN §6.16, revisto em 08/12): os dois papéis lado a lado com `+` entre eles
 * (empilhados no mobile), cada um com um selo simples (ponto azul + legenda em Archivo) acima.
 * Sem digitação nem cursor de terminal: depois da abertura o sublinhado azul de cada papel cresce
 * uma vez (0.9s, expo.out, 0.12s entre eles). Sem loop. O HTML pré-renderizado já traz o estado
 * final; com movimento reduzido nada anima.
 */
export function Papeis() {
  const { itens, ariaLabel } = hero.papeis
  const raiz = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const linhas = gsap.utils.toArray<HTMLElement>('[data-sublinha]', raiz.current)
        gsap.set(linhas, { scaleX: 0 })
        let vivo = true
        void introStart.then(() => {
          if (!vivo) return
          gsap.to(linhas, { scaleX: 1, duration: 0.9, ease: 'expo.out', stagger: 0.12, delay: 0.5 })
        })
        return () => {
          vivo = false
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    // Grupo com nome (COPY §2.1) para o leitor ler os dois papéis juntos.
    <div
      ref={raiz}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="group"
      aria-label={ariaLabel}
      className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-end md:gap-x-[clamp(12px,2vw,28px)] md:gap-y-4"
    >
      {itens.map((p, i) => (
        <Fragment key={p.titulo}>
          {i > 0 && (
            <span
              aria-hidden
              data-hero-item
              className="hidden pb-3 text-[clamp(18px,2vw,28px)] leading-none text-texto-2 md:block"
            >
              +
            </span>
          )}
          <p data-hero-item className="relative flex flex-col gap-2 pb-2.5">
            <span className="inline-flex items-center gap-2 text-[13px] leading-none font-medium text-texto-2">
              <span aria-hidden className="size-1.5 rounded-full bg-azul" />
              {p.legenda}
            </span>
            <span className="font-sans text-[clamp(22px,2.5vw,38px)] leading-none font-bold whitespace-nowrap text-branco max-md:text-2xl">
              {p.titulo}
            </span>
            <span
              aria-hidden
              data-sublinha
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-azul to-azul-claro"
            />
          </p>
        </Fragment>
      ))}
    </div>
  )
}
