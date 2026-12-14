import clsx from 'clsx'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { TelaExplodida } from '~/components/projeto/TelaExplodida'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { corDoCard } from '~/content/cores'
import { destaques, type Projeto } from '~/content/projetos'
import { gsap, MQ, useGSAP } from '~/lib/gsap'
import { VIRADA } from '~/lib/viradas'

const POR_LINHA = 3
const ESTICA = 2.2 // flex-grow do card ativo (os vizinhos ficam em 1)
const LINHAS = Array.from({ length: Math.ceil(destaques.length / POR_LINHA) }, (_, i) =>
  destaques.slice(i * POR_LINHA, i * POR_LINHA + POR_LINHA),
)

/**
 * Projetos em destaque `#projetos` (rodadas 14–15, 14/12). Fundo liso preto com brilho azul
 * estático no topo e cabeçalho centralizado no container. Os 6 destaques de `projetos.ts` numa
 * faixa de borda a borda da tela (fora do container), em linhas de 3, gap de 8px, raio 16.
 * Estrutura e movimento inspirados em valkeer.com (nada copiado):
 * - Card (rodada 15): fundo sólido na cor do projeto (`cores.ts`) e a captura num notebook simples
 *   (tampa escura com raio 12 e base fina), centralizado, em 85% da largura, encostado no pé do
 *   card. Nome e tipo centralizados no pé da tela do notebook, sobre um fade curto da cor do
 *   próprio card (não preto) e um text-shadow leve. Sem tags, resumo nem botão. O card inteiro é o
 *   link, com aria-label "Ver projeto: nome". Apps (sem captura de site): TelaExplodida no meio e o
 *   texto no pé, sobre a cor do card.
 * - Desktop (≥ 1024px): em repouso os 3 cards da linha têm a mesma largura (flex 1). No hover
 *   (mouse) ou no foco (teclado), o card ativo estica (flex-grow 2.2) e os vizinhos encolhem, 0.6s
 *   power3.out (GSAP); no ativo, o notebook sobe 8px e a captura vai a 1.03 (CSS).
 * - Entrada em pontos (rodada 5): cada captura acende a partir de uma grade de pontos (máscara
 *   radial, só CSS); o IntersectionObserver põe `data-visto` e depois `data-revelado`.
 * - Mobile/tablet (< 1024px): cards empilhados em largura total, sem expansão, texto sempre visível.
 * - Movimento reduzido: sem expansão animada (troca seca), sem subida, sem zoom e sem pontos.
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
            className="flex flex-col gap-2 lg:h-[calc((100vw-32px)/3*0.75)] lg:flex-row"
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
  const cor = corDoCard(p.slug)
  const texto = (
    <>
      <h3 className="card-nome truncate text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight font-semibold text-branco">
        {p.nome}
      </h3>
      <p className="card-nome mt-1 truncate text-[clamp(0.875rem,1.1vw,1rem)] text-branco/80">
        {p.tipo}
      </p>
    </>
  )

  return (
    <Link
      to={`/projetos/${p.slug}`}
      aria-label={`${t.verProjeto}: ${p.nome}`}
      data-cursor="ver projeto"
      className="card-projeto relative flex w-full min-w-0 flex-col items-center overflow-clip rounded-2xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-azul max-lg:h-[calc((100vw-16px)*0.72)]"
      style={{ '--i': indice, '--cor': cor, backgroundColor: cor } as CSSProperties}
    >
      {app ? (
        // App: sem captura de site; a TelaExplodida no meio e o texto no pé, sobre a cor do card.
        <>
          <span
            className="capa-pontos fundo-pontos grid w-full flex-1 place-items-center"
            data-theme="escuro"
            style={{ ['--ponto' as string]: 'rgb(0 0 0 / 0.16)' }}
          >
            <TelaExplodida projeto={p} className="w-24 lg:w-28" />
          </span>
          <span className="block w-full px-5 pb-6 text-center">{texto}</span>
        </>
      ) : (
        // Notebook: tampa escura (raio 12) com a tela 16:10 e uma base fina, centralizado, em 85%
        // da largura e encostado no pé do card (que corta o que passar).
        <span className="card-notebook mt-auto block">
          <span className="block rounded-t-[12px] rounded-b-[4px] bg-[#0A0B0D] p-[clamp(6px,0.6vw,10px)] pb-[clamp(4px,0.4vw,6px)]">
            <span className="capa-pontos relative block aspect-16/10 overflow-clip rounded-[5px] bg-preto">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${base}-600.avif 600w, ${base}-1200.avif 1200w`}
                  sizes="(min-width: 1024px) 48vw, 85vw"
                />
                <img
                  src={`${base}-600.webp`}
                  srcSet={`${base}-600.webp 600w, ${base}-1200.webp 1200w`}
                  sizes="(min-width: 1024px) 48vw, 85vw"
                  alt=""
                  width={600}
                  height={375}
                  loading="lazy"
                  decoding="async"
                  className="card-captura absolute inset-0 size-full object-cover object-top"
                />
              </picture>
              {/* Fade só no pé da tela, da cor do próprio card para transparente. */}
              <span aria-hidden className="card-fade absolute inset-x-0 bottom-0" />
              <span className="absolute inset-x-0 bottom-0 px-4 pb-[clamp(12px,1.4vw,22px)] text-center">
                {texto}
              </span>
            </span>
          </span>
          {/* Base fina do notebook. */}
          <span
            aria-hidden
            className="mx-[-4%] block h-[clamp(8px,0.7vw,12px)] rounded-b-[10px] bg-[#1F232B]"
          />
        </span>
      )}
    </Link>
  )
}
