import clsx from 'clsx'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ProjetoCard } from '~/components/projeto/ProjetoCard'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { contarPorCategoria, type Categoria } from '~/content/stack'
import { getLenis, gsap, ScrollTrigger, scrambleAoEntrar, useGSAP } from '~/lib/gsap'

const CATEGORIAS: Categoria[] = ['Todos', 'Landing page', 'Institucional', 'App']
const ROTULO: Record<Categoria, string> = {
  Todos: projetosHome.filtros.todos,
  'Landing page': projetosHome.filtros.landing,
  Institucional: projetosHome.filtros.institucional,
  App: projetosHome.filtros.app,
}
const CONTAGEM = contarPorCategoria()
const nn = (i: number) => String(i).padStart(2, '0')
const numeroDe = (slug: string) => projetos.findIndex((p) => p.slug === slug) + 1
const MQ_PRESO = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)'
const LIMITE_ARRASTO = 6

/**
 * Projetos `#projetos` (remodelagem de 08/12): carrossel horizontal dos 13 projetos.
 * - Desktop com movimento: a seção fica presa (sticky, 100svh, mín. 720px) e a rolagem vertical
 *   move o trilho; a altura da seção = tela + distância horizontal. Progresso pelo ScrollTrigger
 *   (sticky + progresso: estável com o Lenis). Setas, ← →, arraste (encaixa no card mais perto) e
 *   cursor-bolha.
 * - Abaixo de 1024px ou com movimento reduzido: trilho com scroll nativo e scroll-snap.
 * - Filtros refazem régua, contador e altura, e voltam ao primeiro card.
 */
