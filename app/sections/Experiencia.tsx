import clsx from 'clsx'
import { Download } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { experiencia } from '~/content/copy'
import { ICONES_TEC } from '~/content/icones'
import { tecnologias } from '~/content/stack'
import { CV } from '~/lib/config'
import { gsap, MQ, ScrollTrigger } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { useGradeContinua } from '~/lib/gradeContinua'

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
 * - Mobile: sem sticky; o ano está no rótulo de cada card (o ano gigante por card saiu em 14/12, rodada 14).
 * - Movimento reduzido: o ano troca sem rolar e tudo fica a 100%.
 * - 14/12: cada etapa é um card branco com rótulo "ano · tipo", gap fixo entre eles (32/48px);
 *   o ativo ganha a borda esquerda azul, os outros a 50% (desktop). Linha do tempo à
 *   esquerda com um marcador por card, o trecho percorrido em azul e um ponto em cima da linha
 *   (scrub); o marcador do card ativo fica azul. Mobile: o mesmo, sem o ano gigante por card.
 *   Movimento reduzido: linha e marcadores parados, sem trecho azul nem ponto.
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

      // 14/12, rodada 14: linha do tempo. Uma medida só manda em tudo: o meio da tela comparado aos centros
      // dos marcadores (guardados no refresh). O trecho azul da linha e o ponto vão do 1º ao último
      // marcador; o card ativo é o último marcador que o meio da tela já passou (então o ponto
      // passa exatamente por cima do marcador na hora em que o card dele acende).
      const trilho = el.querySelector<HTMLElement>('[data-trilho]')!
      const linha = el.querySelector<HTMLElement>('[data-linha]')!
      const cheia = el.querySelector<HTMLElement>('[data-linha-cheia]')!
      const ponto = el.querySelector<HTMLElement>('[data-ponto]')!
      const marcadores = blocos.map((b) => b.querySelector<HTMLElement>('[data-marcador]')!)

      const mm = gsap.matchMedia()
      // `sempre`: o GSAP só chama a função se alguma condição for verdadeira (mobile sem redução).
      mm.add(
        { sempre: '(min-width: 0px)', desk: '(min-width: 1024px)', reduzido: MQ.reduce },
        (ctx) => {
          const { desk, reduzido } = ctx.conditions as { desk: boolean; reduzido: boolean }
          if (desk) {
            lista.setAttribute('data-ativa', '')
            // Limpa o translate inline do HTML estático: o GSAP passa a controlar por yPercent.
            colunas.forEach((c) => (c.style.transform = ''))
            rolar(0, false)
          }
          marcar(0)
          ponto.hidden = reduzido

          let centros: number[] = []
          let meio = 0
          let alto = 0
          let atual = 0
          const medir = () => {
            const y = window.scrollY
            meio = window.innerHeight / 2
            centros = marcadores.map((m) => {
              const r = m.getBoundingClientRect()
              return r.top + r.height / 2 + y
            })
            const topo = trilho.getBoundingClientRect().top + y
            alto = centros[N - 1] - centros[0]
            // A linha vai do centro do 1º marcador ao centro do último.
            linha.style.top = `${centros[0] - topo}px`
            linha.style.bottom = 'auto'
            linha.style.height = `${alto}px`
            gsap.set(ponto, { top: centros[0] - topo - 5 })
          }
          const atualizar = (rolagem: number) => {
            const c = rolagem + meio
            if (!reduzido) {
              const p = gsap.utils.clamp(0, 1, alto ? (c - centros[0]) / alto : 0)
              gsap.set(cheia, { scaleY: p })
              gsap.set(ponto, { y: p * alto })
            }
            let n = 0
            centros.forEach((y, i) => {
              if (y <= c) n = i
            })
            if (n !== atual) {
              atual = n
              marcar(n)
              if (desk) rolar(n, !reduzido)
              setAtivo(n)
            }
          }
          const st = ScrollTrigger.create({
            trigger: trilho,
            start: 'top bottom',
            end: 'bottom top',
            onRefresh: medir,
            onUpdate: (self) => atualizar(self.scroll()),
          })
          medir()
          atualizar(window.scrollY)
          return () => {
            st.kill()
            lista.removeAttribute('data-ativa')
            blocos.forEach((b) => b.removeAttribute('data-ativo'))
            ponto.hidden = true
            gsap.set([cheia, ponto], { clearProps: 'transform' })
            linha.style.cssText = ''
          }
        },
      )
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

  useGradeContinua(raiz)

  return (
    <ThemeSection
      ref={raiz}
      tema="claro"
      fundo="pontos"
      virada={virada}
      id="experiencia"
      aria-labelledby="experiencia-titulo"
      // Rodada 15: fundo branco (o resto do tema claro igual). Rodada 22: a faixa e "Como eu
      // trabalho" também ficaram brancas, então a emenda é reta (sem topo arredondado nem subida).
      data-tema="branco"
      style={{ '--t-fundo': 'var(--color-branco)' } as CSSProperties}
    >
      <div className="grid grid-cols-12 gap-x-4 md:gap-x-6">
        {/* Coluna presa (desktop) */}
        <div className="col-span-12 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
          <SectionLabel rotulo={experiencia.rotulo} />
          {/* Rodada 12: headline no lugar do H2 "Trajetória" (o rótulo fica) e a subheadline. A
              headline pode ocupar a coluna 6 (o vão antes dos blocos) para ficar em menos linhas. */}
          <h2
            id="experiencia-titulo"
            className="mt-4 h2-secao text-balance lg:mt-6 lg:w-[calc(120%+4px)]"
          >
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
          {/* Trilho (14/12, rodada 14): linha + trecho azul + ponto ficam fora do <ol> (só <li> dentro). A
              linha passa pelo centro dos marcadores (x = 5px); o JS a corta do 1º ao último. */}
          <div data-trilho className="relative mt-7 lg:mt-0 lg:pt-[12vh]">
            <span
              data-linha
              aria-hidden
              className="absolute top-0 bottom-0 left-[4.5px] w-px overflow-clip bg-[#D5DAE1]"
            >
              <span
                data-linha-cheia
                className="absolute inset-0 origin-top scale-y-0 bg-azul motion-reduce:hidden"
              />
            </span>
            {/* Gap fixo entre os cards, de borda a borda: 32px no mobile, 48px no desktop. */}
            <ol data-trajetoria className="flex flex-col gap-8 lg:gap-12">
              {BLOCOS.map((x) => (
                <li key={x.cargo} data-bloco className="relative pl-8 lg:pl-12">
                  {/* Marcador fixo na linha, na altura do rótulo do card. */}
                  <span
                    data-marcador
                    aria-hidden
                    className="marcador-trajetoria absolute top-[31px] left-0 size-[10px] rounded-full md:top-[35px]"
                  />
                  <div className="cartao-trajetoria rounded-2xl border border-[rgb(10_11_13/0.08)] bg-branco p-7 md:p-8">
                    <p className="text-xs font-semibold tracking-[0.12em] text-azul uppercase tabular-nums">
                      {x.ano} · {x.tipo}
                    </p>
                    {/* Mobile: o período, se diz mais que o ano do rótulo. */}
                    {x.periodo !== x.ano && (
                      <p className="mt-2 text-sm text-texto-2 lg:hidden">{x.periodo}</p>
                    )}
                    <h3 className="mt-2 text-2xl leading-tight font-semibold lg:text-[1.75rem]">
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
                    {x.texto && <p className="mt-3 max-w-[56ch] text-chumbo">{x.texto}</p>}
                    {x.chips.length > 0 && (
                      <ul className="chips-trajetoria mt-5 flex flex-wrap gap-1.5">
                        {x.chips.map((c) => (
                          <li
                            key={c}
                            className="inline-flex h-7 items-center gap-1 rounded-lg bg-azul-100 px-2 text-xs font-medium whitespace-nowrap text-azul-700"
                          >
                            {ICONES_TEC[c] && (
                              <svg
                                aria-hidden
                                viewBox="0 0 24 24"
                                className="size-3.5 shrink-0 fill-current"
                              >
                                <path d={ICONES_TEC[c]} />
                              </svg>
                            )}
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
            {/* Ponto que desce com a rolagem, em cima da linha (escondido sem JS e com movimento
                reduzido). Fica por cima dos marcadores. */}
            <span
              data-ponto
              aria-hidden
              hidden
              className="pointer-events-none absolute top-0 left-0 z-10 size-[10px] rounded-full bg-azul"
            />
          </div>
          {/* Rodada 12: certificações e cursos no fim, depois da conclusão do bacharelado. Mesmo
              recuo dos cards (fora da lista: não entram na conta do card ativo nem na linha). */}
          <div data-certificacoes className="entra-y mt-12 pl-8 lg:mt-16 lg:pl-12">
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
