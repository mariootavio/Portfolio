import clsx from 'clsx'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { hero } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { gsap, prefersReducedMotion, SCRAMBLE, ScrollTrigger } from '~/lib/gsap'
import { introStart } from '~/lib/intro'

const TOTAL = projetos.length
const PASSO = 360 / TOTAL
const VEL = 9 // °/s (DESIGN §7 Roda contínua)
const LIMITE_ARRASTO = 6 // px antes de virar arrasto (o clique no card continua valendo)
const indiceNoTopo = (rot: number) => ((Math.round(-rot / PASSO) % TOTAL) + TOTAL) % TOTAL
/** Rotação equivalente a `alvo` (mod 360) mais perto de `atual`. */
const maisPerto = (atual: number, alvo: number) => alvo + Math.round((atual - alvo) / 360) * 360

/** Índices que carregam a imagem logo (topo + 2 vizinhos); o resto é lazy. */
const ANTES = new Set([0, 1, TOTAL - 1])

const [dicaAntes, dicaDepois] = hero.dica.split('9.0')

/**
 * Roda do hero (DESIGN §6.6 e §7): os 13 projetos num círculo cujo centro fica abaixo da área
 * visível; só o arco de cima aparece. Gira sozinha num `gsap.ticker` (9°/s), desacelera no hover,
 * arrasta com mouse/toque, pausa pelo botão (WCAG 2.2.2) e gira até o card que recebe foco.
 * O React só re-renderiza quando o destaque troca; o giro é escrito direto no DOM.
 * Renderiza a roda e a faixa do destaque (a faixa é posicionada pelo palco do Hero).
 */
