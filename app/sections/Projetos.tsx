import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, type Projeto } from '~/content/projetos'
import { gsap, MQ, useGSAP } from '~/lib/gsap'
import { VIRADA } from '~/lib/viradas'

const POR_LINHA = 3
const ESTICA = 2.2 // flex-grow do card ativo (os vizinhos ficam em 1)
const LINHAS = Array.from({ length: Math.ceil(destaques.length / POR_LINHA) }, (_, i) =>
  destaques.slice(i * POR_LINHA, i * POR_LINHA + POR_LINHA),
)

/**
 * Projetos em destaque `#projetos` (rodada 14, 14/12). Fundo liso preto com brilho azul estático no
 * topo e cabeçalho centralizado no container. Os 6 destaques de `projetos.ts` numa faixa de borda a
 * borda da tela (fora do container), em linhas de 3, gap de 8px, cards com raio 16.
 * Estrutura e movimento inspirados em valkeer.com (nada copiado):
 * - Desktop (≥ 1024px): em repouso os 3 cards da linha têm a mesma largura (flex 1). No hover
 *   (mouse) ou no foco (teclado), o card ativo estica (flex-grow 2.2) e os vizinhos encolhem, 0.6s
 *   power3.out (GSAP). A captura fica em `object-fit: cover` + `object-position: top`.
 * - Card: fundo sólido #14161A, a captura numa moldura de navegador simples (os apps, na cor do
 *   app com a TelaExplodida, sem barra de navegador) e o texto fora da imagem, numa faixa sólida
 *   #0A0B0D no rodapé: título, tipo · categoria e até 3 tags; no ativo, também o resumo e "Ver
 *   projeto". Nada de degradê sobre a captura.
 * - Entrada em pontos (rodada 5): cada captura acende a partir de uma grade de pontos (máscara
 *   radial, só CSS); o IntersectionObserver põe `data-visto` e depois `data-revelado`.
 * - Mobile/tablet (< 1024px): cards empilhados em largura total, sem expansão, faixa completa.
 * - Movimento reduzido: a expansão acontece sem animação; sem pontos na entrada.
 */
