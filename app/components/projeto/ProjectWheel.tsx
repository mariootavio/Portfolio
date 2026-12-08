import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { hero } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { gsap, prefersReducedMotion, ScrollTrigger } from '~/lib/gsap'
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
const VEL = 9 // °/s (DESIGN §7 Roda contínua)
const LIMITE_ARRASTO = 6 // px antes de virar arrasto (o clique no card continua valendo)
const indiceNoTopo = (rot: number) => ((Math.round(-rot / PASSO) % N) + N) % N
/** Rotação equivalente a `alvo` (mod 360) mais perto de `atual`. */
const maisPerto = (atual: number, alvo: number) => alvo + Math.round((atual - alvo) / 360) * 360

/**
 * Roda do hero (DESIGN §6.6 e §7): os 13 projetos num círculo cujo centro fica abaixo da área
 * visível; só o arco de cima aparece. Gira sozinha num `gsap.ticker` (9°/s), desacelera no hover,
 * arrasta com mouse/toque, pausa pelo botão (WCAG 2.2.2) e gira até o card que recebe foco.
 * O React só re-renderiza quando o destaque troca; o giro é escrito direto no DOM.
 */
export function ProjectWheel() {
  const roda = useRef<HTMLElement>(null)
  const eixo = useRef<HTMLDivElement>(null)
  const [ativo, setAtivo] = useState(0)
  const [anuncio, setAnuncio] = useState('')
  const estado = useRef({
    rot: 0,
    v: 0,
    rodando: false,
    hover: false,
    visivel: true,
    foco: null as number | null,
    arrasto: null as null | { x: number; rot: number; moveu: boolean; id: number },
    ativo: 0,
  })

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

  // Giro contínuo.
  useEffect(() => {
    const s = estado.current
    const el = roda.current
    if (!el) return
    const reduz = prefersReducedMotion()

    const tick = (_t: number, dtMs: number) => {
      if (!s.visivel) return
      const dt = Math.min(0.05, dtMs / 1000)
      if (s.foco !== null) {
        const alvo = maisPerto(s.rot, -s.foco * PASSO)
        s.rot += (alvo - s.rot) * Math.min(1, dt * 6)
        s.v = 0
      } else if (!s.arrasto) {
        const alvo = reduz || !s.rodando ? 0 : s.hover ? VEL * 0.15 : VEL
        s.v += (alvo - s.v) * Math.min(1, dt * (alvo ? 3 : 7))
        if (!alvo && Math.abs(s.v) < 0.05) s.v = 0
        s.rot -= s.v * dt
      }
      if (eixo.current) eixo.current.style.transform = `rotate(${s.rot}deg)`
      const a = indiceNoTopo(s.rot)
      if (a !== s.ativo) {
        s.ativo = a
        setAtivo(a)
      }
    }
    gsap.ticker.add(tick)

    let vivo = true
    void introStart.then(() => {
      if (vivo) s.rodando = true
    })

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (s.visivel = self.isActive),
    })
    return () => {
      vivo = false
      gsap.ticker.remove(tick)
      st.kill()
    }
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    const s = estado.current
    if (e.button !== 0) return
    s.arrasto = { x: e.clientX, rot: s.rot, moveu: false, id: e.pointerId }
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
    if (a.moveu) {
      s.v = 0
      s.rot = a.rot + dx * 0.12
    }
  }
  const soltar = () => {
    const s = estado.current
    const a = s.arrasto
    s.arrasto = null
    if (!a?.moveu) return
    // O clique que vem logo depois do arrasto é ignorado (o PageTransition também respeita).
    setTimeout(() => roda.current?.removeAttribute('data-arrastando'), 0)
    const i = indiceNoTopo(s.rot)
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
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') estado.current.hover = true
        }}
        onPointerLeave={() => (estado.current.hover = false)}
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
          if (!Number.isNaN(i)) estado.current.foco = i
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) estado.current.foco = null
        }}
        className="roda relative mt-8 min-h-[360px] flex-1 cursor-grab touch-pan-y overflow-clip [mask-image:linear-gradient(180deg,#000_72%,transparent)] select-none data-arrastando:cursor-grabbing md:mt-12"
      >
        {/* O eixo desce por transform (não por `top`): trocar a geometria não conta como CLS. */}
        <div
          className="absolute top-0 left-1/2 h-0 w-0"
          style={{ transform: 'translateY(var(--eixo))' }}
        >
          {/* Camada própria: o giro por quadro é só composição (não repinta os cards). */}
          <div ref={eixo} className="absolute top-0 left-0 h-0 w-0 will-change-transform">
            {SLOTS.map((q, i) => {
              const copia = i >= TOTAL
              const on = i === ativo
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
                  className="absolute top-0 left-0 block aspect-3/4 w-(--cw) rounded-[18px]"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${i * PASSO}deg) translateY(calc(var(--R) * -1))`,
                  }}
                >
                  {/* Destaque só com transform e opacity: as duas sombras e o "apagado" (cinza +
                      45% de preto) já estão desenhados; a troca de card só cruza as opacidades. */}
                  <span
                    className={clsx(
                      'absolute inset-0 block rounded-[18px] transition-transform duration-600 ease-out-expo',
                      on && '-translate-y-2.5 scale-[1.04]',
                    )}
                  >
                    <span
                      aria-hidden
                      className={clsx(
                        'absolute inset-0 rounded-[18px] shadow-[0_24px_50px_rgb(0_0_0/0.28)] transition-opacity duration-600',
                        on && 'opacity-0',
                      )}
                    />
                    <span
                      aria-hidden
                      className={clsx(
                        'absolute inset-0 rounded-[18px] shadow-[0_0_0_1px_var(--color-azul-claro),0_24px_60px_rgb(43_89_255/0.25)] transition-opacity duration-600',
                        !on && 'opacity-0',
                      )}
                    />
                    <span
                      className={clsx(
                        'cantos absolute inset-0 block overflow-hidden rounded-[18px] border',
                        on ? 'border-transparent' : 'border-azul-claro/12',
                      )}
                      style={{ background: q.cor ?? 'var(--color-grafite)' }}
                    >
                      <span
                        aria-hidden
                        className="absolute inset-x-2.5 top-2.5 z-[2] flex h-6 items-center gap-[5px] rounded-t-lg bg-grafite px-2.5 max-md:inset-x-2 max-md:top-2 max-md:h-5"
                      >
                        <i className="size-1.5 rounded-full bg-linha-escura" />
                        <i className="size-1.5 rounded-full bg-linha-escura" />
                        <i className="size-1.5 rounded-full bg-linha-escura" />
                        <em className="ml-1.5 truncate font-mono text-[10px] text-nevoa not-italic">
                          projeto/{q.slug}
                        </em>
                      </span>
                      <picture className="absolute inset-x-2.5 top-[34px] bottom-0 block overflow-hidden bg-preto max-md:inset-x-2 max-md:top-7">
                        <source
                          type="image/avif"
                          srcSet={`/images/projetos/${q.slug}/roda-300.avif 300w, /images/projetos/${q.slug}/roda.avif 600w`}
                          sizes="(max-width: 767px) 160px, 200px"
                        />
                        <img
                          src={`/images/projetos/${q.slug}/roda.webp`}
                          srcSet={`/images/projetos/${q.slug}/roda-300.webp 300w, /images/projetos/${q.slug}/roda.webp 600w`}
                          sizes="(max-width: 767px) 160px, 200px"
                          width={600}
                          height={800}
                          alt=""
                          draggable={false}
                          // Sem lazy: dentro da roda (girando e cortada) o lazy do navegador
                          // às vezes nunca dispara e o card ficava vazio.
                          fetchPriority="low"

                          className="size-full object-cover object-top"
                        />
                      </picture>
                      <span
                        aria-hidden
                        className={clsx(
                          'absolute inset-0 z-[4] bg-[#808080] mix-blend-saturation transition-opacity duration-600',
                          on && 'opacity-0',
                        )}
                      />
                      <span
                        aria-hidden
                        className={clsx(
                          'absolute inset-0 z-[4] bg-preto/45 transition-opacity duration-600',
                          on && 'opacity-0',
                        )}
                      />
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
