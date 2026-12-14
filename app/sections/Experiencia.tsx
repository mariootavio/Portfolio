import clsx from 'clsx'
import { Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { experiencia } from '~/content/copy'
import { tecnologias } from '~/content/stack'
import { CV } from '~/lib/config'
import { gsap, MQ, ScrollTrigger } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'

type Bloco = {
  ano: string
  /** Rótulo do card (14/12): "Formação" ou "Trabalho". */
  tipo: string
  periodo: string
  cargo: string
  onde: string
  texto: string
  chips: readonly string[]
  formacao?: boolean
  /** A experiência atual: "— hoje" no período e o selo "Atual". */
  atual?: boolean
}

const ano = (periodo: string) => periodo.match(/\d{4}/)?.[0] ?? ''
const extenso = (periodo: string) =>
  periodo
    .split('—')
    .map((p) => ano(p.trim()) || (p.trim() === 'atual' ? experiencia.hoje : p.trim()))
    .join(' — ')
const stackDe = (onde: string) =>
  tecnologias.filter((t) => t.experiencias?.includes(onde as 'Prime2B')).map((t) => t.nome)

/**
 * Tudo do COPY §2.7, em ordem cronológica crescente (o ano gigante só sobe: 2023 → 2023 → 2024 →
 * 2025 → 2026). Chips: os do item (`chips`) ou, sem eles, as tecnologias de `stack.ts` marcadas com
 * a empresa. Rodada 11: as certificações foram para o Sobre; a conclusão mantém o link do CV.
 */
const BLOCOS: Bloco[] = experiencia.itens.map((it) => {
  const formacao = 'formacao' in it && it.formacao
  return {
    ...it,
    periodo: extenso(it.periodo),
    chips: 'chips' in it ? it.chips : stackDe(it.onde),
    formacao,
    atual: 'atual' in it && it.atual,
  }
})
const N = BLOCOS.length
/** Ano gigante contornado ao fundo (teste de 14/12): o ano atual, que é o do último item. */
const ANO_FUNDO = BLOCOS[N - 1].ano
const nn = (n: number) => String(n).padStart(2, '0')
const DIGITOS = '0123456789'.split('')

/** Ano em colunas de dígitos (0–9 empilhados); cada coluna rola até o dígito do ano. */
function Ano({ valor, className }: { valor: string; className?: string }) {
  return (
    <span className={clsx('flex leading-none', className)}>
      {valor.split('').map((d, i) => (
        <span key={i} className="block h-[1em] overflow-clip">
          <span
            data-coluna={i}
            className="flex flex-col"
            style={{ transform: `translateY(${-Number(d) * 10}%)` }}
          >
            {DIGITOS.map((k) => (
              <span key={k} className="block h-[1em]">
                {k}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

/**
 * Trajetória `#experiencia` (rodada 4, 08/12): sai a linha do tempo (Como eu trabalho já usa uma).
 * - Desktop (≥ 1024px): col 1–5 presas (sticky 96px) com rótulo, H2, o ANO gigante (sempre
 *   preenchido em azul desde a rodada 9; sem contorno nem preenchimento subindo) e
 *   "02 / 04" + período. Col 7–12: os blocos (cargo, empresa, texto, chips); o ativo (mais perto do
 *   meio da tela) a 100% com barra azul de 3px, os outros a 40%. Ao trocar o ativo, cada dígito rola
 *   até o ano dele (0.6s, 0.05s entre dígitos).
 * - O ativo vem de um ScrollTrigger: as posições dos blocos são guardadas no refresh; o onUpdate só
 *   compara números e escreve (atributos e a rolagem dos dígitos quando o índice muda).
 * - Mobile: sem sticky; cada bloco tem o seu ano grande, também preenchido.
 * - Movimento reduzido: o ano troca sem rolar e tudo fica a 100%.
 * - Teste de 14/12: cada etapa é um card branco com rótulo "ano · tipo"; o ativo ganha a borda
 *   esquerda azul e sobe 4px, os outros a 50%. Linha vertical ligando os cards com um ponto azul
 *   em scrub, e o ano atual gigante só em contorno atrás da coluna presa (paralaxe; só desktop).
 *   Movimento reduzido: sem ponto, sem paralaxe, sem subida.
 */
export function Experiencia({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  const [ativo, setAtivo] = useState(0)

  useGSAPOcioso(
    () => {
      const el = raiz.current!
      const lista = el.querySelector<HTMLElement>('[data-trajetoria]')!
      const blocos = [...lista.querySelectorAll<HTMLElement>('[data-bloco]')]
      const fixo = el.querySelector<HTMLElement>('[data-ano-fixo]')!
      const colunas = [...fixo.querySelectorAll<HTMLElement>('[data-coluna]')]
      const marcar = (n: number) =>
        blocos.forEach((b, i) => b.toggleAttribute('data-ativo', i === n))
      const rolar = (n: number, animar: boolean) => {
        const alvo = BLOCOS[n].ano
        colunas.forEach((c) => {
          const i = Number(c.dataset.coluna)
          const y = -Number(alvo[i]) * 10
          if (animar)
            gsap.to(c, {
              yPercent: y,
              y: 0,
              duration: 0.6,
              ease: 'expo.out',
              delay: i * 0.05,
              overwrite: true,
            })
          else gsap.set(c, { yPercent: y, y: 0 })
        })
      }

      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const reduzido = window.matchMedia(MQ.reduce).matches
        lista.setAttribute('data-ativa', '')
        // Limpa o translate inline do HTML estático: o GSAP passa a controlar por yPercent.
        colunas.forEach((c) => (c.style.transform = ''))
        rolar(0, false)
        marcar(0)

        let pos: { topo: number; fim: number }[] = []
        let meio = 0
        let atual = 0
        const medir = () => {
          const y = window.scrollY
          meio = window.innerHeight / 2
          pos = blocos.map((b) => {
            const r = b.getBoundingClientRect()
            return { topo: r.top + y, fim: r.bottom + y }
          })
        }
        const st = ScrollTrigger.create({
          trigger: lista,
          start: 'top bottom',
          end: 'bottom top',
          onRefresh: medir,
          onUpdate: (self) => {
            const c = self.scroll() + meio
            let n = 0
            let menor = Infinity
            pos.forEach((p, i) => {
              const d = Math.abs((p.topo + p.fim) / 2 - c)
              if (d < menor) {
                menor = d
                n = i
              }
            })
            if (n !== atual) {
              atual = n
              marcar(n)
              rolar(n, !reduzido)
              setAtivo(n)
            }
          },
        })
        medir()
        return () => {
          st.kill()
          lista.removeAttribute('data-ativa')
          blocos.forEach((b) => b.removeAttribute('data-ativo'))
        }
      })

      // Teste de 14/12: ponto azul que desce pela linha acompanhando a rolagem (scrub) e, no
      // desktop, o ano contornado ao fundo em paralaxe. Com movimento reduzido nada disso roda:
      // a linha fica parada, sem ponto, e o ano contornado fica no lugar.
      const linha = el.querySelector<HTMLElement>('[data-linha]')!
      const ponto = el.querySelector<HTMLElement>('[data-ponto]')!
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ponto.hidden = false
        gsap.fromTo(
          ponto,
          { y: 0 },
          {
            y: () => linha.offsetHeight,
            ease: 'none',
            scrollTrigger: {
              trigger: linha,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        )
        return () => {
          ponto.hidden = true
        }
      })
      mm.add(MQ.desktop, () => {
        gsap.fromTo(
          '[data-ano-fundo]',
          { yPercent: 10 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  // Entrada das certificações: fade + y, uma vez (data-visto + CSS).
  useEffect(() => {
    const el = raiz.current?.querySelector<HTMLElement>('[data-certificacoes]')
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.setAttribute('data-visto', '')
        io.disconnect()
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const b = BLOCOS[ativo]

  return (
    <ThemeSection
      ref={raiz}
      tema="claro"
      fundo="pontos"
      virada={virada}
      id="experiencia"
      aria-labelledby="experiencia-titulo"
    >
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
        {/* Coluna presa (desktop). `isolate`: o ano contornado (-z-10) fica atrás do texto. */}
        <div className="relative isolate col-span-12 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          {/* Teste de 14/12: o ano atual gigante, só contorno, atrás do bloco; paralaxe leve no
              desktop. Sem ele no mobile. */}
          <span
            data-ano-fundo
            aria-hidden
            className="ano-contorno pointer-events-none absolute top-8 -left-[0.03em] -z-10 hidden font-display text-[min(22vw,22rem)] leading-none font-extrabold tabular-nums select-none [font-stretch:62%] lg:block"
          >
            {ANO_FUNDO}
          </span>
          <SectionLabel rotulo={experiencia.rotulo} />
          {/* Rodada 12: headline no lugar do H2 "Trajetória" (o rótulo fica) e a subheadline. A
              headline pode ocupar a coluna 6 (o vão antes dos blocos) para ficar em menos linhas. */}
          <h2 id="experiencia-titulo" className="mt-6 h2-secao text-balance lg:w-[calc(120%+4px)]">
            {experiencia.h2}
          </h2>
          {/* 14/12: 16px entre a headline e a subheadline. */}
          <p className="mt-4 max-w-[40ch] text-lg text-texto-2">{experiencia.texto}</p>
          <div data-ano-fixo aria-hidden className="hidden lg:block">
            {/* 40px da subheadline até o topo dos dígitos (o dígito começa 0.135em abaixo da
                caixa de line-height 1, medido na Archivo). */}
            <div className="mt-[calc(40px-0.135em)] font-display text-[min(16vw,15rem)] font-extrabold [font-stretch:62%] tabular-nums">
              <Ano valor={BLOCOS[0].ano} className="ano-cheio" />
            </div>
            <p className="mt-6 flex items-baseline gap-4 text-texto-2">
              <span className="text-[15px] tabular-nums">
                {nn(ativo + 1)} / {nn(N)}
              </span>
              <span className="text-lg font-medium text-texto">{b.periodo}</span>
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          {/* Cards (14/12). No mobile, 28px da subheadline até o topo dos dígitos do 1º ano. */}
          <ol
            data-trajetoria
            className="relative mt-[calc(28px-0.135*clamp(4.5rem,24vw,8rem))] flex flex-col gap-14 lg:mt-0 lg:gap-0 lg:pt-[12vh] lg:pb-[24vh]"
          >
            {/* Linha que liga os cards e o ponto que desce com a rolagem (escondido sem JS e
                com movimento reduzido). */}
            <span
              data-linha
              aria-hidden
              className="absolute top-0 bottom-0 left-[7px] w-px bg-[#D5DAE1] lg:top-[12vh] lg:bottom-[24vh] lg:left-[11px]"
            >
              <span
                data-ponto
                hidden
                className="absolute top-0 left-1/2 -mt-[4.5px] -ml-[4.5px] size-[9px] rounded-full bg-azul shadow-[0_0_0_4px_var(--t-fundo)]"
              />
            </span>
            {BLOCOS.map((x) => (
              <li
                key={x.cargo}
                data-bloco
                className="relative pl-8 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:pl-12"
              >
                {/* Mobile: o ano do bloco */}
                <div
                  aria-hidden
                  className="mb-5 font-display text-[clamp(4.5rem,24vw,8rem)] font-extrabold [font-stretch:62%] tabular-nums lg:hidden"
                >
                  <Ano valor={x.ano} className="ano-cheio" />
                </div>
                <div className="cartao-trajetoria rounded-2xl border border-[#E3E6EB] bg-branco p-7 md:p-8">
                  <p className="text-xs font-semibold tracking-[0.12em] text-azul uppercase tabular-nums">
                    {x.ano} · {x.tipo}
                  </p>
                  {/* Mobile: o período, se diz mais que o ano do rótulo. */}
                  {x.periodo !== x.ano && (
                    <p className="mt-3 text-sm text-texto-2 lg:hidden">{x.periodo}</p>
                  )}
                  <h3 className="mt-3 text-2xl leading-tight font-semibold lg:text-[1.75rem]">
                    {x.cargo}
                  </h3>
                  <p className="mt-2 flex flex-wrap items-center gap-3 text-texto-2">
                    <span>
                      {x.onde}
                      <span className="sr-only">, {x.periodo}</span>
                    </span>
                    {x.atual && (
                      <span className="inline-flex h-6 items-center rounded-full bg-azul px-2.5 text-xs font-medium text-branco">
                        {experiencia.atual}
                      </span>
                    )}
                  </p>
                  {x.texto && <p className="mt-5 max-w-[56ch] text-chumbo">{x.texto}</p>}
                  {x.chips.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {x.chips.map((c) => (
                        <li
                          key={c}
                          className="inline-flex h-[30px] items-center rounded-lg bg-azul-100 px-2.5 text-xs font-medium text-azul-700"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                  {x.formacao && (
                    <a
                      href={CV}
                      download="mario-otavio-cv-2026.pdf"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-azul-700 underline decoration-azul-200 underline-offset-4 hover:decoration-azul-700"
                    >
                      <Download aria-hidden className="size-4" />
                      {experiencia.cv}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
          {/* Rodada 12: certificações e cursos no fim, depois da conclusão do bacharelado. Mesmo
              recuo dos cards (fora da lista: não entram na conta do card ativo nem na linha). */}
          <div data-certificacoes className="entra-y mt-14 pl-8 lg:mt-4 lg:pl-12">
            <h3 className="text-xl leading-tight font-semibold">
              {experiencia.certificacoesTitulo}
            </h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {experiencia.certificacoes.map((c) => (
                <li key={c} className="flex items-baseline gap-3 font-sans text-sm text-texto-2">
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-azul"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </ThemeSection>
  )
}