export function Projetos({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  const faixa = useRef<HTMLDivElement>(null)

  // Entrada: uma vez, quando a faixa chega na tela.
  useEffect(() => {
    const el = faixa.current
    if (!el) return
    let fim = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        // Última captura termina em 0.9s + 5 × 80ms; depois a máscara sai.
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

  // Expansão: por linha (o item que estica é o <li data-card>). Mouse (pointerenter) e teclado
  // (focusin) ativam; sair da linha (mouse) ou
  // o foco sair dela solta. Só no desktop; abaixo de 1024px os cards ficam empilhados.
  useGSAP(
    () => {
      const mq = window.matchMedia('(min-width: 1024px)')
      const reduz = window.matchMedia(MQ.reduce)
      const linhas = [...faixa.current!.querySelectorAll<HTMLElement>('[data-linha-projetos]')]
      const limpar: (() => void)[] = []

      for (const linha of linhas) {
        const cards = [...linha.querySelectorAll<HTMLElement>('[data-card]')]
        const aplicar = (ativo: number) => {
          cards.forEach((c, k) => c.toggleAttribute('data-ativo', k === ativo))
          if (!mq.matches) return
          gsap.to(cards, {
            flexGrow: (k: number) => (k === ativo ? ESTICA : 1),
            duration: reduz.matches ? 0 : 0.6,
            ease: 'power3.out',
            overwrite: true,
          })
        }
        const entrar = cards.map((_, i) => (e: PointerEvent) => {
          if (e.pointerType === 'mouse') aplicar(i)
        })
        const focar = cards.map((_, i) => () => aplicar(i))
        const sairMouse = () => {
          if (!linha.contains(document.activeElement)) aplicar(-1)
        }
        const sairFoco = (e: FocusEvent) => {
          if (!linha.contains(e.relatedTarget as Node | null)) aplicar(-1)
        }
        cards.forEach((c, i) => {
          c.addEventListener('pointerenter', entrar[i])
          c.addEventListener('focusin', focar[i])
        })
        linha.addEventListener('pointerleave', sairMouse)
        linha.addEventListener('focusout', sairFoco)
        limpar.push(() => {
          cards.forEach((c, i) => {
            c.removeEventListener('pointerenter', entrar[i])
            c.removeEventListener('focusin', focar[i])
          })
          linha.removeEventListener('pointerleave', sairMouse)
          linha.removeEventListener('focusout', sairFoco)
        })
      }

      // Mudou de faixa de largura: volta tudo ao repouso (no mobile não há flex-grow inline).
      const reset = () =>
        linhas.forEach((l) =>
          l.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => {
            c.removeAttribute('data-ativo')
            gsap.set(c, { clearProps: 'flexGrow' })
          }),
        )
      mq.addEventListener('change', reset)
      return () => {
        mq.removeEventListener('change', reset)
        limpar.forEach((f) => f())
      }
    },
    { scope: raiz },
  )

  return (
    <section
      ref={raiz}
      id="projetos"
      data-theme="escuro"
      data-tema="escuro"
      aria-labelledby="projetos-titulo"
      className={clsx(virada && VIRADA, 'relative overflow-clip bg-fundo text-texto')}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(50%_70%_at_50%_0%,rgb(43_89_255/0.08),transparent)]"
      />
      <div className="relative container-site pt-[clamp(72px,8vw,128px)]">
        <header className="mx-auto flex max-w-[60rem] flex-col items-center text-center">
          <SectionLabel rotulo={t.rotulo} />
          <h2 id="projetos-titulo" className="mt-6 h2-secao">
            {t.h2}
          </h2>
          <p className="mt-6 body max-w-[52ch] text-nevoa">{t.intro}</p>
        </header>
      </div>

      {/* Faixa de borda a borda (fora do container): 8px nas laterais e entre os cards. */}
      <div
        ref={faixa}
        className="grade-projetos relative mt-[clamp(48px,5vw,80px)] flex flex-col gap-2 px-2"
      >
        {LINHAS.map((linha, l) => (
          <ul
            key={l}
            data-linha-projetos
            className="flex flex-col gap-2 lg:h-[clamp(440px,36vw,640px)] lg:flex-row"
          >
            {linha.map((p, i) => (
              <li key={p.slug} data-card className="flex min-w-0 lg:flex-[1_1_0%]">
                <Card projeto={p} indice={l * POR_LINHA + i} />
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="relative container-site pt-[clamp(40px,5vw,72px)] pb-[clamp(72px,8vw,128px)]">
        <div className="flex justify-center">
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
      className="card-projeto flex w-full min-w-0 flex-col overflow-clip rounded-2xl bg-[#14161A] outline-offset-2 focus-visible:outline-2 focus-visible:outline-azul"
      style={{ '--i': indice } as CSSProperties}
    >
      {/* Moldura da captura: 16:11 empilhado; no desktop ocupa o que sobra acima da faixa. */}
      <span className="block aspect-16/11 p-3 pb-0 lg:aspect-auto lg:min-h-0 lg:flex-1">
        {app ? (
          <span
            className="capa-pontos fundo-pontos grid size-full place-items-center overflow-clip rounded-t-[10px]"
            data-theme="escuro"
            style={{
              backgroundColor: p.cor ?? '#121419',
              ['--ponto' as string]: 'rgb(0 0 0 / 0.16)',
            }}
          >
            <TelaExplodida projeto={p} className="w-24 lg:w-28" />
          </span>
        ) : (
          <span className="capa-pontos flex size-full flex-col overflow-clip rounded-t-[10px] bg-[#1B1E24]">
            {/* Barra de navegador simples: 3 pontos. */}
            <span aria-hidden className="flex h-7 shrink-0 items-center gap-1.5 px-3">
              <span className="size-2 rounded-full bg-branco/20" />
              <span className="size-2 rounded-full bg-branco/20" />
              <span className="size-2 rounded-full bg-branco/20" />
            </span>
            <span className="relative block min-h-0 flex-1 bg-preto">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${base}-600.avif 600w, ${base}-1200.avif 1200w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
                <img
                  src={`${base}-600.webp`}
                  srcSet={`${base}-600.webp 600w, ${base}-1200.webp 1200w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt=""
                  width={600}
                  height={375}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full object-cover object-top"
                />
              </picture>
            </span>
          </span>
        )}
      </span>

      {/* Faixa de texto: sólida, fora da imagem. */}
      <span className="block shrink-0 bg-preto p-5 lg:p-6">
        <h3 className="truncate text-[clamp(1.125rem,1.4vw,1.375rem)] leading-tight font-semibold text-gelo">
          {p.nome}
        </h3>
        <span className="mt-1 block truncate text-sm text-nevoa">
          {p.tipo} · {p.categoria}
        </span>
        {/* Até 3 tags numa linha; a que não cabe vai inteira para a 2ª linha, escondida. */}
        <span className="mt-3 flex h-7 flex-wrap gap-1.5 overflow-hidden">
          {p.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className="inline-flex h-7 shrink-0 items-center rounded-full border border-branco/15 px-2.5 text-xs text-gelo"
            >
              {s}
            </span>
          ))}
        </span>
        {/* Só no ativo (desktop); sempre aberto abaixo de 1024px. */}
        <span className="card-extra">
          <span className="block min-h-0 overflow-hidden">
            <span className="mt-4 line-clamp-2 text-sm text-gelo">{p.resumo}</span>
            <span
              aria-hidden
              className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-azul px-3.5 text-sm font-medium text-branco"
            >
              {t.verProjeto}
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </span>
      </span>
    </Link>
  )
}
