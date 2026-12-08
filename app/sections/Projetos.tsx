import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, type Projeto } from '~/content/projetos'
import { gsap, MQ } from '~/lib/gsap'

const N = destaques.length
const nn = (n: number) => String(n).padStart(2, '0')
const H_PAINEL = 92 // px que o painel ocupa abaixo do nome (resumo + linha de tags)

/**
 * Projetos em destaque `#projetos` (rodada 5, 08/12). Fundo liso preto com brilho azul estático no
 * topo, cabeçalho centralizado e os 6 destaques de `projetos.ts` numa grade 3×2 (2 colunas no
 * tablet; carrossel com scroll-snap e contador no mobile).
 * - Card cheio 16:10, raio 20: hero do site (`npm run heros`) ou TelaExplodida sobre a cor do app;
 *   número "01" em contorno branco 40% no canto superior esquerdo; nome e "Tipo · Categoria" no pé
 *   sobre degradê.
 * - Entrada em pontos: cada capa acende a partir de uma grade de pontos (máscara radial de 12px,
 *   raio por `@property --r`, 0.9s expo, 80ms entre elas). Só CSS: o IntersectionObserver põe
 *   `data-visto` e, quando a última termina, `data-revelado` (tira a máscara).
 * - Hover/foco (ponteiro fino): inclinação 3D até 5° (perspective 1000px, quickTo; o card é medido
 *   no pointerenter), brilho seguindo o cursor (--mx/--my), imagem 1.05, painel sobe do pé (resumo,
 *   até 3 tags e a pílula "Ver projeto ↗"), outros cards a 55%.
 * - Mobile: o card do centro do carrossel fica com o painel aberto; os vizinhos a 55%.
 * - Movimento reduzido: sem pontos nem inclinação; o painel aparece no foco.
 */
