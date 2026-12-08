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
        {/* Coluna presa (desktop) */}
        <div className="col-span-12 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <SectionLabel rotulo={experiencia.rotulo} />
          {/* Rodada 12: headline no lugar do H2 "Trajetória" (o rótulo fica) e a subheadline. A
              headline pode ocupar a coluna 6 (o vão antes dos blocos) para ficar em menos linhas. */}
          <h2 id="experiencia-titulo" className="mt-6 h2-secao text-balance lg:w-[calc(120%+4px)]">
            {experiencia.h2}
          </h2>
          <p className="mt-8 max-w-[40ch] text-lg text-texto-2">{experiencia.texto}</p>
          <div data-ano-fixo aria-hidden className="mt-10 hidden lg:block">
            <div className="font-display text-[min(16vw,15rem)] font-extrabold [font-stretch:62%] tabular-nums">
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

        {/* Blocos */}
        <ol
          data-trajetoria
          className="col-span-12 mt-12 flex flex-col gap-16 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:gap-0 lg:pt-[12vh] lg:pb-[24vh]"
        >
          {BLOCOS.map((x) => (
            <li
              key={x.cargo}
              data-bloco
              className="relative lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:pl-8"
            >
              <span
                aria-hidden
                className="bloco-barra absolute top-[calc(50%-4rem)] left-0 hidden h-32 w-[3px] rounded-full bg-azul lg:block"
              />
              {/* Mobile: o ano do bloco */}
              <div
                aria-hidden
                className="mb-5 font-display text-[clamp(4.5rem,24vw,8rem)] font-extrabold [font-stretch:62%] tabular-nums lg:hidden"
              >
                <Ano valor={x.ano} className="ano-cheio" />
              </div>
              <p className="text-sm text-texto-2 lg:hidden">{x.periodo}</p>
              <h3 className="mt-1 text-2xl leading-tight font-semibold lg:mt-0 lg:text-[1.75rem]">
                {x.cargo}
              </h3>
              <p className="mt-2 flex flex-wrap items-center gap-3 text-nevoa">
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
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-azul-700 underline decoration-azul-200 underline-offset-4 hover:decoration-azul-700"
                >
                  <Download aria-hidden className="size-4" />
                  {experiencia.cv}
                </a>
              )}
            </li>
          ))}
          {/* Rodada 12: certificações e cursos no fim, depois da conclusão do bacharelado. Mesma
              coluna e recuo dos blocos (não entram na conta do bloco ativo). Entra uma vez. */}
          <li data-certificacoes className="entra-y lg:pt-4 lg:pl-8">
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
          </li>
        </ol>
      </div>
    </ThemeSection>
  )
}
