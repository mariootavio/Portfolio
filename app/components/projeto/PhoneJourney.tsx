import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import type { Etapa } from '~/content/capturas'
import { MQ, ScrollTrigger } from '~/lib/gsap'
import { PhoneFrame } from './PhoneFrame'
import { TelaImg } from './TelaImg'

const nn = (i: number) => String(i + 1).padStart(2, '0')

/**
 * PhoneJourney (DESIGN §6.12): no desktop, o celular fica grudado no centro enquanto as etapas
 * passam à esquerda; a tela troca (crossfade + y 24px) quando a etapa cruza o meio da tela e o
 * progresso vertical em mono, à direita, acompanha. Cada etapa recebe foco (Tab), e o foco também
 * troca a tela. Mobile e movimento reduzido: sem pin, cada etapa com a própria tela.
 * Rodada 34: etapas com `titulo` + `texto` (Amparo app) mostram o título e o texto da etapa.
 */
export function PhoneJourney({ slug, etapas }: { slug: string; etapas: Etapa[] }) {
  const raiz = useRef<HTMLDivElement>(null)
  const [ativa, setAtiva] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia(MQ.desktop)
    let sts: ScrollTrigger[] = []
    const montar = () => {
      sts.forEach((s) => s.kill())
      sts = []
      if (!mq.matches || !raiz.current) return
      raiz.current.querySelectorAll<HTMLElement>('[data-etapa]').forEach((el, i) => {
        sts.push(
          ScrollTrigger.create({
            trigger: el,
            start: 'top 55%',
            end: 'bottom 55%',
            onToggle: (self) => self.isActive && setAtiva(i),
          }),
        )
      })
    }
    montar()
    mq.addEventListener('change', montar)
    return () => {
      mq.removeEventListener('change', montar)
      sts.forEach((s) => s.kill())
    }
  }, [])

  return (
    <div ref={raiz} className="grid grid-cols-12 gap-x-4 md:gap-x-6">
      {/* Etapas */}
      <ol className="col-span-12 lg:col-span-4">
        {etapas.map((e, i) => (
          // Cada etapa é focável: com o teclado, o foco troca a tela do celular.
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <li
            key={e.arquivo}
            data-etapa
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            onFocus={() => setAtiva(i)}
            className="flex flex-col justify-center gap-3 border-t border-linha py-10 first:border-t-0 focus-visible:outline-offset-[-2px] lg:min-h-[70vh] lg:border-t-0 lg:py-0"
          >
            <p className="label text-texto-2">
              {nn(i)} · {e.fluxo}
            </p>
            <p className="h3">{e.titulo ?? e.legenda}</p>
            {e.texto && <p className="body max-w-[36ch] text-texto-2">{e.texto}</p>}
            {/* Mobile / reduzido: a tela aparece junto da etapa. */}
            <div className="mt-6 lg:hidden">
              <PhoneFrame className="mx-auto w-[min(260px,70vw)]">
                <TelaImg slug={slug} tela={e} alt={e.titulo ?? e.legenda} sizes="260px" />
              </PhoneFrame>
            </div>
          </li>
        ))}
      </ol>

      {/* Celular grudado (desktop) */}
      <div aria-hidden className="hidden lg:col-span-4 lg:col-start-5 lg:block">
        <div className="sticky top-[calc(50vh-300px)] mx-auto w-[min(280px,100%)]">
          <PhoneFrame>
            {etapas.map((e, i) => (
              <div
                key={e.arquivo}
                className={clsx(
                  'absolute inset-0 transition-[opacity,translate] duration-500 ease-out-expo motion-reduce:transition-none',
                  i === ativa ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
                )}
              >
                <TelaImg slug={slug} tela={e} eager={i < 2} sizes="280px" />
              </div>
            ))}
          </PhoneFrame>
        </div>
      </div>

      {/* Progresso vertical (desktop) */}
      <div aria-hidden className="hidden lg:col-span-3 lg:col-start-10 lg:block">
        <ol className="sticky top-[calc(50vh-160px)] flex flex-col gap-3 border-l border-linha pl-5">
          {etapas.map((e, i) => (
            <li
              key={e.arquivo}
              className={clsx(
                'relative text-xs transition-colors duration-300',
                i === ativa ? 'text-texto' : 'text-texto-2',
              )}
            >
              <span
                className={clsx(
                  'absolute top-1/2 -left-[23px] size-[7px] -translate-y-1/2 rounded-full transition-colors duration-300',
                  i <= ativa ? 'bg-azul' : 'bg-linha',
                )}
              />
              {nn(i)} {(e.titulo ?? e.fluxo).toLowerCase()}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
