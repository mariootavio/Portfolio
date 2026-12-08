import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, type Projeto } from '~/content/projetos'

const N = destaques.length
const nn = (n: number) => String(n).padStart(2, '0')

/**
 * Projetos em destaque `#projetos` (rodada 4, 08/12). Fundo liso preto com brilho azul estático no
 * topo, cabeçalho centralizado e os destaques de `projetos.ts` (`destaque` 1–9) numa grade 3×3 de
 * cards iguais (2 colunas no tablet). No mobile, carrossel horizontal nativo com scroll-snap (card
 * 84vw) e o contador `01 / 09`.
 * - Card cheio 16:10, raio 20: o hero do site (recorte da primeira dobra, `npm run heros`) ou a
 *   TelaExplodida sobre a cor do app; nome e "Tipo · Categoria" por cima, no canto inferior
 *   esquerdo, sobre um degradê preto.
 * - Hover/foco, entrada (linha por linha) e o card do centro no carrossel: CSS em `index.css`. Os
 *   IntersectionObservers só põem atributos (`data-visto` uma vez; `data-centro` quando muda).
 */
export function Projetos() {
  const grade = useRef<HTMLUListElement>(null)
  const [centro, setCentro] = useState(0)

  // Entrada: uma vez, quando a grade chega na tela.
  useEffect(() => {
    const el = grade.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Carrossel do mobile: o card mais visível vira o do centro (contador e opacidade).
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

function Card({ projeto: p, indice }: { projeto: Projeto; indice: number }) {
  const base = `/images/projetos/${p.slug}/hero`
  const app = p.tipo === 'App'
  return (
    <Link
      to={`/projetos/${p.slug}`}
      data-card
      className="card-projeto group block rounded-[20px] outline-offset-4"
      style={
        {
          '--i': indice,
          '--l2': Math.floor(indice / 2),
          '--l3': Math.floor(indice / 3),
        } as CSSProperties
      }
    >
      <span className="capa-revela relative block aspect-16/10 overflow-clip rounded-[20px] bg-grafite">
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
        {/* Degradê do pé (transparente → 70%); clareia no hover. */}
        <span
          aria-hidden
          className="capa-degrade absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-preto/70 via-preto/45 via-35% to-transparent"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
          <span className="min-w-0">
            <h3 className="truncate text-[clamp(1.125rem,1.5vw,1.375rem)] leading-tight font-semibold text-branco">
              {p.nome}
            </h3>
            <span className="mt-1 block truncate text-sm text-branco/75">
              {p.tipo} · {p.categoria}
            </span>
          </span>
          <span
            aria-hidden
            className="capa-pilula inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-azul px-4 text-sm font-medium text-branco"
          >
            {t.verProjeto}
            <ArrowUpRight className="size-4" />
          </span>
        </span>
      </span>
    </Link>
  )
}
