import clsx from 'clsx'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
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
 * segue o cursor (por foco, fica ao lado da linha). Mobile: miniatura da roda à esquerda.
 */
export function ProjectIndex({ projetos, numero, visiveis }: Props) {
  const previa = useRef<HTMLDivElement>(null)
  const [ativo, setAtivo] = useState<string | null>(null)
  const segue = useRef<{ x: (v: number) => void; y: (v: number) => void } | null>(null)
  const modoMouse = useRef(false)

  // Prévia que segue o cursor (desktop, ponteiro fino, com movimento).
  useEffect(() => {
    const el = previa.current
    if (!el) return
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)')
    if (!mq.matches) return
    if (prefersReducedMotion()) return
    segue.current = {
      x: gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' }),
    }
  }, [])

  const posicionarPorLinha = (linha: HTMLElement) => {
    // Foco por teclado (ou movimento reduzido): a prévia fica fixa à direita da linha.
    const el = previa.current
    if (!el) return
    const r = linha.getBoundingClientRect()
    const x = r.right - PREVIA_W - 96
    const y = r.top + r.height / 2 - PREVIA_H / 2
    gsap.set(el, { x, y })
  }

  const mostrar = (slug: string, linha: HTMLElement, e?: React.MouseEvent) => {
    setAtivo(slug)
    if (e && segue.current) {
      if (!modoMouse.current) {
        gsap.set(previa.current, { x: e.clientX + 24, y: e.clientY - PREVIA_H / 2 })
        modoMouse.current = true
      }
    } else posicionarPorLinha(linha)
  }

  const esconder = () => {
    setAtivo(null)
    modoMouse.current = false
  }

  return (
    <div className="relative" onMouseLeave={esconder}>
      {/* O mouse só move a prévia (decorativa); cada linha é um link com foco próprio. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <ul
        className="relative"
        onMouseMove={(e) => {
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
        <li aria-hidden className="h-px bg-linha" />
      </ul>

      {/* Prévia flutuante (só desktop). Uma imagem por projeto, crossfade pela opacidade. */}
      <div
        ref={previa}
        aria-hidden
        className={clsx(
          'pointer-events-none fixed top-0 left-0 z-40 hidden transition-opacity duration-250 lg:block',
          ativo ? 'opacity-100' : 'opacity-0',
        )}
        style={{ width: PREVIA_W, height: PREVIA_H }}
      >
        <div className="relative size-full [--b:-8px]">
          {projetos.map((p) => {
            const img = imagemPrevia(p)
            return (
              <img
                key={p.slug}
                src={img.src}
                alt=""
                width={PREVIA_W}
                height={PREVIA_H}
                loading="lazy"
                className={clsx(
                  'absolute inset-0 size-full rounded-sm bg-preto transition-opacity duration-250',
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
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-linha" />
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
          'group relative -mx-3 grid min-h-[72px] grid-cols-[56px_minmax(0,1fr)] items-center gap-x-4 rounded-card py-4 pr-10 pl-3 transition-colors duration-300 ease-out-expo md:-mx-4 md:pl-4 lg:grid-cols-12 lg:gap-x-6 lg:pr-4',
          aceso && 'lg:bg-grafite',
        )}
      >
        {/* Mobile: miniatura da roda. */}
        <img
          src={`/images/projetos/${p.slug}/roda-300.webp`}
          alt=""
          width={56}
          height={74}
          loading="lazy"
          className="row-span-2 h-[74px] w-14 rounded-lg bg-grafite object-cover object-top lg:hidden"
        />
        <span
          aria-hidden
          className={clsx(
            'hidden font-mono text-sm tabular-nums transition-colors duration-300 lg:col-span-1 lg:block',
            aceso ? 'text-azul-claro' : 'text-nevoa',
          )}
        >
          {nn(numero)}
        </span>
        <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 lg:col-span-4">
          <span ref={nome} className="truncate h3">
            {p.nome}
          </span>
          {p.status === 'em-desenvolvimento' && (
            <span className="inline-flex items-center rounded-md border border-linha-escura px-2 py-1 font-mono text-[11px] text-nevoa">
              {projetosHome.selo}
            </span>
          )}
        </span>
        <span className="col-start-2 min-w-0 truncate label text-texto-2 lg:col-span-3 lg:col-start-auto">
          <span className="lg:hidden">{nn(numero)} · </span>
          {p.tipo} · {p.categoria}
        </span>
        <span className="hidden flex-wrap gap-2 lg:col-span-3 lg:flex">
          {p.stack.slice(0, 3).map((t) => (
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
            'absolute top-1/2 right-3 size-5 -translate-y-1/2 transition-[translate,color] duration-300 ease-out-expo md:right-4 lg:static lg:col-span-1 lg:translate-y-0 lg:justify-self-end',
            aceso ? 'text-azul-claro lg:translate-x-1.5' : 'text-texto-2',
          )}
        />
      </Link>
    </li>
  )
}
