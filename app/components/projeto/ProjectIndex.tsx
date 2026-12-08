import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { projetosHome } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { gsap, prefersReducedMotion, SCRAMBLE } from '~/lib/gsap'

const nn = (i: number) => String(i + 1).padStart(2, '0')
const PREVIA_W = 320
const PREVIA_H = 220

/** Capa do site (3:2); os apps não têm capa e usam o card da roda (celular sobre preto). */
const imagemPrevia = (p: Projeto) =>
  p.tipo === 'App'
    ? { src: `/images/projetos/${p.slug}/roda.webp`, contain: true }
    : { src: `/images/projetos/${p.slug}/capa-900.webp`, contain: false }

type Props = {
  projetos: Projeto[]
  /** Índice original de cada projeto em `projetos.ts` (o número da linha não muda ao filtrar). */
  numero: (p: Projeto) => number
  /** Slugs visíveis pelo filtro. */
  visiveis: Set<string>
}

/**
 * Índice de projetos (DESIGN §6.6.1): uma linha por projeto como saída de `ls -la`, a linha inteira
 * é link para o case. Desktop: a linha acende no hover/foco, o nome embaralha e a capa em colchetes
 * segue o cursor (por foco, fica ao lado da linha). Mobile: cada linha vira um card (nome + tipo,
 * stack embaixo), sem prévia.
 */
