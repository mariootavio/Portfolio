import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { servicos } from '~/content/copy'
import { initAppear } from '~/lib/appear'
import { gsap, SCRAMBLE, useGSAP } from '~/lib/gsap'

const nn = (i: number) => String(i).padStart(2, '0')

/**
 * O que eu faço `#servicos` (prompt 06; DESIGN §3.2, §5; COPY §2.4). Seção clara que sobe 48px
 * sobre o Sobre, com lista editorial numerada (não cards). O header lê o `data-theme` e fica claro.
 * Sem JS ou com movimento reduzido, tudo aparece pronto.
 */
export function Servicos() {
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

        q<HTMLElement>('[data-servico]').forEach((linha) => {
          const st = { trigger: linha, start: 'top 85%', once: true }
          // Divisória desenha da esquerda.
          gsap.from(linha.querySelector('[data-divisoria]'), {
            scaleX: 0,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: st,
          })
          // Número conta de 00.
          const num = linha.querySelector<HTMLElement>('[data-numero]')!
          const fim = Number(num.dataset.numero)
          const n = { v: 0 }
          num.textContent = nn(0)
          gsap.to(n, {
            v: fim,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: st,
            onUpdate: () => (num.textContent = nn(Math.round(n.v))),
          })
          // Título, descrição e tags.
          gsap.from(linha.querySelectorAll('[data-entra]'), {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 0.1,
            scrollTrigger: st,
          })
        })
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <ThemeSection ref={raiz} tema="claro" sobe id="servicos" aria-labelledby="servicos-titulo">
      <SectionLabel rotulo={servicos.rotulo} indice={servicos.indice} />

      <div className="mt-12 grid grid-cols-12 gap-4 md:mt-16 md:gap-6">
        <h2 id="servicos-titulo" data-lines className="col-span-12 display-l md:col-span-9">
          {servicos.h2}
        </h2>
      </div>

      <ol className="mt-14 md:mt-20">
        {servicos.itens.map((s, i) => (
          <li key={s.titulo} data-servico className="group relative">
            <span
              aria-hidden
              data-divisoria
              className="absolute inset-x-0 top-0 h-px origin-left bg-linha"
            />
            {/* Fundo branco no hover: sai um pouco do container para o texto não encostar na borda. */}
            <div className="relative -mx-3 grid grid-cols-12 gap-x-4 gap-y-4 rounded-card px-3 py-8 transition-colors duration-300 ease-out-expo md:-mx-4 md:gap-x-6 md:px-4 md:py-10 lg:hover:bg-branco">
              <p className="col-span-12 flex items-baseline gap-4 md:contents">
                <span
                  aria-hidden
                  data-numero={i + 1}
                  className="numero text-[clamp(3rem,6vw,6.5rem)] text-chumbo transition-colors duration-300 md:col-span-2 lg:group-hover:text-azul"
                >
                  {nn(i + 1)}
                </span>
                <span data-entra className="h3 md:col-span-4 md:col-start-3 md:self-start md:pt-2">
                  {s.titulo}
                  <ArrowRight
                    aria-hidden
                    className="ml-2 hidden size-[0.85em] -translate-x-2 align-[-0.1em] text-azul opacity-0 transition-[opacity,translate] duration-300 ease-out-expo lg:inline-block lg:group-hover:translate-x-0 lg:group-hover:opacity-100"
                  />
                </span>
              </p>
              <p
                data-entra
                className="col-span-12 body text-chumbo md:col-span-5 md:col-start-7 md:pt-2 lg:col-span-4"
              >
                {s.texto}
              </p>
              <ul
                data-entra
                aria-label={`${s.titulo}: ferramentas`}
                className="col-span-12 flex flex-wrap gap-2 md:col-span-12 md:col-start-7 lg:col-span-2 lg:col-start-11 lg:flex-col lg:items-start lg:pt-2"
              >
                {s.tags.map((t) => (
                  <li
                    key={t}
                    className="inline-flex h-8 items-center rounded-lg border border-linha bg-gelo px-2.5 tag whitespace-nowrap text-texto transition-colors duration-300 lg:group-hover:border-linha-clara lg:group-hover:bg-branco"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
        <li aria-hidden className="h-px bg-linha" />
      </ol>
    </ThemeSection>
  )
}