export function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const janela = useRef<HTMLDivElement>(null)
  const trilho = useRef<HTMLDivElement>(null)
  const bolha = useRef<HTMLDivElement>(null)
  const st = useRef<ScrollTrigger | null>(null)
  const posicoes = useRef<number[]>([])
  const distancia = useRef(0)
  const arrasto = useRef<{ x: number; scroll: number; moveu: boolean; id: number } | null>(null)

  const [filtro, setFiltro] = useState<Categoria>('Todos')
  const [preso, setPreso] = useState(false)
  const [atual, setAtualEstado] = useState(0)
  // O React só muda quando o card atual troca (contador, régua, comando e card ativo), nunca por
  // quadro de rolagem.
  const atualRef = useRef(0)
  const setAtual = useCallback((i: number) => {
    if (i === atualRef.current) return
    atualRef.current = i
    setAtualEstado(i)
  }, [])
  const [altura, setAltura] = useState<number | null>(null)
  const [sobreCard, setSobreCardEstado] = useState(false)
  const sobreCardRef = useRef(false)
  const setSobreCard = (v: boolean) => {
    if (v === sobreCardRef.current) return
    sobreCardRef.current = v
    setSobreCardEstado(v)
  }
  const [comBolha, setComBolha] = useState(false)
  const [largo, setLargo] = useState(false)

  const visiveis = useMemo(
    () => projetos.filter((p) => filtro === 'Todos' || p.tipo === filtro),
    [filtro],
  )
  const total = visiveis.length
  const cardAtual = visiveis[Math.min(atual, total - 1)]

  // Modo preso e cursor-bolha dependem do aparelho (só no cliente).
  useEffect(() => {
    const mq = window.matchMedia(MQ_PRESO)
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)')
    const md = window.matchMedia('(min-width: 768px)')
    const on = () => {
      setPreso(mq.matches)
      setComBolha(fino.matches)
      setLargo(md.matches)
    }
    const t = window.setTimeout(on, 0)
    mq.addEventListener('change', on)
    fino.addEventListener('change', on)
    md.addEventListener('change', on)
    return () => {
      md.removeEventListener('change', on)
      clearTimeout(t)
      mq.removeEventListener('change', on)
      fino.removeEventListener('change', on)
    }
  }, [])

  // ── Geometria ──────────────────────────────────────────────────────────
  const medir = useCallback(() => {
    const tr = trilho.current
    if (!tr) return
    const cards = [...tr.querySelectorAll<HTMLElement>('[data-slot]')]
    const x0 = cards[0]?.offsetLeft ?? 0
    posicoes.current = cards.map((c) => c.offsetLeft - x0)
    distancia.current = posicoes.current.at(-1) ?? 0
    if (preso && palco.current) setAltura(palco.current.offsetHeight + distancia.current)
    else setAltura(null)
  }, [preso])

  // Posições guardadas ao montar, ao filtrar, ao redimensionar e em cada refresh do ScrollTrigger:
  // nada de ler layout por quadro.
  useLayoutEffect(() => {
    medir()
    const ro = new ResizeObserver(medir)
    if (trilho.current) ro.observe(trilho.current)
    ScrollTrigger.addEventListener('refreshInit', medir)
    return () => {
      ro.disconnect()
      ScrollTrigger.removeEventListener('refreshInit', medir)
    }
  }, [medir, filtro])

  const maisPerto = (x: number) => {
    const ps = posicoes.current
    let melhor = 0
    for (let i = 1; i < ps.length; i++)
      if (Math.abs(ps[i] - x) < Math.abs(ps[melhor] - x)) melhor = i
    return melhor
  }

  // ── Modo preso: rolagem → trilho (scrub, só translate3d) ────────────────
  // A seção fica presa por `sticky` (não `pin`): mesmo resultado, sem pin-spacer nem troca para
  // `fixed`, e estável com o Lenis (decisão de 08/12).
  useGSAP(
    () => {
      if (!preso || altura === null) return
      const tr = trilho.current!
      const tw = gsap.to(tr, {
        x: () => -distancia.current,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: raiz.current,
          start: 'top top',
          end: () => `+=${distancia.current}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => setAtual(maisPerto(self.progress * distancia.current)),
          // `will-change` só enquanto o trilho está preso e se movendo.
          onToggle: (self) => {
            tr.style.willChange = self.isActive ? 'transform' : ''
          },
        },
      })
      st.current = tw.scrollTrigger ?? null
      ScrollTrigger.refresh()
      return () => {
        tw.scrollTrigger?.kill()
        tw.kill()
        st.current = null
        tr.style.willChange = ''
        gsap.set(tr, { clearProps: 'transform' })
      }
    },
    { dependencies: [preso, altura, filtro], scope: raiz },
  )

  // ── Modo nativo: posição do scroll do trilho → card atual ──────────────
  useEffect(() => {
    if (preso) return
    const j = janela.current
    if (!j) return
    let raf = 0
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        setAtual(maisPerto(j.scrollLeft))
      })
    }
    j.addEventListener('scroll', on, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      j.removeEventListener('scroll', on)
    }
  }, [preso, filtro, setAtual])

  /** Leva ao card `i`: no modo preso rola a página até a posição dele; no nativo, o trilho. */
  const irPara = useCallback(
    (i: number, imediato = false) => {
      const alvo = Math.max(0, Math.min(i, posicoes.current.length - 1))
      const x = posicoes.current[alvo] ?? 0
      if (preso && st.current && distancia.current > 0) {
        const s = st.current
        const y = s.start + (x / distancia.current) * (s.end - s.start)
        const lenis = getLenis()
        if (lenis)
          lenis.scrollTo(y, { duration: imediato ? 0 : 0.9, immediate: imediato, force: true })
        else window.scrollTo({ top: y, behavior: imediato ? 'auto' : 'smooth' })
      } else {
        janela.current?.scrollTo({ left: x, behavior: imediato ? 'auto' : 'smooth' })
      }
    },
    [preso],
  )

  // Filtro novo: volta ao primeiro card.
  const filtrar = (c: Categoria) => {
    if (c === filtro) return
    setFiltro(c)
    setAtual(0)
    requestAnimationFrame(() => {
      if (preso && st.current) irPara(0, true)
      else janela.current?.scrollTo({ left: 0 })
    })
  }

  // ← → do teclado quando o carrossel está na tela.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      const alvo = e.target instanceof Element ? e.target : null
      if (
        alvo?.closest('input, textarea, select, [role="tablist"], [contenteditable="true"], dialog')
      )
        return
      const r = palco.current?.getBoundingClientRect()
      if (!r || r.bottom < window.innerHeight * 0.4 || r.top > window.innerHeight * 0.6) return
      e.preventDefault()
      irPara(atual + (e.key === 'ArrowRight' ? 1 : -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [atual, irPara])

  // ── Arraste com o mouse (modo preso): move a página; ao soltar, encaixa ─
  const onPointerDown = (e: React.PointerEvent) => {
    if (!preso || e.pointerType !== 'mouse' || e.button !== 0) return
    arrasto.current = { x: e.clientX, scroll: window.scrollY, moveu: false, id: e.pointerId }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    moverBolha(e)
    const a = arrasto.current
    if (!a || !st.current) return
    const dx = e.clientX - a.x
    if (!a.moveu && Math.abs(dx) > LIMITE_ARRASTO) {
      a.moveu = true
      janela.current?.setPointerCapture(a.id)
      janela.current?.setAttribute('data-arrastando', '')
    }
    if (!a.moveu) return
    const s = st.current
    const escala = (s.end - s.start) / Math.max(1, distancia.current)
    const y = a.scroll - dx * escala
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
    else window.scrollTo(0, y)
  }
  const soltar = () => {
    const a = arrasto.current
    arrasto.current = null
    if (!a?.moveu) return
    setTimeout(() => janela.current?.removeAttribute('data-arrastando'), 0)
    const s = st.current
    if (!s) return
    const x = s.progress * distancia.current
    irPara(maisPerto(x))
  }

  // ── Cursor-bolha: gsap.quickTo em x/y, só anda com o ponteiro dentro do trilho ──
  const bolhaMov = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)
  const bolhaViva = useRef(false)
  // Retângulo da janela guardado; a rolagem só o invalida (sem ler layout no scroll).
  const janelaRect = useRef<DOMRect | null>(null)
  useEffect(() => {
    const el = bolha.current
    if (!comBolha || !el) return
    gsap.set(el, { xPercent: -50, yPercent: -50 })
    bolhaMov.current = {
      x: gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3' }),
    }
    const invalidar = () => (janelaRect.current = null)
    window.addEventListener('scroll', invalidar, { passive: true })
    window.addEventListener('resize', invalidar)
    return () => {
      window.removeEventListener('scroll', invalidar)
      window.removeEventListener('resize', invalidar)
      gsap.killTweensOf(el)
      bolhaMov.current = null
    }
  }, [comBolha])

  const moverBolha = (e: React.PointerEvent) => {
    const mov = bolhaMov.current
    if (!comBolha || !mov || e.pointerType !== 'mouse' || !janela.current) return
    const r = (janelaRect.current ??= janela.current.getBoundingClientRect())
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    if (!bolhaViva.current) {
      // Começa na posição do mouse ao entrar, nunca no canto da tela.
      mov.x(x, x)
      mov.y(y, y)
      bolhaViva.current = true
      bolha.current?.setAttribute('data-viva', '')
    } else {
      mov.x(x)
      mov.y(y)
    }
    setSobreCard(!!(e.target as Element).closest('[data-card]'))
  }
  const esconderBolha = () => {
    bolhaViva.current = false
    janelaRect.current = null
    bolha.current?.removeAttribute('data-viva')
  }

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        scrambleAoEntrar(q('[data-scramble]'))
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const seta =
    'btn-fill btn-secondary grid size-12 place-items-center rounded-sm disabled:pointer-events-none disabled:opacity-30'

  return (
    <section
      ref={raiz}
      id="projetos"
      data-theme="escuro"
      aria-roledescription="carrossel"
      aria-label={projetosHome.ariaCarrossel}
      className="relative z-10 -mt-7 rounded-t-[28px] bg-fundo text-texto md:-mt-12 md:rounded-t-section"
      style={altura !== null ? { height: altura } : undefined}
    >
      <div
        ref={palco}
        className={clsx(
          'relative flex flex-col overflow-clip rounded-t-[inherit]',
          preso ? 'sticky top-0 h-[max(720px,100svh)] pb-10' : 'pt-[clamp(64px,7vw,104px)] pb-14',
        )}
      >
        {/* Grade de 12 colunas em #16191f */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="container-site grid h-full grid-cols-12 gap-4 md:gap-6">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={clsx(
                  'h-full border-l border-[#16191f]',
                  i % 3 !== 0 && 'max-md:border-transparent',
                )}
              />
            ))}
          </div>
        </div>

        <div className={clsx('relative container-site', preso && 'pt-[104px]')}>
          <SectionLabel rotulo={projetosHome.rotulo} indice={projetosHome.indiceCarrossel} />

          <div className="mt-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <h2 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] font-extrabold uppercase [font-stretch:62%]">
              {projetosHome.h2}
              <sup className="mt-[0.4em] ml-2 inline-block align-top font-mono text-[clamp(14px,1.4vw,20px)] font-normal tracking-normal text-azul-claro normal-case [font-stretch:100%]">
                ({total})
              </sup>
            </h2>
            <div className="flex items-center gap-4">
              <p
                aria-live="polite"
                className="flex items-center gap-1 font-mono text-[13px] text-nevoa tabular-nums"
              >
                <span className="inline-block h-[1.3em] overflow-clip">
                  <span
                    key={atual}
                    className="block animate-[contador_0.5s_cubic-bezier(.7,0,.3,1)] text-branco motion-reduce:animate-none"
                  >
                    {nn(Math.min(atual, total - 1) + 1)}
                  </span>
                </span>
                <span>/ {nn(total)}</span>
              </p>
              <button
                type="button"
                aria-label={projetosHome.setas.anterior}
                disabled={atual <= 0}
                onClick={() => irPara(atual - 1)}
                className={seta}
              >
                <ArrowLeft aria-hidden className="size-5" />
              </button>
              <button
                type="button"
                aria-label={projetosHome.setas.proximo}
                disabled={atual >= total - 1}
                onClick={() => irPara(atual + 1)}
                className={seta}
              >
                <ArrowRight aria-hidden className="size-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
              role="group"
              aria-label="Filtrar projetos"
              className="flex flex-wrap gap-1"
            >
              {CATEGORIAS.map((c) => {
                const on = c === filtro
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => filtrar(c)}
                    className={clsx(
                      'inline-flex min-h-9 items-center rounded-lg px-3 py-2 font-mono text-[13px] transition-colors duration-250',
                      on ? 'bg-[#16191f] text-branco' : 'text-nevoa hover:text-branco',
                    )}
                  >
                    {on && <span className="mr-1 text-azul-claro">--</span>}
                    {ROTULO[c]}
                    <i className="ml-1.5 text-[#7a808a] not-italic">{CONTAGEM[c]}</i>
                  </button>
                )
              })}
            </div>
            {cardAtual && (
              <p className="hidden truncate font-mono text-[13px] text-nevoa md:block">
                <b className="font-normal text-azul-claro">$</b>
                {projetosHome
                  .comandoAtual(nn(numeroDe(cardAtual.slug)), cardAtual.slug)
                  .replace(/^\$/, '')}
              </p>
            )}
          </div>
        </div>

        {/* Trilho */}
        {/* O arraste é atalho do mouse; com teclado, Tab passa pelos cards e as setas navegam. */}
        {/* oxlint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div
          ref={janela}
          data-cursor-oculto={comBolha || undefined}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={soltar}
          onPointerCancel={soltar}
          onPointerLeave={esconderBolha}
          onClickCapture={(e) => {
            if (janela.current?.hasAttribute('data-arrastando')) {
              e.preventDefault()
              e.stopPropagation()
            }
          }}
          className={clsx(
            'relative mt-8 select-none',
            preso
              ? 'min-h-0 flex-1 overflow-clip data-arrastando:cursor-grabbing'
              : 'snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden',
          )}
        >
          <div
            ref={trilho}
            className="flex w-max gap-4 px-[max(var(--gutter),calc((100vw-var(--container))/2))]"
          >
            {visiveis.map((p, i) => (
              <div
                key={p.slug}
                className={clsx(
                  'shrink-0 snap-start [scroll-margin-inline-start:max(var(--gutter),calc((100vw-var(--container))/2))]',
                  preso
                    ? 'w-[clamp(280px,calc((max(720px,100svh)-650px)*1.4545),520px)]'
                    : 'w-[84vw] md:w-[min(60vw,520px)]',
                )}
                data-slot
              >
                <ProjetoCard
                  projeto={p}
                  numero={numeroDe(p.slug)}
                  atual={i === atual}
                  apagar={largo}
                  preso={preso}
                  prioridade={i < 2}
                  onFocus={() => {
                    if (i !== atual) irPara(i)
                  }}
                />
              </div>
            ))}
          </div>

          {comBolha && (
            <div
              ref={bolha}
              aria-hidden
              className={clsx('pointer-events-none absolute top-0 left-0 z-10 size-[88px]')}
            >
              <span
                className={clsx(
                  'grid size-full scale-0 place-items-center rounded-full font-mono text-xs transition-[scale,background-color,color] duration-[350ms,250ms,250ms] ease-[cubic-bezier(.16,1,.3,1)] [[data-viva]>&]:scale-100',
                  sobreCard ? 'bg-branco text-preto' : 'bg-azul text-branco',
                )}
              >
                {sobreCard ? projetosHome.bolha.ver : projetosHome.bolha.arraste}
              </span>
            </div>
          )}
        </div>

        {/* Régua + dica */}
        <div className="relative container-site mt-7 flex items-end gap-4">
          <ol
            aria-hidden
            className="relative flex h-[22px] flex-1 items-end justify-between after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-[#1b1f27]"
          >
            {visiveis.map((p, i) => (
              <li
                key={p.slug}
                className={clsx(
                  'w-px transition-[height,background-color] duration-300',
                  i === atual
                    ? 'h-[22px] bg-azul-claro'
                    : i < atual
                      ? 'h-2 bg-[#4a5060]'
                      : 'h-2 bg-[#2a2f3a]',
                )}
              />
            ))}
          </ol>
          <p className="hidden font-mono text-xs whitespace-nowrap text-nevoa md:block">
            {projetosHome.dica}
          </p>
        </div>

        {/* Rodapé da seção */}
        <div
          className={clsx(
            'relative container-site mt-[22px] flex flex-col gap-4 md:flex-row md:items-center md:justify-between',
          )}
        >
          <p className="font-mono text-xs text-texto-2">{projetosHome.rodape}</p>
          <Button href="/projetos" variant="secondary" className="max-md:w-full">
            {projetosHome.verTodos}
          </Button>
        </div>
      </div>
    </section>
  )
}