export function Projetos() {
  const grade = useRef<HTMLUListElement>(null)
  const [centro, setCentro] = useState(0)

  // Entrada: uma vez, quando a grade chega na tela.
  useEffect(() => {
    const el = grade.current
    if (!el) return
    let fim = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        // Última capa termina em 0.9s + 5 × 80ms; depois a máscara sai (nada de máscara parada).
        fim = window.setTimeout(() => el.setAttribute('data-revelado', ''), 1500)
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(fim)
    }
  }, [])

  // Carrossel do mobile: o card mais visível vira o do centro (contador, painel e opacidade).
  useEffect(() => {
    const el = grade.current
    if (!el) return
    const cards = [...el.querySelectorAll<HTMLElement>('[data-card]')]
    const mq = window.matchMedia('(max-width: 767.98px)')
    let io: IntersectionObserver | null = null
    const marcar = (i: number) => {
      cards.forEach((c, k) => c.toggleAttribute('data-centro', k === i))
      setCentro(i)
    }
    const ligar = () => {
      io?.disconnect()
      io = null
      cards.forEach((c) => c.removeAttribute('data-centro'))
      if (!mq.matches) return
      marcar(0)
      io = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas)
            if (e.isIntersecting) marcar(cards.indexOf(e.target as HTMLElement))
        },
        { root: el, threshold: 0.6 },
      )
      cards.forEach((c) => io!.observe(c))
    }
    ligar()
    mq.addEventListener('change', ligar)
    return () => {
      mq.removeEventListener('change', ligar)
      io?.disconnect()
    }
  }, [])

  return (
    <section
      id="projetos"
      data-theme="escuro"
      aria-labelledby="projetos-titulo"
      className="relative overflow-clip bg-fundo text-texto"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(50%_70%_at_50%_0%,rgb(43_89_255/0.08),transparent)]"
      />
      <div className="relative container-site py-[clamp(72px,8vw,128px)]">
        <header className="mx-auto flex max-w-[60rem] flex-col items-center text-center">
          <SectionLabel rotulo={t.rotulo} />
          <h2 id="projetos-titulo" className="mt-6 h2-secao">
            {t.h2}
          </h2>
          <p className="mt-6 body max-w-[52ch] text-nevoa">{t.intro}</p>
        </header>

        <ul
          ref={grade}
          className="grade-projetos sem-barra [margin-inline:calc(var(--gutter)*-1)] mt-[clamp(48px,5vw,80px)] flex snap-x snap-mandatory [scroll-padding-inline:var(--gutter)] gap-4 overflow-x-auto px-(--gutter) md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
        >
          {destaques.map((p, i) => (
            <li key={p.slug} className="w-[84vw] shrink-0 snap-center md:w-auto">
              <Card projeto={p} indice={i} />
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[15px] text-texto-2 tabular-nums md:hidden">
          {nn(centro + 1)} / {nn(N)}
        </p>

        <div className="mt-[clamp(40px,5vw,72px)] flex justify-center">
          <Button href="/projetos" variant="secondary">
            {t.verTodos}
          </Button>
        </div>
      </div>
    </section>
  )
}

type Inclina = { x: gsap.QuickToFunc; y: gsap.QuickToFunc; caixa: DOMRect }

function Card({ projeto: p, indice }: { projeto: Projeto; indice: number }) {
  const base = `/images/projetos/${p.slug}/hero`
  const app = p.tipo === 'App'
  const tilt = useRef<HTMLSpanElement>(null)
  const inclina = useRef<Inclina | null>(null)

  // Inclinação 3D + brilho: só ponteiro fino e com movimento; o card é medido no pointerenter.
  const entrar = (e: PointerEvent) => {
    const el = tilt.current
    if (!el || e.pointerType !== 'mouse' || window.matchMedia(MQ.reduce).matches) return
    inclina.current ??= {
      x: gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' }),
      caixa: el.getBoundingClientRect(),
    }
    inclina.current.caixa = el.getBoundingClientRect()
  }
  const mover = (e: PointerEvent) => {
    const i = inclina.current
    const el = tilt.current
    if (!i || !el || e.pointerType !== 'mouse') return
    const nx = (e.clientX - i.caixa.left) / i.caixa.width
    const ny = (e.clientY - i.caixa.top) / i.caixa.height
    i.y((nx - 0.5) * 10)
    i.x((0.5 - ny) * 10)
    el.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`)
  }
  const sair = () => {
    inclina.current?.x(0)
    inclina.current?.y(0)
  }

  return (
    <Link
      to={`/projetos/${p.slug}`}
      data-card
      onPointerEnter={entrar}
      onPointerMove={mover}
      onPointerLeave={sair}
      className="card-projeto group block rounded-[20px] outline-offset-4 [perspective:1000px]"
      style={{ '--i': indice, '--h-painel': `${H_PAINEL}px` } as CSSProperties}
    >
      <span ref={tilt} className="block rounded-[20px] will-change-transform">
        <span className="capa-pontos relative block aspect-16/10 overflow-clip rounded-[20px] bg-grafite">
          <span className="capa-zoom absolute inset-0 block">
            {app ? (
              <span
                className="fundo-pontos absolute inset-0 grid place-items-center pb-[10%]"
                style={{
                  backgroundColor: p.cor ?? '#121419',
                  ['--ponto' as string]: 'rgb(0 0 0 / 0.16)',
                }}
              >
                <TelaExplodida projeto={p} className="w-[19%]" />
              </span>
            ) : (
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${base}-600.avif 600w, ${base}-1200.avif 1200w`}
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 84vw"
                />
                <img
                  src={`${base}-600.webp`}
                  srcSet={`${base}-600.webp 600w, ${base}-1200.webp 1200w`}
                  sizes="(min-width: 1024px) 31vw, (min-width: 768px) 48vw, 84vw"
                  alt=""
                  width={600}
                  height={375}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top"
                />
              </picture>
            )}
          </span>
          <span aria-hidden className="card-brilho pointer-events-none absolute inset-0" />
          <span
            aria-hidden
            className="card-numero absolute top-4 left-5 font-display text-[clamp(2.75rem,4.4vw,4.5rem)] leading-none font-extrabold [font-stretch:62%]"
          >
            {nn(indice + 1)}
          </span>
          {/* Degradê do pé (transparente → 70%), mais alto para o painel. */}
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-preto/75 via-preto/45 via-40% to-transparent"
          />
          <span className="card-painel absolute inset-x-0 bottom-0 p-5 md:p-6">
            <h3 className="truncate text-[clamp(1.125rem,1.5vw,1.375rem)] leading-tight font-semibold text-branco">
              {p.nome}
            </h3>
            <span className="mt-1 block truncate text-sm text-branco/75">
              {p.tipo} · {p.categoria}
            </span>
            {/* Painel: fica abaixo do pé até o hover/foco (ou o card do centro no mobile). */}
            <span className="card-painel-conteudo block" style={{ height: H_PAINEL }}>
              <span className="mt-3 block truncate text-sm text-branco/85">{p.resumo}</span>
              <span className="mt-3 flex items-center justify-between gap-3">
                <span className="flex min-w-0 gap-1.5 overflow-hidden">
                  {p.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="inline-flex h-7 shrink-0 items-center rounded-full border border-branco/15 bg-branco/10 px-2.5 text-xs text-branco"
                    >
                      {s}
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-azul px-3.5 text-sm font-medium text-branco"
                >
                  {t.verProjeto}
                  <ArrowUpRight className="size-4" />
                </span>
              </span>
            </span>
          </span>
        </span>
      </span>
    </Link>
  )
}