export function ProjectIndex({ projetos, numero, visiveis }: Props) {
  const raiz = useRef<HTMLDivElement>(null)
  const previa = useRef<HTMLDivElement>(null)
  const [ativo, setAtivo] = useState<string | null>(null)
  // Prévia só com mouse de verdade (hover + ponteiro fino) e tela larga; no toque nem renderiza.
  const [comPrevia, setComPrevia] = useState(false)
  // Imagens da prévia só entram depois do 1º hover de cada linha (fixed + lazy nunca carregava).
  const [vistos, setVistos] = useState<Set<string>>(() => new Set())
  const segue = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)
  const modoMouse = useRef(false)
  const mouse = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)')
    const on = () => setComPrevia(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // Prévia segue o cursor (com movimento).
  useEffect(() => {
    const el = previa.current
    if (!comPrevia || !el || prefersReducedMotion()) return
    segue.current = {
      x: gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' }),
    }
    return () => {
      segue.current = null
    }
  }, [comPrevia])

  const esconder = useCallback(() => {
    setAtivo(null)
    modoMouse.current = false
  }, [])

  // A página rola por baixo de um mouse parado e o `mouseleave` não dispara: confere no scroll se o
  // ponteiro ainda está sobre uma linha; se não, a prévia some.
  useEffect(() => {
    if (!comPrevia) return
    let raf = 0
    const conferir = () => {
      raf = 0
      const m = mouse.current
      if (!m || !raiz.current) return
      const el = document.elementFromPoint(m.x, m.y)
      const linha = el?.closest<HTMLElement>('[data-linha-projeto]')
      if (!linha || !raiz.current.contains(linha)) esconder()
      else setAtivo(linha.dataset.linhaProjeto ?? null)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(conferir)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [comPrevia, esconder])

  const posicionarPorLinha = (linha: HTMLElement) => {
    // Foco por teclado (ou movimento reduzido): a prévia fica fixa à direita da linha.
    const el = previa.current
    if (!el) return
    const r = linha.getBoundingClientRect()
    gsap.set(el, { x: r.right - PREVIA_W - 96, y: r.top + r.height / 2 - PREVIA_H / 2 })
  }

  const mostrar = (slug: string, linha: HTMLElement, e?: React.MouseEvent) => {
    setAtivo(slug)
    if (comPrevia && !vistos.has(slug)) setVistos((v) => new Set(v).add(slug))
    if (e && segue.current) {
      if (!modoMouse.current) {
        gsap.set(previa.current, { x: e.clientX + 24, y: e.clientY - PREVIA_H / 2 })
        modoMouse.current = true
      }
    } else posicionarPorLinha(linha)
  }

  return (
    <div
      ref={raiz}
      className="relative"
      onMouseLeave={() => {
        mouse.current = null
        esconder()
      }}
    >
      {/* O mouse só move a prévia (decorativa); cada linha é um link com foco próprio. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <ul
        className="relative flex flex-col gap-3 lg:gap-0"
        onMouseMove={(e) => {
          mouse.current = { x: e.clientX, y: e.clientY }
          segue.current?.x(e.clientX + 24)
          segue.current?.y(e.clientY - PREVIA_H / 2)
        }}
      >
        {projetos.map((p) => (
          <Linha
            key={p.slug}
            projeto={p}
            numero={numero(p)}
            oculto={!visiveis.has(p.slug)}
            aceso={ativo === p.slug}
            onAtivar={mostrar}
            onSair={esconder}
          />
        ))}
        <li aria-hidden className="hidden h-px bg-linha lg:block" />
      </ul>

      {/* Prévia flutuante (só com mouse). Some com fade de 150ms junto com a moldura. */}
      {comPrevia && (
        <div
          ref={previa}
          aria-hidden
          className={clsx(
            'pointer-events-none fixed top-0 left-0 z-40 transition-[opacity,visibility] duration-150',
            ativo ? 'visible opacity-100' : 'invisible opacity-0',
          )}
          style={{ width: PREVIA_W, height: PREVIA_H }}
        >
          <div className="relative size-full [--b:-8px]">
            {projetos.map((p) => {
              if (!vistos.has(p.slug)) return null
              const img = imagemPrevia(p)
              return (
                <img
                  key={p.slug}
                  src={img.src}
                  alt=""
                  width={PREVIA_W}
                  height={PREVIA_H}
                  className={clsx(
                    'absolute inset-0 size-full rounded-sm bg-preto transition-opacity duration-150',
                    img.contain ? 'object-contain' : 'object-cover object-top',
                    ativo === p.slug ? 'opacity-100' : 'opacity-0',
                  )}
                />
              )
            })}
            {[
              'top-(--b) left-(--b) border-t border-l',
              'top-(--b) right-(--b) border-t border-r',
              'bottom-(--b) left-(--b) border-b border-l',
              'bottom-(--b) right-(--b) border-r border-b',
            ].map((c) => (
              <span key={c} className={clsx('absolute size-3.5 border-azul-claro', c)} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

type LinhaProps = {
  projeto: Projeto
  numero: number
  oculto: boolean
  aceso: boolean
  onAtivar: (slug: string, linha: HTMLElement, e?: React.MouseEvent) => void
  onSair: () => void
}

function Linha({ projeto: p, numero, oculto, aceso, onAtivar, onSair }: LinhaProps) {
  const nome = useRef<HTMLSpanElement>(null)

  const embaralhar = () => {
    if (!nome.current || prefersReducedMotion()) return
    if (!window.matchMedia('(min-width: 1024px)').matches) return
    gsap.to(nome.current, {
      duration: 0.4,
      overwrite: true,
      scrambleText: { text: p.nome, chars: SCRAMBLE.botao, revealDelay: 0.05, speed: 0.6 },
    })
  }

  return (
    <li data-linha-projeto={p.slug} hidden={oculto} className="relative">
      <span aria-hidden className="absolute inset-x-0 top-0 hidden h-px bg-linha lg:block" />
      <Link
        to={`/projetos/${p.slug}`}
        data-cursor={projetosHome.cursor.replace(' ↗', '')}
        onMouseEnter={(e) => {
          onAtivar(p.slug, e.currentTarget, e)
          embaralhar()
        }}
        onFocus={(e) => {
          onAtivar(p.slug, e.currentTarget)
          embaralhar()
        }}
        onBlur={onSair}
        className={clsx(
          // Mobile: card (nome + tipo, stack embaixo). Desktop (lg): linha do `ls -la`.
          'group relative flex flex-col gap-3 rounded-card border border-linha bg-grafite/60 p-5 pr-12 transition-colors duration-300 ease-out-expo',
          'lg:-mx-4 lg:grid lg:min-h-[72px] lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:gap-y-0 lg:border-0 lg:bg-transparent lg:px-4 lg:py-4',
          aceso && 'lg:bg-grafite',
        )}
      >
        <span
          aria-hidden
          className={clsx(
            'hidden font-mono text-sm tabular-nums transition-colors duration-300 lg:col-span-1 lg:block',
            aceso ? 'text-azul-claro' : 'text-nevoa',
          )}
        >
          {nn(numero)}
        </span>
        <span className="flex min-w-0 flex-col gap-1 lg:col-span-4 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3">
          <span ref={nome} className="truncate h3">
            {p.nome}
          </span>
          {p.status === 'em-desenvolvimento' && (
            <span className="inline-flex w-fit items-center rounded-md border border-linha-escura px-2 py-1 font-mono text-[11px] text-nevoa">
              {projetosHome.selo}
            </span>
          )}
        </span>
        <span className="min-w-0 truncate label text-texto-2 lg:col-span-3">
          <span className="lg:hidden">{nn(numero)} · </span>
          {p.tipo} · {p.categoria}
        </span>
        <span className="flex flex-wrap gap-2 lg:col-span-3">
          {p.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="inline-flex h-7 items-center rounded-lg border border-linha px-2 tag whitespace-nowrap text-texto-2"
            >
              {t}
            </span>
          ))}
        </span>
        <ArrowRight
          aria-hidden
          className={clsx(
            'absolute top-5 right-5 size-5 transition-[translate,color] duration-300 ease-out-expo lg:static lg:col-span-1 lg:justify-self-end',
            aceso ? 'text-azul-claro lg:translate-x-1.5' : 'text-texto-2',
          )}
        />
      </Link>
    </li>
  )
}
