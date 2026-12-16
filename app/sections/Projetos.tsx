import clsx from 'clsx'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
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
 * Projetos em destaque `#projetos` (rodadas 14, 16, 17 e 18, 14/12). Fundo liso preto com brilho azul
 * estático no topo e cabeçalho centralizado no container. Os 6 destaques de `projetos.ts` numa
 * faixa de borda a borda da tela (fora do container), em linhas de 3, gap de 8px, raio 16.
 * Estrutura e movimento inspirados em valkeer.com (nada copiado):
 * - Card (rodada 46, `capaHome` no `projetos.ts`): fundo #14161A e a moldura de navegador simples
 *   (3 pontos) igual para todos, ocupando o card inteiro. Sites: a captura do hero (`hero-600/1200`,
 *   avif e webp, `object-top`), como antes da rodada 41; o bento fica só na /projetos e nos og.
 *   Apps: a capa da /projetos (mão com o celular e telas reais no fundo), ancorada no pé para a
 *   manga sair pela borda de baixo. Lazy menos no 1º card. (Rodadas 41–45: a `capa-card.webp` em
 *   todos, sem moldura; antes da 41, a TelaExplodida nos apps.)
 *   Rodada 17: em repouso, só a captura. No ativo (hover/foco), nome, tipo e até 3 tags entram
 *   alinhados à esquerda sobre o pé da captura, com um fade curto (#14161A → transparente, ~30%):
 *   fade + subida de 12px, 0.4s. No mobile ficam sempre visíveis. Sem resumo nem botão. O card
 *   inteiro é o link ("Ver projeto: nome").
 * - Altura (rodada 19, 12% acima da rodada 18): a linha tem `clamp(336px, 28vw + 22px, 515px)`
 *   (380 em 1280, 425 em 1440, 515 em 1920); empilhados no mobile, a área do card é 4:3.
 * - Desktop (≥ 1024px): em repouso os 3 cards da linha têm a mesma largura (flex 1). No hover
 *   (mouse) ou no foco (teclado), o card ativo estica (flex-grow 2.2) e os vizinhos encolhem, 0.6s
 *   power3.out (GSAP); a capa do ativo vai a 1.03 (CSS).
 * - Entrada em pontos (rodada 5): cada captura acende a partir de uma grade de pontos (máscara
 *   radial, só CSS); o IntersectionObserver põe `data-visto` e depois `data-revelado`.
 * - Mobile/tablet (< 1024px): cards empilhados em largura total, sem expansão, texto sempre visível.
 * - Movimento reduzido: a expansão e as informações aparecem sem animação; sem zoom nem pontos.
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
          <h2 id="projetos-titulo" className="mt-4 h2-secao lg:mt-6">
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
            className="flex flex-col gap-2 lg:h-[clamp(336px,calc(28vw+22px),515px)] lg:flex-row"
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
  const capa = p.capaHome!
  const carregar = indice === 0 ? 'eager' : 'lazy'
  // Rodada 17: informações só no ativo (hover/foco; sempre no mobile). Nome, tipo e até 3 tags,
  // alinhados à esquerda sobre o pé da captura, com um fade curto (#14161A → transparente) que
  // entra junto. Sem resumo nem botão.
  const legenda = (
    <span className="card-info pointer-events-none absolute inset-x-0 bottom-0 block">
      <span aria-hidden className="card-fade absolute inset-x-0 bottom-0" />
      <span className="card-texto relative block px-[clamp(16px,1.6vw,24px)] pb-[clamp(16px,1.6vw,24px)] text-left">
        <h3 className="card-nome truncate text-[clamp(1.25rem,1.9vw,1.75rem)] leading-tight font-semibold text-branco">
          {p.nome}
        </h3>
        <span className="card-nome mt-1 block truncate text-[clamp(0.875rem,1.1vw,1rem)] text-branco/80">
          {p.tipo}
        </span>
        {/* Até 3 tags numa linha; a que não cabe vai inteira para a 2ª linha, escondida. */}
        <span className="mt-3 flex h-7 flex-wrap gap-1.5 overflow-hidden">
          {p.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className="inline-flex h-7 shrink-0 items-center rounded-full border border-branco/18 bg-preto/60 px-2.5 text-xs text-branco"
            >
              {s}
            </span>
          ))}
        </span>
      </span>
    </span>
  )

  return (
    <Link
      to={`/projetos/${p.slug}`}
      aria-label={`${t.verProjeto}: ${p.nome}`}
      data-cursor="ver projeto"
      className="card-projeto flex w-full min-w-0 flex-col overflow-clip rounded-2xl bg-[#14161A] outline-offset-2 focus-visible:outline-2 focus-visible:outline-azul"
      style={{ '--i': indice } as CSSProperties}
    >
      {/* Moldura igual para todos (rodada 17; de volta na 46): borda escura com padding, barra de
          navegador com 3 pontos e a área da capa (4:3 empilhado; no desktop, a altura da linha). */}
      <span className="block aspect-4/3 p-3 pb-0 lg:aspect-auto lg:min-h-0 lg:flex-1">
        <span className="capa-pontos flex size-full flex-col overflow-clip rounded-t-[10px] bg-[#1B1E24]">
          <span aria-hidden className="flex h-7 shrink-0 items-center gap-1.5 px-3">
            <span className="size-2 rounded-full bg-branco/20" />
            <span className="size-2 rounded-full bg-branco/20" />
            <span className="size-2 rounded-full bg-branco/20" />
          </span>
          <span className="relative block min-h-0 flex-1 overflow-clip bg-preto">
            {capa.tipo === 'hero' ? (
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${capa.base}-600.avif 600w, ${capa.base}-1200.avif 1200w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
                <img
                  src={`${capa.base}-600.webp`}
                  srcSet={`${capa.base}-600.webp 600w, ${capa.base}-1200.webp 1200w`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt=""
                  width={600}
                  height={375}
                  loading={carregar}
                  decoding="async"
                  className="card-captura absolute inset-0 size-full object-cover object-top"
                />
              </picture>
            ) : (
              // App (rodada 45): a capa da /projetos ancorada no pé (a manga sai pela borda de
              // baixo também no card expandido, bem mais largo que 4:3).
              <img
                src={`${capa.base}-640.webp`}
                srcSet={`${capa.base}-640.webp 640w, ${capa.base}.webp 1280w`}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt=""
                width={1280}
                height={960}
                loading={carregar}
                decoding="async"
                className="card-captura absolute inset-0 size-full object-cover object-bottom"
              />
            )}
            {legenda}
          </span>
        </span>
      </span>
    </Link>
  )
}
