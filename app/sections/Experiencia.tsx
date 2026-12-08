import { Download } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { experiencia } from '~/content/copy'
import { initAppear } from '~/lib/appear'
import { CV } from '~/lib/config'
import { gsap, SCRAMBLE, useGSAP } from '~/lib/gsap'

/** Altura da tela em que a linha "passa" (a ponta da linha e o acender dos pontos usam a mesma). */
const MARCA = 'top 70%'

/**
 * Experiência `#experiencia` (prompt 09; DESIGN §7 Linha desenhando; COPY §2.7). Seção clara com
 * timeline vertical: a linha de 1px se desenha presa ao scroll (DrawSVG) e o ponto de cada item
 * acende quando ela passa. Sem JS ou com movimento reduzido, a linha está inteira e os pontos acesos.
 */
export function Experiencia() {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
        q('[data-scramble]').forEach((el) => {
          const texto = el.textContent ?? ''
          gsap.to(el, {
            duration: 0.6,
            scrambleText: { text: texto, chars: SCRAMBLE.rotulo, revealDelay: 0.1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })

        const lista = q('[data-timeline]')[0]
        gsap.fromTo(
          q('[data-linha]'),
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: { trigger: lista, start: MARCA, end: 'bottom 70%', scrub: true },
          },
        )

        q<HTMLElement>('[data-item-exp]').forEach((item) => {
          const ponto = item.querySelector<HTMLElement>('[data-ponto]')!
          ponto.removeAttribute('data-aceso')
          gsap.from(item.querySelectorAll('[data-entra]'), {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          })
          gsap.timeline({
            scrollTrigger: {
              trigger: ponto,
              start: 'center 70%',
              onEnter: () => ponto.setAttribute('data-aceso', ''),
              onLeaveBack: () => ponto.removeAttribute('data-aceso'),
            },
          })
        })

        return () => q('[data-ponto]').forEach((p) => p.setAttribute('data-aceso', ''))
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <ThemeSection
      ref={raiz}
      tema="claro"
      sobe
      id="experiencia"
      aria-labelledby="experiencia-titulo"
    >
      <SectionLabel rotulo={experiencia.rotulo} indice={experiencia.indice} />
      <h2 id="experiencia-titulo" data-lines className="mt-12 display-l md:mt-16">
        {experiencia.h2}
      </h2>

      <div data-timeline className="relative mt-14 md:mt-20">
        {/* Linha: na col 3 no desktop, à esquerda no mobile. Fica atrás dos pontos. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 md:grid md:grid-cols-12 md:gap-6"
        >
          <svg
            className="absolute top-0 bottom-0 left-[4px] h-full w-px overflow-visible md:static md:col-start-3 md:ml-[4px]"
            preserveAspectRatio="none"
            viewBox="0 0 1 100"
          >
            <line
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100"
              className="stroke-linha-clara"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              data-linha
              x1="0.5"
              y1="0"
              x2="0.5"
              y2="100"
              className="stroke-azul"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        <ol className="relative">
          {experiencia.itens.map((x, i) => (
            <li
              key={x.onde}
              data-item-exp
              className="relative grid grid-cols-12 gap-x-4 gap-y-2 pb-14 pl-8 last:pb-0 md:gap-x-6 md:pb-20 md:pl-0"
            >
              <p data-entra className="col-span-12 label text-chumbo md:col-span-2 md:pt-1.5">
                {x.periodo}
              </p>
              <span
                aria-hidden
                data-ponto
                data-aceso
                className="absolute top-1 left-0 size-[9px] rounded-full border border-linha-clara bg-gelo transition-colors duration-300 data-aceso:border-azul data-aceso:bg-azul md:static md:col-span-1 md:col-start-3 md:mt-2"
              />
              <div className="col-span-12 md:col-span-7 md:col-start-4">
                <h3 data-entra className="flex flex-wrap items-center gap-3 h3">
                  {x.onde}
                  {i === 0 && (
                    <span className="inline-flex items-center rounded-md border border-azul px-2 py-0.5 font-mono text-[11px] font-normal text-azul">
                      {experiencia.atual}
                    </span>
                  )}
                </h3>
                <p data-entra className="mt-2 label text-chumbo">
                  {x.cargo}
                </p>
                <p data-entra className="mt-4 body text-chumbo">
                  {x.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-20 grid grid-cols-12 gap-x-4 md:mt-28 md:gap-x-6">
        <h3 className="col-span-12 label text-rotulo md:col-span-2">
          {experiencia.certificacoesTitulo}
        </h3>
        <ul
          data-appear-stagger
          className="col-span-12 mt-6 grid grid-cols-1 border-t border-linha md:col-span-10 md:mt-0 md:grid-cols-2 md:gap-x-6"
        >
          {experiencia.certificacoes.map((c) => (
            <li key={c} className="border-b border-linha py-3.5 code text-texto">
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div data-appear className="mt-12 md:mt-16">
        <Button
          href={CV}
          variant="secondary"
          download="mario-otavio-cv.pdf"
          icon={<Download aria-hidden className="size-4" />}
        >
          {experiencia.cv}
        </Button>
      </div>
    </ThemeSection>
  )
}
