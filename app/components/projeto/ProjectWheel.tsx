import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { hero } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { prefersReducedMotion } from '~/lib/gsap'
import { introStart } from '~/lib/intro'

/** Só as landing pages giram no hero (pedido do Mario em 07/12: sem os apps de celular). */
const LISTA = projetos.filter((p) => p.tipo === 'Landing page')
const TOTAL = LISTA.length
/** Com poucos projetos a roda ficava vazia: a lista se repete até ter pelo menos 14 lugares
 *  (8 landing pages → 16 cards). Só a 1ª volta é focável e lida pelo leitor de tela. */
const SLOTS = Array.from({ length: Math.ceil(14 / TOTAL) }, () => LISTA).flat()
const N = SLOTS.length
const PASSO = 360 / N
/** Raio pelo espaço entre cards: corda de 1.1·cw no desktop e 0.95·cw no mobile (cards
 *  próximos, com uma fresta entre eles, como no mockup aprovado). */
const FATOR_R = {
  desktop: 1.1 / (2 * Math.sin((PASSO * Math.PI) / 360)),
  mobile: 0.95 / (2 * Math.sin((PASSO * Math.PI) / 360)),
}
/** Uma volta em 40s (9°/s, DESIGN §7 Roda contínua): o mesmo valor do `@keyframes roda-gira`. */
const VOLTA_MS = 40_000
const LIMITE_ARRASTO = 6 // px antes de virar arrasto (o clique no card continua valendo)
/** Ângulo (graus a partir do topo) além do qual um card aceso já saiu do arco visível. */
const ARCO_VISIVEL = 70
/** Cards que começam no arco visível (carregam primeiro); o resto carrega no ocioso. */
const VISIVEL_NO_INICIO = (i: number) => {
  const a = Math.min(i, N - i) * PASSO
  return a <= ARCO_VISIVEL + PASSO
}
const MQ_FINO = '(hover: hover) and (pointer: fine)'
const mod = (v: number, m: number) => ((v % m) + m) % m

/**
 * Roda do hero (DESIGN §6.6 e §7; rodada 10): os projetos num círculo cujo centro fica abaixo da
 * área visível; só o arco de cima aparece. O giro é só CSS (`@keyframes roda-gira`, linear, 40s por
 * volta): velocidade constante, sem desacelerar no hover, sem inércia e sem nada por quadro em JS.
 * - Pausa (`animation-play-state`, por atributos na roda): antes da intro, fora da tela
 *   (IntersectionObserver), com a aba oculta, com foco num card (teclado: a roda pula até ele) e
 *   durante o arrasto (que só reposiciona o tempo da animação).
 * - Rodada 11: todos os cards em preto e branco, sem card central destacado; só o card sob o mouse
 *   (ponteiro fino) ou com foco ganha cor e sobe (`.aceso`, CSS: transform + filter, 0.3s).
 * - O card aceso que sai do arco é conferido por um timer, uma vez
 *   por passo (2,5s), lendo o tempo da animação (Web Animations); nada de setState nesse caminho.
 * - Hover/foco acende o card (`.aceso`) sem mudar a velocidade.
 * Movimento reduzido: roda parada (o foco ainda leva o card ao topo, sem animação).
 */
