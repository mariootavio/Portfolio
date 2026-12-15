import { Fragment, useRef, type CSSProperties } from 'react'
import { faixa } from '~/content/copy'
import clsx from 'clsx'
import { gsap } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { registrarLoop } from '~/lib/loop'
import { VIRADA } from '~/lib/viradas'
import { useGradeContinua } from '~/lib/gradeContinua'

const ROT_A = -3
const ROT_B = 2.5
const VEL_BASE = 60 // px/s em repouso
const REPETICOES = 4 // por metade (a outra metade é a cópia que fecha o loop)

/**
 * Faixa cruzada (08/12, entre o Sobre e O que eu faço). Duas faixas largas que sangram além da
 * tela: A (frente, azul, −3°) com "Design e código na mesma mão" e B (atrás, preta, +2.5°) com as
 * frentes de trabalho, correndo em sentidos opostos.
 * - Loop sem emenda: o conteúdo é duplicado e volta ao chegar em 50% (a metade é medida na
 *   montagem e no resize, nunca por quadro).
 * - Roda no loop único do site (`lib/loop.ts`, um callback no `gsap.ticker`): a velocidade soma
 *   a do Lenis (suavizada) e o sentido inverte quando a rolagem sobe; parada fora da tela e com a
 *   aba oculta.
 * - Ao entrar, as faixas chegam girando de 0° até a rotação final com o scroll (scrub curto).
 * - Texto acessível único (`sr-only`); as faixas são `aria-hidden`. Movimento reduzido: paradas,
 *   já giradas.
 */
export function Faixa({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  useGradeContinua(raiz)

  useGSAPOcioso(
    () => {
      const el = raiz.current!
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const trilhos = gsap.utils.toArray<HTMLElement>('[data-trilho]', el)
        const faixas = gsap.utils.toArray<HTMLElement>('[data-faixa]', el)
        const set = trilhos.map((t) => gsap.quickSetter(t, 'x', 'px') as (v: number) => void)
        const metade = [0, 0]
        const medir = () => trilhos.forEach((t, i) => (metade[i] = t.scrollWidth / 2))
        medir()
        const ro = new ResizeObserver(medir)
        ro.observe(el)

        const pos = [0, 0]
        const parar = registrarLoop(el, (_t, dt, vel, sentido) => {
          const desloc = ((VEL_BASE + vel * 25) * sentido * dt) / 1000
          // B anda para um lado e A para o outro (rolando para cima, o contrário).
          for (let i = 0; i < 2; i++) {
            const m = metade[i] || 1
            pos[i] += i === 0 ? -desloc : desloc
            pos[i] = ((pos[i] % m) - m) % m // sempre em (−m, 0]
            set[i](pos[i])
          }
        })

        // Chegam girando de 0° até a rotação final junto com a rolagem.
        gsap.fromTo(
          faixas,
          { rotation: 0 },
          {
            rotation: (i: number) => (i === 0 ? ROT_B : ROT_A),
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.6 },
          },
        )

        return () => {
          parar()
          ro.disconnect()
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const conteudoA = Array.from({ length: REPETICOES * 2 }, (_, i) => (
    <Fragment key={i}>
      <span>{faixa.frase}</span>
      <span
        aria-hidden
        className="mx-[0.45em] inline-block size-3.5 shrink-0 rounded-full bg-branco"
      />
    </Fragment>
  ))
  const conteudoB = Array.from({ length: REPETICOES * 3 }, (_, i) => (
    <span key={i} className="pr-[0.9em]">
      {faixa.apoio}
    </span>
  ))

  return (
    <section
      ref={raiz}
      data-theme="claro"
      // Rodada 22: fundo #FFFFFF entre "Como eu trabalho" e a Trajetória (as três em branco
      // contínuo, com a grade de pontos alinhada entre elas). As faixas não mudam.
      data-tema="branco"
      style={{ '--t-fundo': 'var(--color-branco)' } as CSSProperties}
      className={clsx(virada && VIRADA, 'fundo-pontos relative overflow-x-clip bg-fundo')}
    >
      <p className="sr-only">{faixa.frase}</p>
      {/* Área das faixas: alta o bastante para as faixas giradas não cortarem. */}
      <div className="relative h-[34vw] min-h-[180px] lg:h-[20vw] lg:min-h-[260px]">
        {/* B (atrás) e A (frente): o posicionamento fica no wrapper; o giro, na faixa. */}
        <div aria-hidden className="absolute inset-x-[-10vw] top-1/2 -translate-y-1/2">
          <div
            data-faixa
            className="bg-preto py-[0.35em] font-display text-[clamp(1.5rem,3.6vw,3.75rem)] leading-none font-extrabold whitespace-nowrap text-nevoa uppercase [font-stretch:62%]"
            style={{ transform: `rotate(${ROT_B}deg)` }}
          >
            <div data-trilho className="flex w-max will-change-transform">
              {conteudoB}
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute inset-x-[-10vw] top-1/2 -translate-y-1/2">
          <div
            data-faixa
            className="bg-azul py-[0.3em] font-display text-[clamp(2.5rem,6vw,6rem)] leading-none font-extrabold whitespace-nowrap text-branco uppercase [font-stretch:62%]"
            style={{ transform: `rotate(${ROT_A}deg)` }}
          >
            <div data-trilho className="flex w-max items-center will-change-transform">
              {conteudoA}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
