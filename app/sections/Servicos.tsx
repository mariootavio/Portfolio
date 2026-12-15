import clsx from 'clsx'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '~/components/ui/Button'
import { DotSymbol } from '~/components/ui/DotSymbol'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { servicos } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { VIRADA } from '~/lib/viradas'
import { initAppear } from '~/lib/appear'
import { gsap, prefersReducedMotion } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'

const nn = (i: number) => String(i + 1).padStart(2, '0')
const TEMPO = 6 // s por frente
/** Símbolo de cada frente: navegador, `</>`, wireframe com seleção (rodada 12), grafo, velocímetro. */
const FORMAS = servicos.itens.map((s) => s.forma)

/**
 * O que eu faço `#servicos` (remodelagem de 08/12; COPY §2.4). Seção clara que sobe 48px sobre o
 * Sobre. Acordeão das 5 frentes (rodada 11; col 1–7) e, à direita (col 8–12), o símbolo de pontos azuis da
 * frente ativa (`DotSymbol`, sem quadro) sobre a grade de pontos da seção (CSS `.fundo-pontos`).
 * A frente troca sozinha a cada 6s (barra azul na base),
 * pausa com o mouse sobre a lista; hover (mouse), clique e foco selecionam.
 */
export function Servicos({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  const base = useId()
  const [ativo, setAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [auto, setAuto] = useState(false)
  const [comMouse, setComMouse] = useState(false)
  const [fora, setFora] = useState(true)
  const lista = useRef<HTMLOListElement>(null)

  // Rodada 11: a troca automática só roda com a seção na tela. Antes ela seguia fora da tela e
  // cada frente (textos de tamanhos diferentes) mudava a altura da seção, empurrando tudo abaixo.
  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setFora(!e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Rodada 11: altura constante. A lista reserva a altura com a maior frente aberta (medida só
  // quando a largura muda), então trocar de frente não muda a altura da seção nem move o resto da
  // página (os pins abaixo, como o do CTA, guardam as posições certas).
  useEffect(() => {
    const ol = lista.current
    if (!ol) return
    let largura = 0
    const medir = () => {
      if (ol.clientWidth === largura) return
      largura = ol.clientWidth
      let fechada = 1 // borda de cima da lista
      let maior = 0
      for (const li of ol.children) {
        fechada += (li.querySelector('button')?.offsetHeight ?? 0) + 1 // + borda de baixo
        const conteudo = li.querySelector<HTMLElement>('[data-painel-conteudo]')
        maior = Math.max(maior, conteudo?.scrollHeight ?? 0)
      }
      ol.style.minHeight = `${fechada + maior}px`
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(ol)
    void document.fonts?.ready.then(() => {
      largura = 0
      medir()
    })
    return () => ro.disconnect()
  }, [])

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

  // Rodada 19: no desktop o símbolo desce até o tópico ativo. O centro dele mira o centro do item
  // aberto (posição final, calculada pelas alturas fechadas dos itens de cima, não pela que está no
  // meio da transição), sem subir acima da posição original nem passar do fim da lista. O passo é
  // múltiplo da grade (13px) para os pontos continuarem encaixados no fundo da seção.
  const caixaSimbolo = useRef<HTMLDivElement>(null)
  const ativoRef = useRef(ativo)
  const posicionar = useRef<(animar: boolean) => void>(() => {})
  useEffect(() => {
    const ol = lista.current
    const sim = caixaSimbolo.current
    if (!ol || !sim) return
    const desk = window.matchMedia('(min-width: 1024px)')
    posicionar.current = (animar) => {
      if (!desk.matches) {
        gsap.set(sim, { y: 0 })
        return
      }
      const itens = [...ol.children] as HTMLElement[]
      const alto = (li: HTMLElement) => (li.querySelector('button')?.offsetHeight ?? 0) + 1
      const fechados = itens.map(alto)
      let topo = 1 // borda de cima da lista
      for (let k = 0; k < ativoRef.current; k++) topo += fechados[k]
      const li = itens[ativoRef.current]
      const conteudo = li.querySelector<HTMLElement>('[data-painel-conteudo]')?.scrollHeight ?? 0
      const centro = topo + (fechados[ativoRef.current] + conteudo) / 2
      const natural = sim.offsetTop - ol.offsetTop
      const lado = sim.offsetHeight
      // Altura final da lista (a do momento pode estar no meio da troca de item).
      const total = Math.max(
        parseFloat(ol.style.minHeight) || 0,
        1 + fechados.reduce((a, h) => a + h, 0) + conteudo,
      )
      const max = total - natural - lado
      const y = Math.max(0, Math.min(max, Math.round((centro - natural - lado / 2) / 13) * 13))
      const lim = Math.max(0, Math.floor(max / 13) * 13)
      const alvo = Math.min(y, lim)
      if (animar && !prefersReducedMotion())
        gsap.to(sim, { y: alvo, duration: 0.5, ease: 'power3.out', overwrite: true })
      else gsap.set(sim, { y: alvo })
    }
    posicionar.current(false)
    const ro = new ResizeObserver(() => posicionar.current(false))
    ro.observe(ol)
    return () => {
      ro.disconnect()
      gsap.killTweensOf(sim)
    }
  }, [])
  useEffect(() => {
    ativoRef.current = ativo
    posicionar.current(true)
  }, [ativo])

  const proximo = () => setAtivo((i) => (i + 1) % servicos.itens.length)

  useGSAPOcioso(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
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
      data-tema="claro"
      className={clsx(
        virada && VIRADA,
        'fundo-pontos relative overflow-clip bg-fundo pt-[clamp(64px,8vw,112px)] pb-[clamp(72px,8vw,120px)] text-texto',
      )}
    >
      <div className="relative z-[1] container-site">
        <SectionLabel rotulo={servicos.rotulo} />

        <div className="mt-4 mb-[clamp(40px,5vw,72px)] grid-cols-12 gap-6 lg:mt-6 lg:grid">
          <h2
            id="servicos-titulo"
            aria-label={servicos.h2}
            className="h2-secao lg:col-span-8 lg:self-start"
          >
            {servicos.h2Linhas.map((l) => (
              <span key={l} aria-hidden className="block overflow-clip pb-[0.04em]">
                <span data-linha-h2 className="block">
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <div
            data-appear
            className="mt-6 flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end"
          >
            <p className="max-w-[46ch] text-lg text-chumbo lg:max-w-none">{servicos.subtitulo}</p>
            <Button
              href={wa(MSG.padrao)}
              external
              iconeInicio={<IconeWhatsApp />}
              className="max-md:w-full"
            >
              {servicos.cta}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Símbolo: abaixo de 1024px entre o cabeçalho e a lista (60%, até 320px, à direita);
              no desktop nas col 8–12, no topo da lista e 40px acima dela (até 560px). */}
          <div
            ref={caixaSimbolo}
            data-simbolo-servicos
            className="relative col-span-12 aspect-square w-[60%] max-w-[320px] justify-self-end lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:-mt-10 lg:w-full lg:max-w-[560px] lg:self-start"
          >
            <DotSymbol
              ativo={FORMAS[ativo]}
              formas={FORMAS}
              secao={raiz}
              className="relative size-full"
            />
          </div>
          {/* O mouse só pausa a troca automática; cada frente é um botão com foco próprio. */}
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <ol
            ref={lista}
            onMouseEnter={() => setPausado(true)}
            onMouseLeave={() => setPausado(false)}
            className="relative z-[1] col-span-12 border-t border-linha lg:col-span-7 lg:col-start-1 lg:row-start-1"
          >
            {servicos.itens.map((s, i) => {
              const on = i === ativo
              const painel = `${base}-painel-${i}`
              return (
                <li key={s.titulo} className="group relative border-b border-linha">
                  {/* Painel azul-50: entra da esquerda no hover (0.5s); fixo no ativo, com a barra
                      azul de 4px na borda esquerda. Com movimento reduzido, sem deslizar. */}
                  <span
                    aria-hidden
                    className={clsx(
                      'pointer-events-none absolute inset-x-0 inset-y-1.5 overflow-clip rounded-[20px] bg-azul-50 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none',
                      on
                        ? 'origin-left scale-x-100'
                        : 'origin-left scale-x-0 group-hover:scale-x-100',
                    )}
                  >
                    <span
                      className={clsx(
                        'absolute inset-y-0 left-0 w-1 bg-azul transition-opacity duration-300',
                        on ? 'opacity-100' : 'opacity-0',
                      )}
                    />
                  </span>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={painel}
                    onClick={() => setAtivo(i)}
                    onFocus={() => setAtivo(i)}
                    onMouseEnter={() => comMouse && setAtivo(i)}
                    className="relative grid w-full grid-cols-[40px_1fr_40px] items-center gap-4 px-4 py-5 text-left md:gap-5 md:px-6 md:py-[26px]"
                  >
                    <span
                      className={clsx(
                        'grid size-10 place-items-center rounded-[12px] border text-sm font-semibold tabular-nums transition-colors duration-300',
                        on ? 'border-azul bg-azul text-branco' : 'border-azul-200 text-azul-700',
                      )}
                    >
                      {nn(i)}
                    </span>
                    <span
                      className={clsx(
                        'font-sans text-[clamp(22px,2.4vw,38px)] leading-[1.05] font-bold transition-[color,translate] duration-[400ms,500ms] ease-[cubic-bezier(.7,0,.3,1),cubic-bezier(.16,1,.3,1)] motion-reduce:transition-colors',
                        on ? 'translate-x-1.5 text-preto' : 'text-chumbo group-hover:text-preto',
                      )}
                    >
                      {s.titulo}
                    </span>
                    {/* + que gira 90° e vira −: a haste que ficaria em pé depois do giro some. */}
                    <span
                      aria-hidden
                      className={clsx(
                        'relative grid size-10 place-items-center rounded-full transition-colors duration-300',
                        on ? 'bg-azul text-branco' : 'bg-azul-50 text-azul',
                      )}
                    >
                      <span
                        className={clsx(
                          'relative block size-3.5 transition-transform duration-[400ms] ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none',
                          on && 'rotate-90',
                        )}
                      >
                        {/* Haste deitada: some no ativo (depois do giro ela ficaria em pé). */}
                        <i
                          className={clsx(
                            'absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-current transition-[scale] duration-[400ms] motion-reduce:transition-none',
                            on && 'scale-x-0',
                          )}
                        />
                        {/* Haste em pé: com o giro de 90° vira o traço do −. */}
                        <i className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rotate-90 rounded-full bg-current" />
                      </span>
                    </span>
                  </button>

                  {/* Abertura: grid-template-rows 0fr → 1fr (0.55s). */}
                  <div
                    id={painel}
                    className={clsx(
                      'relative grid transition-[grid-template-rows] duration-[550ms] ease-[cubic-bezier(.7,0,.3,1)] motion-reduce:transition-none',
                      on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div
                      data-painel-conteudo
                      className="overflow-hidden pr-4 pl-[72px] md:pr-6 md:pl-[84px]"
                      inert={!on || undefined}
                    >
                      <p className="mb-3.5 max-w-[48ch] text-chumbo">{s.texto}</p>
                      <ul className="flex flex-wrap gap-2 pb-5 md:pb-[26px]">
                        {s.tags.map((t) => (
                          <li
                            key={t}
                            className="inline-flex h-[30px] items-center rounded-lg bg-azul-100 px-2.5 text-xs font-medium text-azul-700"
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
                        animationPlayState: pausado || fora ? 'paused' : 'running',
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
