import clsx from 'clsx'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, type Projeto } from '~/content/projetos'
import { Draggable, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '~/lib/gsap'
import { useReducedMotion } from '~/lib/useReducedMotion'

const N = destaques.length
const TEMPO = 5 // s por projeto no avanço automático
const LIMITE = 120 // px de arrasto para descartar o card
const VEL_LIMITE = 0.6 // px/ms: arremesso rápido descarta mesmo com menos de 120px
const VISIVEIS_ATRAS = 3
const SOMBRA = [0, 0.28, 0.46, 0.6]

/** Estado visual de um card pela posição na pilha (0 = topo). */
// Leque: os de trás alternam para a esquerda e a direita (x ±28px por nível no desktop, ±14px
// abaixo de 1024px; giro ±3°; escala −4% por nível). Atualizado pela largura na montagem.
let PASSO_X = 28
const MQ_DESKTOP = '(min-width: 1024px)'
function estilo(pos: number) {
  const p = Math.min(pos, VISIVEIS_ATRAS)
  const lado = p === 0 ? 0 : p % 2 ? -1 : 1
  return {
    x: lado * PASSO_X * p,
    y: 0,
    scale: 1 - 0.04 * p,
    rotation: lado * 3,
    autoAlpha: pos <= VISIVEIS_ATRAS ? 1 : 0,
    zIndex: N - pos,
  }
}
const MQ_BOLHA = '(hover: hover) and (pointer: fine)'
const semInscricao = () => () => {}
const posicao = (i: number, topo: number) => (i - topo + N) % N

/** Mesmo estado em CSS, para o HTML pré-renderizado já sair empilhado. */
function estiloInicial(pos: number): CSSProperties {
  const e = estilo(pos)
  return {
    transform: `translateX(${e.x}px) scale(${e.scale}) rotate(${e.rotation}deg)`,
    transformOrigin: '50% 100%',
    zIndex: e.zIndex,
    opacity: e.autoAlpha,
    visibility: e.autoAlpha ? 'visible' : 'hidden',
  }
}

/**
 * Projetos `#projetos` (refeito em 08/12): pilha de cards com até 6 destaques (`destaque` em
 * `projetos.ts`). Sem pin: altura normal.
 * - Cabeçalho em largura total (rótulo + H2 nas col 1–8; intro e "Ver todos" nas col 9–12, pela
 *   base do título). Abaixo, a pilha centralizada (col 3–10, card 16:10 de até 760px; 4:5 abaixo
 *   de 1024px) e, na largura dela, a barra do projeto atual (contador, nome, tipo, resumo, setas,
 *   "Ver projeto") com as 6 barrinhas embaixo (ajuste de 08/12).
 * - Cards de trás em leque: alternam x ±28px (±14px no mobile) por nível, giro ±3°, −4% de escala
 *   por nível, sombra preta crescente; só 3 atrás.
 * - Arrastar o card do topo (Draggable): passou de 120px ou foi arremessado → voa de lado (±12°,
 *   0.45s) e vai para o fim; os outros sobem (0.5s expo). Senão volta com mola.
 * - Seta/→ avança; seta/← traz o último de volta ao topo. Clique no topo abre o case (arrasto não
 *   é clique). Barras: a atual enche em 5s e avança; clicar vai ao projeto.
 * - Avanço automático pausa com mouse ou foco na seção, fora da tela e com a aba oculta (o ticker
 *   do GSAP dorme). Movimento reduzido: troca por opacidade, sem voo e sem avanço automático.
 * - Só transform/opacity; a largura do card é lida no resize, nunca por quadro.
 */
export function Projetos() {
  const raiz = useRef<HTMLElement>(null)
  const pilha = useRef<HTMLDivElement>(null)
  const bolha = useRef<HTMLDivElement>(null)
  const cards = useRef<(HTMLAnchorElement | null)[]>([])
  const barras = useRef<(HTMLSpanElement | null)[]>([])
  const largura = useRef(640)
  const relogio = useRef<gsap.core.Tween | null>(null)
  const pausas = useRef(new Set<string>())
  const focarTopo = useRef(false)
  const primeira = useRef(true)

  const [topo, setTopoEstado] = useState(0)
  const topoRef = useRef(0)
  // Avanço automático e bolha dependem do aparelho: falsos no pré-render, lidos na hidratação.
  const reduzido = useReducedMotion()
  const hidratado = useSyncExternalStore(
    semInscricao,
    () => true,
    () => false,
  )
  const auto = hidratado && !reduzido && N > 1
  const comBolha = useSyncExternalStore(
    semInscricao,
    () => window.matchMedia(MQ_BOLHA).matches,
    () => false,
  )
  const [pausado, setPausado] = useState(false)
  const [carregar, setCarregar] = useState(2) // imagens: topo e próximo; o resto no ocioso
  const [sobreTopo, setSobreTopo] = useState(false)

  const p = destaques[topo]

  // ── Posiciona a pilha ──────────────────────────────────────────────────────────────────────
  const posicionar = useCallback(
    (novo: number, opts: { sai?: number; entra?: number; dir?: number } = {}) => {
      const reduzido = prefersReducedMotion()
      const dir = opts.dir ?? -1
      const w = largura.current
      cards.current.forEach((el, i) => {
        if (!el) return
        const pos = posicao(i, novo)
        const e = estilo(pos)
        const sombra = el.querySelector('[data-sombra]')
        gsap.to(sombra, {
          opacity: SOMBRA[Math.min(pos, VISIVEIS_ATRAS)],
          duration: reduzido ? 0 : 0.5,
          overwrite: true,
        })

        if (reduzido) {
          gsap.killTweensOf(el)
          gsap.set(el, e)
          if (pos === 0 && (opts.sai !== undefined || opts.entra !== undefined))
            gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 })
          return
        }

        if (i === opts.sai) {
          // Voa de lado e vai para o fim da pilha.
          gsap.set(el, { zIndex: N + 1 })
          gsap.to(el, {
            x: dir * w * 1.25,
            rotation: dir * 12,
            duration: 0.45,
            ease: 'power2.in',
            overwrite: true,
            onComplete: () => {
              gsap.set(el, { ...e, autoAlpha: 0 })
              if (e.autoAlpha) gsap.to(el, { autoAlpha: 1, duration: 0.3 })
            },
          })
          return
        }
        if (i === opts.entra) {
          // Volta do fim para o topo vindo de lado.
          gsap.set(el, {
            x: -w * 1.25,
            y: 0,
            scale: 1,
            rotation: -12,
            autoAlpha: 1,
            zIndex: N + 1,
          })
          gsap.to(el, {
            x: 0,
            rotation: 0,
            duration: 0.5,
            ease: 'expo.out',
            overwrite: true,
            onComplete: () => gsap.set(el, { zIndex: e.zIndex }),
          })
          return
        }
        gsap.set(el, { zIndex: e.zIndex })
        gsap.to(el, { ...e, duration: 0.5, ease: 'expo.out', overwrite: true })
      })
    },
    [],
  )

  const mudar = useCallback(
    (novo: number, opts: { sai?: number; entra?: number; dir?: number } = {}) => {
      if (novo === topoRef.current) return
      focarTopo.current = !!document.activeElement?.closest('[data-card]')
      topoRef.current = novo
      setTopoEstado(novo)
      posicionar(novo, opts)
    },
    [posicionar],
  )

  const proximo = useCallback(
    (dir = -1) => {
      const atual = topoRef.current
      mudar((atual + 1) % N, { sai: atual, dir })
    },
    [mudar],
  )
  const anterior = useCallback(() => {
    const novo = (topoRef.current - 1 + N) % N
    mudar(novo, { entra: novo })
  }, [mudar])
  const irPara = (i: number) => {
    const atual = topoRef.current
    if (i === (atual + 1) % N) proximo()
    else if (i === (atual - 1 + N) % N) anterior()
    else mudar(i)
  }

  // ── Pausas do avanço automático ──────────────────────────────────────────────────────────────
  const pausar = useCallback((motivo: string, sim: boolean) => {
    const s = pausas.current
    if (sim) s.add(motivo)
    else s.delete(motivo)
    const parado = s.size > 0
    relogio.current?.paused(parado)
    setPausado(parado)
  }, [])

  // Imagens além do topo e do próximo: no ocioso.
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200))
    const cancelar = window.cancelIdleCallback ?? window.clearTimeout
    const id = ocioso(() => setCarregar(N))
    return () => cancelar(id)
  }, [])

  // Relógio da barra atual: 5s e avança. Recomeça a cada troca.
  useEffect(() => {
    const fills = barras.current
    if (!auto) {
      gsap.set(fills, { scaleX: (i: number) => (i === topo ? 1 : 0) })
      return
    }
    gsap.set(fills, { scaleX: 0 })
    const tw = gsap.fromTo(
      fills[topo],
      { scaleX: 0 },
      { scaleX: 1, duration: TEMPO, ease: 'none', onComplete: () => proximo() },
    )
    tw.paused(pausas.current.size > 0)
    relogio.current = tw
    return () => {
      tw.kill()
      relogio.current = null
    }
  }, [topo, auto, proximo])

  // Foco acompanha o topo quando a troca veio do teclado com o foco num card.
  useEffect(() => {
    if (!focarTopo.current) return
    focarTopo.current = false
    cards.current[topo]?.focus({ preventScroll: true })
  }, [topo])

  // ── Montagem: largura, pilha inicial, arrasto, fora da tela ────────────────────────────────
  useGSAP(
    () => {
      const el = pilha.current!
      const medir = () => (largura.current = el.offsetWidth)
      medir()
      const ro = new ResizeObserver(medir)
      ro.observe(el)

      const mq = window.matchMedia(MQ_DESKTOP)
      const aplicar = () => {
        PASSO_X = mq.matches ? 28 : 14
        cards.current.forEach((c, i) => {
          if (!c) return
          gsap.set(c, { ...estilo(posicao(i, topoRef.current)), transformOrigin: '50% 100%' })
        })
      }
      aplicar()
      mq.addEventListener('change', aplicar)

      const st = ScrollTrigger.create({
        trigger: raiz.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => pausar('fora', !self.isActive),
      })
      pausar('fora', !st.isActive)

      return () => {
        ro.disconnect()
        st.kill()
        mq.removeEventListener('change', aplicar)
      }
    },
    { scope: raiz },
  )

  // Draggable só no card do topo; recriado a cada troca. Em useEffect (e `kill`, não `revert`):
  // reverter devolveria o transform do card que ainda está voando.
  useEffect(() => {
    const el = cards.current[topo]
    const area = pilha.current
    if (!el || !area || N < 2) return
    let amostras: { x: number; t: number }[] = []
    const [d] = Draggable.create(el, {
      type: 'x',
      dragClickables: true,
      minimumMovement: 6,
      zIndexBoost: false,
      onPress() {
        gsap.killTweensOf(el, 'x,rotation')
      },
      onDragStart() {
        area.setAttribute('data-arrastando', '')
        pausar('arrasto', true)
        amostras = []
      },
      onDrag() {
        const agora = performance.now()
        amostras.push({ x: this.x, t: agora })
        if (amostras.length > 6) amostras.shift()
        gsap.set(el, { rotation: gsap.utils.clamp(-12, 12, this.x * 0.05) })
      },
      onDragEnd() {
        const a = amostras[0]
        const b = amostras[amostras.length - 1]
        const v = a && b && b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0
        const passou = Math.abs(this.x) > LIMITE || Math.abs(v) > VEL_LIMITE
        // O clique que encerra o arrasto não abre o case.
        setTimeout(() => area.removeAttribute('data-arrastando'), 0)
        pausar('arrasto', false)
        if (passou) {
          const dir = Math.sign(this.x || v) || -1
          proximo(dir)
        } else {
          gsap.to(el, { x: 0, rotation: 0, duration: 0.6, ease: 'elastic.out(1, 0.6)' })
        }
      },
    })
    return () => {
      d.kill()
    }
  }, [topo, pausar, proximo])

  // Texto troca com fade + y 12px (0.35s).
  useGSAP(
    () => {
      if (primeira.current) {
        primeira.current = false
        return
      }
      const reduzido = prefersReducedMotion()
      gsap.fromTo(
        '[data-texto]',
        { autoAlpha: 0, y: reduzido ? 0 : 12 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out', stagger: 0.03 },
      )
    },
    { scope: raiz, dependencies: [topo] },
  )

  // ── Cursor-bolha (gsap.quickTo), só sobre a pilha e com ponteiro fino ───────────────────────
  const bolhaMov = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null)
  const caixa = useRef<DOMRect | null>(null)
  useEffect(() => {
    const el = bolha.current
    if (!comBolha || !el) return
    gsap.set(el, { xPercent: -50, yPercent: -50 })
    bolhaMov.current = {
      x: gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3' }),
    }
    const invalidar = () => (caixa.current = null)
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
    if (!mov || e.pointerType !== 'mouse' || !pilha.current) return
    const novo = !caixa.current
    const r = (caixa.current ??= pilha.current.getBoundingClientRect())
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    if (novo && !bolha.current?.hasAttribute('data-viva')) {
      mov.x(x, x)
      mov.y(y, y)
      bolha.current?.setAttribute('data-viva', '')
    } else {
      mov.x(x)
      mov.y(y)
    }
    const sobre = !!(e.target as Element).closest('[data-topo]')
    setSobreTopo((v) => (v === sobre ? v : sobre))
  }
  const esconderBolha = () => {
    caixa.current = null
    bolha.current?.removeAttribute('data-viva')
  }

  const seta =
    'btn-fill btn-secondary grid size-12 place-items-center rounded-sm disabled:pointer-events-none disabled:opacity-30'
  const setas = (
    <>
      <button type="button" className={seta} aria-label={t.setas.anterior} onClick={anterior}>
        <ArrowLeft aria-hidden className="relative size-5" />
      </button>
      <button type="button" className={seta} aria-label={t.setas.proximo} onClick={() => proximo()}>
        <ArrowRight aria-hidden className="relative size-5" />
      </button>
    </>
  )

  return (
    // Teclas ← → e pausas valem na seção inteira (setas, barras, botões e card do topo).
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      ref={raiz}
      id="projetos"
      data-theme="escuro"
      aria-roledescription="carrossel"
      aria-label={t.ariaCarrossel}
      className="fundo-pontos relative z-10 -mt-12 overflow-clip rounded-t-section bg-fundo text-texto"
      onPointerEnter={(e) => e.pointerType === 'mouse' && pausar('mouse', true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && pausar('mouse', false)}
      onFocus={() => pausar('foco', true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) pausar('foco', false)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          proximo()
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault()
          anterior()
        }
      }}
    >
      <div className="container-site py-[clamp(72px,8vw,128px)]">
        {/* Cabeçalho */}
        <header className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 lg:items-end">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel rotulo={t.rotulo} />
            <h2
              id="projetos-titulo"
              className="mt-6 font-display text-[clamp(3.25rem,8.6vw,8.5rem)] leading-[0.84] font-extrabold uppercase [font-stretch:62%]"
            >
              {t.h2}
            </h2>
          </div>
          <div className="col-span-12 flex flex-col items-start gap-4 lg:col-span-4 lg:pb-2">
            <p className="body max-w-[40ch] text-nevoa">{t.intro}</p>
            <Button href="/projetos" variant="secondary">
              {t.verTodos}
            </Button>
          </div>
        </header>

        {/* Pilha + barra do projeto atual (col 3–10) */}
        <div className="mx-auto mt-[clamp(56px,6vw,96px)] w-full max-w-[760px]">
          <div
            ref={pilha}
            data-cursor-oculto={comBolha ? '' : undefined}
            onPointerMove={comBolha ? moverBolha : undefined}
            onPointerLeave={comBolha ? esconderBolha : undefined}
            onClickCapture={(e) => {
              if (pilha.current?.hasAttribute('data-arrastando')) {
                e.preventDefault()
                e.stopPropagation()
              }
            }}
            className="relative aspect-4/5 w-full lg:aspect-16/10"
          >
            {destaques.map((q, i) => {
              const pos = posicao(i, topo)
              const ehTopo = pos === 0
              return (
                <Link
                  key={q.slug}
                  ref={(el) => {
                    cards.current[i] = el
                  }}
                  to={`/projetos/${q.slug}`}
                  draggable={false}
                  data-card
                  data-topo={ehTopo ? '' : undefined}
                  aria-hidden={ehTopo ? undefined : true}
                  inert={!ehTopo || undefined}
                  tabIndex={ehTopo ? 0 : -1}
                  aria-label={`${t.verProjeto}: ${q.nome}`}
                  style={estiloInicial(posicao(i, 0))}
                  className="group absolute inset-0 block touch-pan-y overflow-clip rounded-[24px] outline-offset-4 [will-change:transform] select-none"
                >
                  <Card projeto={q} ativo={ehTopo} carregar={pos < carregar} />
                  <span
                    data-sombra
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-preto"
                    style={{ opacity: SOMBRA[Math.min(posicao(i, 0), VISIVEIS_ATRAS)] }}
                  />
                </Link>
              )
            })}

            {comBolha && (
              <div
                ref={bolha}
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 z-20 size-[88px]"
              >
                <span
                  className={clsx(
                    'grid size-full scale-0 place-items-center rounded-full text-sm font-medium transition-[scale,background-color,color] duration-[350ms,250ms,250ms] ease-[cubic-bezier(.16,1,.3,1)] [[data-viva]>&]:scale-100',
                    sobreTopo ? 'bg-branco text-preto' : 'bg-azul text-branco',
                  )}
                >
                  {sobreTopo ? t.bolha.ver : t.bolha.arraste}
                </span>
              </div>
            )}
          </div>

          {/* Barra do projeto atual */}
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[15px] text-texto-2 tabular-nums">{t.contador(topo + 1, N)}</p>
                <div className="flex items-center gap-3 lg:hidden">{setas}</div>
              </div>
              <h3 data-texto className="mt-3 truncate h3">
                {p.nome}
              </h3>
              <p data-texto className="mt-1.5 label text-texto-2">
                {p.tipo} · {p.categoria}
              </p>
              <p data-texto className="mt-3 body truncate text-texto-2">
                {p.resumo}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div className="hidden items-center gap-3 lg:flex">{setas}</div>
              <Button href={`/projetos/${p.slug}`} className="max-lg:w-full">
                {t.verProjeto}
              </Button>
            </div>
          </div>

          {/* Barras: a atual enche em 5s; clicar vai ao projeto. */}
          <ol className="mt-4 flex w-full gap-2">
            {destaques.map((q, i) => (
              <li key={q.slug} className="flex-1">
                <button
                  type="button"
                  aria-label={t.irPara(i + 1, q.nome)}
                  aria-current={i === topo ? 'true' : undefined}
                  onClick={() => irPara(i)}
                  className="group/barra flex h-11 w-full items-center"
                >
                  <span
                    className={clsx(
                      'relative h-0.5 w-full overflow-clip rounded-full transition-colors group-hover/barra:bg-[#4a5060]',
                      i === topo ? 'bg-[#3a404c]' : 'bg-[#22262f]',
                    )}
                  >
                    <span
                      ref={(el) => {
                        barras.current[i] = el
                      }}
                      className="absolute inset-0 origin-left scale-x-0 bg-azul-claro"
                      style={i === 0 ? { transform: 'scaleX(1)' } : undefined}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="sr-only" aria-live={auto && !pausado ? 'off' : 'polite'} aria-atomic>
        {t.anuncio(topo + 1, N, p.nome)}
      </p>
    </section>
  )
}

/** Conteúdo do card: cor do projeto com pontos, mídia e rodapé com nome e categoria. */
function Card({
  projeto: p,
  ativo,
  carregar,
}: {
  projeto: Projeto
  ativo: boolean
  carregar: boolean
}) {
  const base = `/images/projetos/${p.slug}/capa`
  return (
    <span
      className="fundo-pontos absolute inset-0 block"
      style={{ backgroundColor: p.cor ?? '#121419', ['--ponto' as string]: 'rgb(0 0 0 / 0.16)' }}
    >
      {p.tipo === 'App' ? (
        <span className="absolute inset-x-0 top-0 bottom-[18%] grid place-items-center">
          <TelaExplodida projeto={p} ativo={ativo} className="w-[40%] lg:w-[17%]" />
        </span>
      ) : (
        carregar && (
          <span className="absolute inset-x-[6%] top-[7%] bottom-0 overflow-clip rounded-t-[14px] bg-preto">
            <picture>
              <source
                type="image/avif"
                srcSet={`${base}-640.avif 640w, ${base}-1280.avif 1280w`}
                sizes="(min-width: 1024px) 680px, 88vw"
              />
              <img
                src={`${base}-640.webp`}
                srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`}
                sizes="(min-width: 1024px) 680px, 88vw"
                alt=""
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="size-full object-cover object-top transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03]"
              />
            </picture>
          </span>
        )
      )}
      <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-preto/85 via-preto/50 to-transparent px-6 pt-16 pb-6 text-branco">
        <span className="h3">{p.nome}</span>
        <span className="text-sm text-branco/70">
          {p.tipo} · {p.categoria}
        </span>
      </span>
    </span>
  )
}
