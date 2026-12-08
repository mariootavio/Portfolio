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
 * Sobre. Acordeão das 4 frentes (col 1–7) e, à direita (col 8–12), o símbolo de pontos azuis da
 * frente ativa (`DotSymbol`, sem quadro) sobre a grade de pontos da seção (CSS `.fundo-pontos`).
 * A frente troca sozinha a cada 6s (barra azul na base),
 * pausa com o mouse sobre a lista; hover (mouse), clique e foco selecionam.
 */
export function Servicos() {
  const raiz = useRef<HTMLElement>(null)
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
      className="fundo-pontos relative z-10 -mt-7 overflow-clip rounded-t-[28px] bg-fundo pt-[clamp(64px,8vw,112px)] pb-[clamp(72px,8vw,120px)] text-texto md:-mt-12 md:rounded-t-section"
    >
      <GridLines className="z-0" />

      <div className="relative z-[1] container-site">
        <SectionLabel rotulo={servicos.rotulo} indice={servicos.indice} />

        <div className="mt-8 mb-[clamp(40px,5vw,72px)] grid-cols-12 items-end gap-6 lg:grid">
          <h2
            id="servicos-titulo"
            aria-label={servicos.h2}
            className="font-display text-[clamp(3rem,8vw,8.5rem)] leading-[0.86] font-extrabold tracking-[-0.01em] uppercase [font-stretch:62%] lg:col-span-8"
          >
            {servicos.h2Linhas.map((l) => (
              <span key={l} aria-hidden className="block overflow-clip pb-[0.04em]">
                <span data-linha-h2 className="block">
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <p
            data-appear
            className="mt-5 max-w-[46ch] text-lg text-chumbo lg:col-span-4 lg:mt-0 lg:max-w-none"
          >
            {servicos.subtitulo}
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Símbolo: abaixo de 1024px entre o cabeçalho e a lista (60%, até 320px, à direita);
              no desktop nas col 8–12, no topo da lista e 40px acima dela (até 560px). */}
          <DotSymbol
            ativo={ativo}
            secao={raiz}
            className="relative col-span-12 aspect-square w-[60%] max-w-[320px] justify-self-end lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-mt-10 lg:w-full lg:max-w-[560px] lg:self-start"
          />
          {/* O mouse só pausa a troca automática; cada frente é um botão com foco próprio. */}
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <ol
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            className="relative z-[1] col-span-12 border-t border-linha lg:col-span-7 lg:col-start-1 lg:row-start-1"
          >
            {servicos.itens.map((s, i) => {
              const on = i === ativo
              const painel = `${base}-painel-${i}`
              return (
                <li key={s.titulo} className="group relative border-b border-linha">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={painel}
                    onClick={() => setAtivo(i)}
                    onFocus={() => setAtivo(i)}
                    onMouseEnter={() => comMouse && setAtivo(i)}
                    className="grid w-full grid-cols-[44px_1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[64px_1fr_auto] md:py-[26px]"
                  >
                    <span
                      className={clsx(
                        'font-mono text-[13px] font-medium transition-colors duration-300',
                        on ? 'text-azul' : 'text-chumbo',
                      )}
                    >
                      {nn(i)}
                    </span>
                    <span
                      className={clsx(
                        'font-sans text-[clamp(24px,2.4vw,38px)] leading-[1.05] font-bold transition-[color,translate] duration-[400ms,500ms] ease-[cubic-bezier(.7,0,.3,1),cubic-bezier(.16,1,.3,1)]',
                        on ? 'translate-x-1.5 text-preto' : 'text-[#7a808a] group-hover:text-preto',
                      )}
                    >
                      {s.titulo}
                    </span>
                    <span
                      aria-hidden
                      className={clsx(
                        'grid h-8 w-11 place-items-center rounded-lg border font-mono text-[13px] font-medium transition-colors duration-300',
                        on ? 'border-preto bg-preto text-branco' : 'border-[#cfd3da] text-chumbo',
                      )}
                    >
                      {servicos.selos[i]}
                    </span>
                  </button>

                  {/* Abertura: grid-template-rows 0fr → 1fr (0.55s). */}
                  <div
                    id={painel}
                    className={clsx(
                      'grid transition-[grid-template-rows] duration-[550ms] ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none',
                      on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden pl-[60px] md:pl-20" inert={!on || undefined}>
                      <p className="mb-3.5 max-w-[48ch] text-chumbo">{s.texto}</p>
                      <ul className="flex flex-wrap gap-2 pb-5 md:pb-[26px]">
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="inline-flex h-[30px] items-center rounded-lg border border-[#cfd3da] bg-branco px-2.5 font-mono text-xs text-preto"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Barra de 6s na base do item ativo; ao encher, passa para o próximo. */}
                  {on && auto && (
                    <span
                      aria-hidden
                      key={ativo}
                      onAnimationEnd={proximo}
                      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-azul"
                      style={{
                        animation: `servicos-barra ${TEMPO}s linear forwards`,
                        animationPlayState: pausado ? 'paused' : 'running',
                      }}
                    />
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
