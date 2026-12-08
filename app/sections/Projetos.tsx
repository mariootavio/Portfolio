import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, type Projeto } from '~/content/projetos'

/**
 * Projetos em destaque `#projetos` (08/12, substitui a pilha de cartas, que escondia as capas).
 * Fundo liso preto com um brilho azul estático no topo; cabeçalho centralizado; grade em mosaico
 * com os destaques de `projetos.ts` (`destaque` 1–6):
 * - ≥ 1024px: 1 e 2 grandes (6 colunas, capa 16:10), 3 a 6 menores (3 colunas, capa 4:5);
 * - 768–1023px: 2 colunas, todas 16:10;
 * - < 768px: os 2 grandes em 1 coluna, os 4 menores em 2 colunas (4:5).
 * Card inteiro é link. Hover/foco: capa aproxima (1.04, 0.8s expo), pílula "Ver projeto ↗" no
 * centro e os outros cards a 60%. Entrada: cada capa revela de baixo para cima (clip-path, 1s expo,
 * 80ms entre elas). Tudo em CSS (`index.css`); o IntersectionObserver só põe `data-visto` uma vez.
 * Movimento reduzido: sem revelar nem aproximar.
 */
export function Projetos() {
  const grade = useRef<HTMLUListElement>(null)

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

  return (
    <section
      id="projetos"
      data-theme="escuro"
      aria-labelledby="projetos-titulo"
      className="relative z-10 -mt-12 overflow-clip rounded-t-section bg-fundo text-texto"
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
          className="grade-projetos mt-[clamp(48px,5vw,80px)] grid grid-cols-2 gap-x-4 gap-y-10 md:gap-6 md:gap-y-12 lg:grid-cols-12"
        >
          {destaques.map((p, i) => (
            <li
              key={p.slug}
              className={i < 2 ? 'col-span-2 md:col-span-1 lg:col-span-6' : 'lg:col-span-3'}
            >
              <Card projeto={p} grande={i < 2} indice={i} />
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(48px,5vw,72px)] flex justify-center">
          <Button href="/projetos" variant="secondary">
            {t.verTodos}
          </Button>
        </div>
      </div>
    </section>
  )
}

function Card({
  projeto: p,
  grande,
  indice,
}: {
  projeto: Projeto
  grande: boolean
  indice: number
}) {
  const base = `/images/projetos/${p.slug}/capa`
  const app = p.tipo === 'App'
  return (
    <Link
      to={`/projetos/${p.slug}`}
      className="card-projeto group block rounded-[20px] outline-offset-4"
      style={{ '--i': indice } as CSSProperties}
    >
      <span
        className={clsx(
          'capa-revela relative block overflow-clip rounded-[20px] bg-grafite',
          grande ? 'aspect-16/10' : 'aspect-4/5 md:aspect-16/10 lg:aspect-4/5',
        )}
      >
        <span className="capa-zoom absolute inset-0 block">
          {app ? (
            <span
              className="fundo-pontos absolute inset-0 grid place-items-center pt-[8%]"
              style={{
                backgroundColor: p.cor ?? '#121419',
                ['--ponto' as string]: 'rgb(0 0 0 / 0.16)',
              }}
            >
              <TelaExplodida
                projeto={p}
                className={grande ? 'w-[20%]' : 'w-[34%] md:w-[20%] lg:w-[34%]'}
              />
            </span>
          ) : grande ? (
            <picture>
              <source
                type="image/avif"
                srcSet={`${base}-640.avif 640w, ${base}-1280.avif 1280w`}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <img
                src={`${base}-640.webp`}
                srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt=""
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
              />
            </picture>
          ) : (
            <picture>
              {/* No tablet os menores ficam 16:10: usa a capa larga. */}
              <source
                type="image/avif"
                media="(min-width: 768px) and (max-width: 1023.98px)"
                srcSet={`${base}-640.avif 640w, ${base}-1280.avif 1280w`}
                sizes="50vw"
              />
              <source
                type="image/avif"
                srcSet={`${base}-480.avif 480w, ${base}-960.avif 960w`}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
              <img
                src={`${base}-480.webp`}
                srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w`}
                sizes="(min-width: 1024px) 25vw, 50vw"
                alt=""
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
              />
            </picture>
          )}
        </span>
        <span
          aria-hidden
          className="capa-pilula absolute inset-0 m-auto inline-flex h-11 w-max items-center gap-1.5 rounded-full bg-azul px-5 text-[0.9375rem] font-medium text-branco"
        >
          {t.verProjeto}
          <ArrowUpRight className="size-4" />
        </span>
      </span>
      <span
        className={clsx(
          'mt-4 flex min-w-0 gap-x-4 gap-y-1',
          grande
            ? 'items-baseline justify-between'
            : 'flex-col md:flex-row md:items-baseline md:justify-between',
        )}
      >
        <span className="truncate text-[clamp(1.125rem,1.5vw,1.375rem)] leading-tight font-semibold">
          {p.nome}
        </span>
        <span className="truncate text-sm text-nevoa">
          {p.tipo} · {p.categoria}
        </span>
      </span>
    </Link>
  )
}