export function ProjectWheel() {
  const roda = useRef<HTMLElement>(null)
  const eixo = useRef<HTMLDivElement>(null)
  const velo = useRef<HTMLSpanElement>(null)
  const nome = useRef<HTMLParagraphElement>(null)
  const [ativo, setAtivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [anuncio, setAnuncio] = useState('')
  const estado = useRef({
    rot: 0,
    v: 0,
    rodando: false,
    pausado: false,
    hover: false,
    visivel: true,
    foco: null as number | null,
    arrasto: null as null | { x: number; rot: number; moveu: boolean; id: number },
    ativo: 0,
  })

  // Geometria (DESIGN §6.6): card, raio e eixo; o raio cresce se a roda for alta, para nunca
  // aparecer a metade de baixo do círculo.
  useEffect(() => {
    const el = roda.current
    if (!el) return
    const medir = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      const cel = window.innerWidth < 768
      const cw = Math.round(cel ? Math.min(160, w * 0.4) : Math.min(200, w * 0.14))
      const ch = (cw * 4) / 3
      const base = cw * (cel ? 2.2 : 2.7)
      const R = Math.round(Math.max(base, (h - ch / 2 - 22) / 0.75))
      el.style.setProperty('--cw', `${cw}px`)
      el.style.setProperty('--R', `${R}px`)
      el.style.setProperty('--eixo', `${R + ch / 2 + 22}px`)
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
    let vistoVel = ''

    const tick = (_t: number, dtMs: number) => {
      if (!s.visivel) return
      const dt = Math.min(0.05, dtMs / 1000)
      if (s.foco !== null) {
        const alvo = maisPerto(s.rot, -s.foco * PASSO)
        s.rot += (alvo - s.rot) * Math.min(1, dt * 6)
        s.v = 0
      } else if (!s.arrasto) {
        const alvo = reduz || s.pausado || !s.rodando ? 0 : s.hover ? VEL * 0.15 : VEL
        s.v += (alvo - s.v) * Math.min(1, dt * (alvo ? 3 : 7))
        if (!alvo && Math.abs(s.v) < 0.05) s.v = 0
        s.rot -= s.v * dt
      }
      if (eixo.current) eixo.current.style.transform = `rotate(${s.rot}deg)`
      const txt = Math.abs(s.v).toFixed(1)
      if (velo.current && txt !== vistoVel) velo.current.textContent = vistoVel = txt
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

  // O nome do destaque embaralha quando troca (não na primeira pintura).
  const primeiro = useRef(true)
  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false
      return
    }
    if (!nome.current || prefersReducedMotion()) return
    gsap.to(nome.current, {
      duration: 0.5,
      overwrite: true,
      scrambleText: { text: projetos[ativo].nome, chars: SCRAMBLE.botao, revealDelay: 0.1 },
    })
  }, [ativo])

  const p = projetos[ativo]
  const meta = hero.faixa.meta(ativo + 1, TOTAL, p.tipo, p.categoria)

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
    const q = projetos[i]
    setAnuncio(`${hero.faixa.meta(i + 1, TOTAL, q.tipo, q.categoria)}: ${q.nome}`)
  }

  const alternarPausa = () => {
    const s = estado.current
    s.pausado = !s.pausado
    setPausado(s.pausado)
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
        className="roda relative min-h-[300px] flex-1 cursor-grab touch-pan-y overflow-clip [mask-image:linear-gradient(180deg,#000_72%,transparent)] select-none data-arrastando:cursor-grabbing"
      >
        {/* O eixo desce por transform (não por `top`): trocar a geometria não conta como CLS. */}
        <div
          className="absolute top-0 left-1/2 h-0 w-0"
          style={{ transform: 'translateY(var(--eixo))' }}
        >
          <div ref={eixo} className="absolute top-0 left-0 h-0 w-0">
            {projetos.map((q, i) => {
              const on = i === ativo
              return (
                <Link
                  key={q.slug}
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
                  <span
                    className={clsx(
                      'cantos absolute inset-0 block overflow-hidden rounded-[18px] border transition-[transform,filter,box-shadow] duration-600 ease-out-expo',
                      on
                        ? '-translate-y-2.5 scale-[1.04] border-transparent shadow-[0_0_0_1px_var(--color-azul-claro),0_24px_60px_rgb(43_89_255/0.25)]'
                        : 'border-azul-claro/12 shadow-[0_24px_50px_rgb(0_0_0/0.28)] brightness-[.55] grayscale',
                    )}
                    style={{ background: q.cor ?? 'var(--color-grafite)' }}
                  >
                    <span className="absolute inset-x-2.5 top-2.5 z-[2] flex h-6 items-center gap-[5px] rounded-t-lg bg-grafite px-2.5 max-md:inset-x-2 max-md:top-2 max-md:h-5">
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
                        loading={ANTES.has(i) ? 'eager' : 'lazy'}
                        fetchPriority="low"
                        decoding="async"
                        className="size-full object-cover object-top"
                      />
                    </picture>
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

      <div
        data-hero-faixa
        className="absolute inset-x-0 bottom-0 z-[6] border-t border-linha bg-preto/92 pt-3.5 pb-[18px] backdrop-blur-[8px]"
      >
        <div className="container-site flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-1.5 truncate code text-[13px] text-texto-2">
              <span className="text-azul-claro">$</span>
              {hero.faixa.comando(p.slug).slice(1)}
            </p>
            <p className="truncate label text-texto-2">
              <span className="text-azul-claro">{meta.split(' · ')[0]}</span>
              {meta.slice(meta.indexOf(' · '))}
            </p>
            <p
              ref={nome}
              className="mt-1 truncate text-[clamp(18px,1.6vw,22px)] leading-tight font-semibold"
            >
              {p.nome}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span aria-hidden className="hidden font-mono text-xs text-texto-2 lg:inline">
              {dicaAntes}
              <span ref={velo} className="text-branco">
                9.0
              </span>
              {dicaDepois}
            </span>
            <button
              type="button"
              aria-pressed={pausado}
              onClick={alternarPausa}
              className="inline-flex h-11 items-center rounded-lg border border-linha px-3 font-mono text-xs text-texto-2 transition-colors hover:border-destaque hover:text-texto"
            >
              {pausado ? hero.pausa.continuar : hero.pausa.pausar}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
