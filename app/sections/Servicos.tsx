import clsx from 'clsx'
import { useEffect, useId, useRef, useState } from 'react'
import { DotSymbol } from '~/components/ui/DotSymbol'
import { GridLines } from '~/components/ui/GridLines'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { servicos } from '~/content/copy'
import { initAppear } from '~/lib/appear'
import { gsap, scrambleAoEntrar, useGSAP } from '~/lib/gsap'

const nn = (i: number) => String(i + 1).padStart(2, '0')
const TEMPO = 6 // s por frente

/**
 * O que eu faço `#servicos` (remodelagem de 08/12; COPY §2.4). Seção clara que sobe 48px sobre o
 * Sobre. Acordeão das 4 frentes (col 1–7) e, ao fundo da seção inteira, o símbolo de pontos da
 * frente ativa (`DotSymbol`, sem moldura). A frente troca sozinha a cada 6s (barra azul na base),
 * pausa com o mouse sobre a lista; hover (mouse), clique e foco selecionam.
 */
export function Servicos() {
  const raiz = useRef<HTMLElement>(null)
  const lista = useRef<HTMLOListElement>(null)
  const base = useId()
  const [ativo, setAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [auto, setAuto] = useState(false)
  const [comMouse, setComMouse] = useState(false)

  // Troca automática só com movimento; hover seleciona só com mouse de verdade.
  useEffect(() => {
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)')
    const on = () => {
      setAuto(!reduz.matches)
      setComMouse(mouse.matches)
    }
    const t = window.setTimeout(on, 0)
    reduz.addEventListener('change', on)
    mouse.addEventListener('change', on)
    return () => {
      clearTimeout(t)
      reduz.removeEventListener('change', on)
      mouse.removeEventListener('change', on)
    }
  }, [])

  const proximo = () => setAtivo((i) => (i + 1) % servicos.itens.length)

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
        scrambleAoEntrar(q('[data-scramble]'))
        // H2 em 3 linhas por máscara: 1s expo, 0.08s entre linhas.
        gsap.from(q('[data-linha-h2]'), {
          yPercent: 110,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: q('h2')[0], start: 'top 85%', once: true },
        })
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <section
      ref={raiz}
      id="servicos"
      data-theme="claro"
      aria-labelledby="servicos-titulo"
      className="relative z-10 -mt-12 overflow-clip rounded-t-[28px] bg-fundo text-texto md:rounded-t-section"
    >
      <GridLines />
      <DotSymbol ativo={ativo} secao={raiz} lista={lista} />

      <div className="relative z-[1] container-site py-20 md:py-28">
        <SectionLabel rotulo={servicos.rotulo} indice={servicos.indice} />

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-6 md:mt-16 md:gap-x-6">
          <h2
            id="servicos-titulo"
            aria-label={servicos.h2}
            className="col-span-12 display-l lg:col-span-8"
          >
            {servicos.h2Linhas.map((l) => (
              <span key={l} aria-hidden className="block overflow-clip pb-[0.04em]">
                <span data-linha-h2 className="block">
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <p data-appear className="col-span-12 body text-chumbo lg:col-span-4 lg:self-end">
            {servicos.subtitulo}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-4 md:mt-20 md:gap-x-6">
          {/* O mouse só pausa a troca automática; cada frente é um botão com foco próprio. */}
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <ol
            ref={lista}
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            className="col-span-12 border-t border-linha lg:col-span-7"
          >
            {servicos.itens.map((s, i) => {
              const on = i === ativo
              const painel = `${base}-painel-${i}`
              return (
                <li key={s.titulo} className="relative border-b border-linha">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={painel}
                    onClick={() => setAtivo(i)}
                    onFocus={() => setAtivo(i)}
                    onMouseEnter={() => comMouse && setAtivo(i)}
                    className="group flex w-full items-center gap-4 py-6 text-left md:gap-6 md:py-7"
                  >
                    <span
                      className={clsx(
                        'w-7 shrink-0 font-mono text-xs tabular-nums transition-colors duration-300',
                        on ? 'text-azul' : 'text-chumbo',
                      )}
                    >
                      {nn(i)}
                    </span>
                    <span
                      className={clsx(
                        'flex-1 font-sans text-[clamp(24px,2.4vw,38px)] leading-[1.05] font-bold tracking-[-0.01em] transition-[color,translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
                        on
                          ? 'translate-x-1.5 text-preto'
                          : 'text-[#7a808a] group-hover:text-chumbo',
                      )}
                    >
                      {s.titulo}
                    </span>
                    <span
                      aria-hidden
                      className={clsx(
                        'inline-flex h-8 min-w-10 shrink-0 items-center justify-center rounded-md border px-2 font-mono text-xs transition-colors duration-300',
                        on
                          ? 'border-preto bg-preto text-branco'
                          : 'border-[#cfd3da] bg-transparent text-chumbo',
                      )}
                    >
                      {servicos.selos[i]}
                    </span>
                  </button>

                  {/* Abertura: grid-template-rows 0fr → 1fr. */}
                  <div
                    id={painel}
                    className={clsx(
                      'grid transition-[grid-template-rows] duration-[550ms] ease-in-out motion-reduce:transition-none',
                      on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden" inert={!on || undefined}>
                      <div className="pb-7 pl-11 md:pl-[52px]">
                        <p className="body max-w-[48ch] text-chumbo">{s.texto}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <li
                              key={t}
                              className="inline-flex h-7 items-center rounded-lg border border-[#cfd3da] bg-branco px-2.5 font-mono text-xs text-preto"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Barra de 6s na base do item ativo; ao encher, passa para o próximo. */}
                  {on && auto && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-0.5 overflow-hidden"
                    >
                      <span
                        key={ativo}
                        onAnimationEnd={proximo}
                        className="block h-full origin-left bg-azul"
                        style={{
                          animation: `servicos-barra ${TEMPO}s linear forwards`,
                          animationPlayState: pausado ? 'paused' : 'running',
                        }}
                      />
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
