import { Fragment, useRef } from 'react'
import { faixa } from '~/content/copy'
import { getLenis, gsap, useGSAP } from '~/lib/gsap'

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
 * - Um só callback no `gsap.ticker` para as duas: a velocidade soma a do Lenis (suavizada) e o
 *   sentido inverte quando a rolagem sobe. O callback sai do ticker com a faixa fora da tela; com a
 *   aba oculta o ticker inteiro dorme (`gsap.ts`).
 * - Ao entrar, as faixas chegam girando de 0° até a rotação final com o scroll (scrub curto).
 * - Texto acessível único (`sr-only`); as faixas são `aria-hidden`. Movimento reduzido: paradas,
 *   já giradas.
 */
export function Faixa() {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(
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
        let vel = 0
        let sentido = 1
        const passo = (_: number, dt: number) => {
          const v = getLenis()?.velocity ?? 0
          if (Math.abs(v) > 0.5) sentido = Math.sign(v)
          vel += (Math.abs(v) - vel) * 0.08
          const desloc = ((VEL_BASE + vel * 25) * sentido * dt) / 1000
          // A anda para a esquerda, B para a direita (rolando para cima, o contrário).
          for (let i = 0; i < 2; i++) {
            const m = metade[i] || 1
            pos[i] += i === 0 ? -desloc : desloc
            pos[i] = ((pos[i] % m) - m) % m // sempre em (−m, 0]
            set[i](pos[i])
          }
        }

        let ligado = false
        const io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting && !ligado) gsap.ticker.add(passo)
          else if (!e.isIntersecting && ligado) gsap.ticker.remove(passo)
          ligado = e.isIntersecting
        })
        io.observe(el)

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
          gsap.ticker.remove(passo)
          io.disconnect()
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
      className="fundo-pontos relative z-10 -mt-12 overflow-x-clip rounded-t-section bg-fundo pb-7 md:pb-12"
    >
      <p className="sr-only">{faixa.frase}</p>
      {/* Área das faixas; o pb da seção fica por baixo da borda arredondada de O que eu faço. */}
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