export function ProjectWheel() {
  const roda = useRef<HTMLElement>(null)
  const eixo = useRef<HTMLDivElement>(null)
  const [anuncio, setAnuncio] = useState('')
  /** Rodada 10: só os cards do arco visível carregam a imagem de cara; o resto no ocioso. */
  const [todas, setTodas] = useState(false)
  const estado = useRef({
    arrasto: null as null | { x: number; t: number; moveu: boolean; id: number },
    /** Card aceso pelo mouse/foco (rodada 7): o elemento e o índice no círculo. */
    aceso: null as null | { el: HTMLElement; i: number },
    /** Reagenda a checagem do topo (definida no efeito do giro). */
    conferir: () => {},
  })

  const animacao = () => eixo.current?.getAnimations()[0] as Animation | undefined
  /** Rotação atual em graus (negativa: a roda gira no sentido anti-horário). */
  const rotacao = () => {
    const a = animacao()
    if (a) return -(mod(Number(a.currentTime ?? 0), VOLTA_MS) / VOLTA_MS) * 360
    const m = eixo.current?.style.transform.match(/-?[\d.]+/)
    return m ? Number(m[0]) : 0
  }
  const posicionar = (rot: number) => {
    const a = animacao()
    if (a) a.currentTime = mod((-rot / 360) * VOLTA_MS, VOLTA_MS) + VOLTA_MS * 1000
    else if (eixo.current) eixo.current.style.transform = `rotate(${rot}deg)`
    estado.current.conferir()
  }

  // Hover/foco acende o card (classe .aceso). Só classes:
  // nada de setState nem leitura de layout (o CSS faz a troca em 0.35s).
  const acender = (el: HTMLElement, i: number) => {
    const s = estado.current
    if (s.aceso?.el === el) return
    s.aceso?.el.classList.remove('aceso')
    el.classList.add('aceso')
    s.aceso = { el, i }
  }
  const apagar = (el?: HTMLElement) => {
    const s = estado.current
    if (!s.aceso || (el && s.aceso.el !== el)) return
    s.aceso.el.classList.remove('aceso')
    s.aceso = null
  }

  // Geometria (DESIGN §6.6): card, raio e eixo.
  useEffect(() => {
    const el = roda.current
    if (!el) return
    const medir = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const cel = window.innerWidth < 768
      const cw = Math.round(cel ? Math.min(160, w * 0.4) : Math.min(200, w * 0.14))
      const ch = (cw * 4) / 3
      const base = cw * (cel ? FATOR_R.mobile : FATOR_R.desktop)
      // O raio fica fixo (o espaço entre cards não muda); se a roda for alta, o eixo desce para
      // nunca mostrar mais que 3/4 do raio (a metade de baixo do círculo não aparece).
      const R = Math.round(base)
      const eixo = Math.max(R + ch / 2 + 22, h + R * 0.25)
      el.style.setProperty('--cw', `${cw}px`)
      el.style.setProperty('--R', `${R}px`)
      el.style.setProperty('--eixo', `${eixo}px`)
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Imagens fora do arco: carregam num momento livre.
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 600))
    const cancelar = window.cancelIdleCallback ?? window.clearTimeout
    const id = ocioso(() => setTodas(true), { timeout: 2500 })
    return () => cancelar(id)
  }, [])

  // Giro (CSS) + estados de pausa + checagem do card do topo, uma vez por passo.
  useEffect(() => {
    const s = estado.current
    const el = roda.current
    if (!el) return
    let espera = 0

    const parado = () =>
      prefersReducedMotion() ||
      ['data-espera', 'data-fora', 'data-oculta', 'data-foco', 'data-arrastando'].some((a) =>
        el.hasAttribute(a),
      )

    const conferir = () => {
      clearTimeout(espera)
      const rot = rotacao()
      // O card aceso saiu do arco visível (a roda continua girando): ele apaga.
      if (s.aceso) {
        const ang = mod(s.aceso.i * PASSO + rot + 180, 360) - 180
        if (Math.abs(ang) > ARCO_VISIVEL) apagar()
      }
      if (parado()) return
      // Próxima troca de topo: quando o ângulo cruza a metade do próximo passo.
      const ang = -rot
      const proxima = (Math.floor(ang / PASSO + 0.5) + 0.5) * PASSO
      const ms = ((proxima - ang) / 360) * VOLTA_MS
      espera = window.setTimeout(conferir, Math.max(16, ms + 20))
    }
    s.conferir = conferir

    const marcar = (attr: string, sim: boolean) => {
      el.toggleAttribute(attr, sim)
      conferir()
    }

    el.setAttribute('data-espera', '')
    let vivo = true
    void introStart.then(() => {
      if (vivo) marcar('data-espera', false)
    })
    const io = new IntersectionObserver(([e]) => marcar('data-fora', !e.isIntersecting))
    io.observe(el)
    const aba = () => marcar('data-oculta', document.hidden)
    document.addEventListener('visibilitychange', aba)
    conferir()

    return () => {
      vivo = false
      clearTimeout(espera)
      io.disconnect()
      document.removeEventListener('visibilitychange', aba)
      s.conferir = () => {}
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    const s = estado.current
    if (e.button !== 0) return
    s.arrasto = { x: e.clientX, t: rotacao(), moveu: false, id: e.pointerId }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const s = estado.current
    const a = s.arrasto
    if (!a || a.id !== e.pointerId) return
    const dx = e.clientX - a.x
    if (!a.moveu && Math.abs(dx) > LIMITE_ARRASTO) {
      a.moveu = true
      roda.current?.setPointerCapture(e.pointerId)
      roda.current?.setAttribute('data-arrastando', '')
    }
    // Arrastar só reposiciona o tempo da animação (sem inércia ao soltar).
    if (a.moveu) posicionar(a.t + dx * 0.12)
  }
  const soltar = () => {
    const s = estado.current
    const a = s.arrasto
    s.arrasto = null
    if (!a?.moveu) return
    // O clique que vem logo depois do arrasto é ignorado (o PageTransition também respeita).
    setTimeout(() => {
      roda.current?.removeAttribute('data-arrastando')
      s.conferir()
    }, 0)
    const i = mod(Math.round(-rotacao() / PASSO), N)
    const q = SLOTS[i]
    setAnuncio(hero.roda.card((i % TOTAL) + 1, TOTAL, q.nome, q.tipo))
  }

  return (
    <>
      {/* Arrastar é atalho do mouse/toque; pelo teclado, cada card recebe foco e a roda gira até ele. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <section
        ref={roda}
        aria-roledescription="carrossel"
        aria-label={hero.roda.ariaLabel}
        data-hero-roda
        style={
          {
            '--fr-d': FATOR_R.desktop,
            '--fr-m': FATOR_R.mobile,
          } as React.CSSProperties
        }
        onPointerLeave={() => apagar()}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={soltar}
        onPointerCancel={soltar}
        onClickCapture={(e) => {
          if (roda.current?.hasAttribute('data-arrastando')) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        onFocus={(e) => {
          const i = Number((e.target as HTMLElement).dataset.indice)
          if (Number.isNaN(i)) return
          // Teclado: a roda para e o card com foco vai para o topo.
          roda.current?.setAttribute('data-foco', '')
          posicionar(-i * PASSO)
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
          roda.current?.removeAttribute('data-foco')
          estado.current.conferir()
        }}
        className="roda relative mt-8 min-h-[360px] flex-1 cursor-grab touch-pan-y overflow-clip [mask-image:linear-gradient(180deg,#000_72%,transparent)] select-none data-arrastando:cursor-grabbing md:mt-12"
      >
        {/* O eixo desce por transform (não por `top`): trocar a geometria não conta como CLS. */}
        <div
          className="absolute top-0 left-1/2 h-0 w-0"
          style={{ transform: 'translateY(var(--eixo))' }}
        >
          {/* Camada própria (will-change só aqui): o giro em CSS é só composição. */}
          <div ref={eixo} className="roda-giro absolute top-0 left-0 h-0 w-0">
            {SLOTS.map((q, i) => {
              const copia = i >= TOTAL
              const carrega = todas || VISIVEL_NO_INICIO(i)
              return (
                <Link
                  key={`${q.slug}-${i}`}
                  tabIndex={copia ? -1 : undefined}
                  aria-hidden={copia || undefined}
                  to={`/projetos/${q.slug}`}
                  data-indice={i}
                  data-cursor="ver projeto"
                  draggable={false}
                  aria-label={hero.roda.card(i + 1, TOTAL, q.nome, q.tipo)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse' && window.matchMedia(MQ_FINO).matches)
                      acender(e.currentTarget, i)
                  }}
                  onPointerLeave={(e) => apagar(e.currentTarget)}
                  onFocus={(e) => acender(e.currentTarget, i)}
                  onBlur={(e) => apagar(e.currentTarget)}
                  className="roda-card absolute top-0 left-0 block aspect-3/4 w-(--cw) rounded-[18px]"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${i * PASSO}deg) translateY(calc(var(--R) * -1))`,
                  }}
                >
                  {/* Rodada 11: o realce (sobe e escala) e a cor só no card aceso. */}
                  <span className="roda-realce absolute inset-0 block rounded-[18px]">
                    {/* Só a captura com uma borda levinha (rodada 8): raio 16, 1px branca a 10%.
                        Sem sombra nem brilho. */}
                    <span className="roda-foto absolute inset-0 block overflow-hidden rounded-[16px] border border-branco/10 bg-grafite">
                      <span className="absolute inset-0 block overflow-hidden bg-preto">
                        {/* Rodada 10: só WebP (300w/600w, até 640w), decoding async. Sem lazy do
                            navegador (na roda girando ele às vezes não dispara): os cards fora do
                            arco recebem o src no ocioso. */}
                        <img
                          src={carrega ? `/images/projetos/${q.slug}/roda.webp` : undefined}
                          srcSet={
                            carrega
                              ? `/images/projetos/${q.slug}/roda-300.webp 300w, /images/projetos/${q.slug}/roda.webp 600w`
                              : undefined
                          }
                          sizes="(max-width: 767px) 160px, 200px"
                          width={600}
                          height={800}
                          alt={carrega ? q.nome : ''}
                          draggable={false}
                          decoding="async"
                          // O card do topo é o LCP no mobile: prioridade alta; o resto do arco normal.
                          fetchPriority={i === 0 ? 'high' : carrega ? 'auto' : 'low'}

                          className="size-full object-cover object-top"
                        />
                        {/* Rodada 18: o preto e branco é uma camada (blend "saturation") que some por
                            opacidade no card aceso; nada de filter animado. */}
                        <span aria-hidden className="roda-cinza absolute inset-0 block" />
                      </span>
                    </span>
                    {/* Teclado: o selo aparece no card com foco (com mouse, é a etiqueta do cursor). */}
                    <span
                      aria-hidden
                      className="roda-selo absolute bottom-3 left-1/2 inline-flex h-7 -translate-x-1/2 items-center rounded-full bg-azul px-3 text-xs font-medium whitespace-nowrap text-branco"
                    >
                      {hero.roda.selo}
                    </span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {anuncio}
        </p>
      </section>
    </>
  )
}
