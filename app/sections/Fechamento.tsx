import { Fragment, useRef, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { fechamento } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap, useGSAP } from '~/lib/gsap'

/** Cada palavra em duas camadas: névoa embaixo e branco por cima (acende só com opacity). */
function Palavras({ texto }: { texto: string }) {
  // O espaço fica fora do inline-block (dentro dele, colapsaria).
  return texto.split(' ').map((p, i, arr) => (
    <Fragment key={i}>
      <span className="relative inline-block">
        <span className="text-nevoa motion-reduce:text-branco">{p}</span>
        <span
          data-acende
          aria-hidden
          className="absolute inset-0 text-branco opacity-0 motion-reduce:hidden"
        >
          {p}
        </span>
      </span>
      {i < arr.length - 1 && ' '}
    </Fragment>
  ))
}

const BOTAO_BRANCO = {
  '--btn-primario-fundo': '#ffffff',
  '--btn-primario-texto': '#0a0b0d',
  '--btn-fill': '#0a0b0d',
  '--btn-fill-texto': '#ffffff',
} as CSSProperties

/**
 * Frases + banner CTA `#contato` (rodada 4, 08/12; COPY §2.8, rascunho). Seção presa (pin) por
 * ~200% da tela (160% abaixo de 1024px), fundo preto, tudo num timeline com `scrub`:
 * 1. "Tem um projeto em mente?": as palavras acendem uma a uma (névoa → branco, por opacity);
 * 2. a frase 1 sobe e some; a frase 2 entra de baixo, já acendendo;
 * 3. um retângulo azul (raio 24) aparece atrás da frase e cresce até a tela inteira (clip-path
 *    inset com o raio indo a 0) e vira o banner: bolinhas azul-700, frase em branco, texto e o botão
 *    branco "Chamar no WhatsApp".
 * Só transform, opacity e clip-path. Movimento reduzido: sem pin, as duas frases e o banner um
 * embaixo do outro (classes `motion-safe:`/`motion-reduce:`).
 */
export function Fechamento() {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const q = gsap.utils.selector(raiz)
          const [f1, f2] = q('[data-frase]')
          const fundo = q('[data-banner-fundo]')
          const cta = q('[data-cta]')
          const acende1 = f1.querySelectorAll('[data-acende]')
          const acende2 = f2.querySelectorAll('[data-acende]')

          gsap.set(f2, { yPercent: 60, autoAlpha: 0 })
          gsap.set(fundo, { clipPath: 'inset(41% 39% 41% 39% round 24px)', autoAlpha: 0 })
          gsap.set(cta, { y: 24, autoAlpha: 0 })

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: raiz.current,
              start: 'top top',
              end: ctx.conditions!.desktop ? '+=200%' : '+=160%',
              pin: q('[data-palco]')[0],
              scrub: 0.6,
            },
          })
          tl.to(acende1, { opacity: 1, duration: 0.05, stagger: 0.05 }, 0)
            .to(f1, { yPercent: -60, autoAlpha: 0, duration: 0.12, ease: 'power1.in' }, 0.28)
            .to(f2, { yPercent: 0, autoAlpha: 1, duration: 0.12, ease: 'power1.out' }, 0.39)
            .to(acende2, { opacity: 1, duration: 0.04, stagger: 0.04 }, 0.42)
            .to(fundo, { autoAlpha: 1, duration: 0.04 }, 0.6)
            .to(
              fundo,
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.26, ease: 'power2.inOut' },
              0.6,
            )
            .to(cta, { y: 0, autoAlpha: 1, duration: 0.1, ease: 'power2.out' }, 0.88)
            .to({}, { duration: 0.04 })
        },
      )
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const display =
    'font-display text-[clamp(2.5rem,7vw,7.5rem)] leading-[0.92] font-extrabold uppercase [font-stretch:62%] text-balance'

  return (
    <section
      ref={raiz}
      id="contato"
      data-theme="escuro"
      aria-labelledby="contato-titulo"
      className="relative bg-preto text-branco"
    >
      <div
        data-palco
        className="relative motion-safe:h-svh motion-safe:min-h-[560px] motion-safe:overflow-clip"
      >
        {/* Frase 1 */}
        <div className="container-site grid place-items-center text-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          <p data-frase className={display}>
            <Palavras texto={fechamento.frase1} />
          </p>
        </div>

        {/* Banner: o fundo azul cresce atrás da frase 2 e vira o CTA. */}
        <div className="relative grid place-items-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          <div
            data-banner-fundo
            aria-hidden
            className="fundo-pontos absolute inset-0 bg-azul"
            style={{ '--ponto': 'var(--color-azul-700)' } as CSSProperties}
          />
          <div className="relative container-site flex flex-col items-center text-center">
            <h2 id="contato-titulo" data-frase className={display}>
              <Palavras texto={fechamento.frase2} />
            </h2>
            <div data-cta className="mt-8 flex flex-col items-center gap-8">
              <p className="max-w-[40ch] text-lg text-branco/90 md:text-xl">{fechamento.texto}</p>
              <Button
                href={wa(MSG.cta)}
                external
                iconeInicio={<IconeWhatsApp />}
                className="h-14! px-7! text-base!"
                style={BOTAO_BRANCO}
              >
                {fechamento.botao}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
