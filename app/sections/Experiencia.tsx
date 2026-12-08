import clsx from 'clsx'
import { Download } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { experiencia } from '~/content/copy'
import { tecnologias } from '~/content/stack'
import { CV } from '~/lib/config'
import { gsap, MQ, ScrollTrigger, useGSAP } from '~/lib/gsap'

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

const [mw, prime, google, unirp] = experiencia.itens
const ano = (periodo: string) => periodo.match(/\d{4}/)?.[0] ?? ''
const extenso = (periodo: string) =>
  periodo
    .split('—')
    .map((p) => ano(p.trim()) || (p.trim() === 'atual' ? experiencia.hoje : p.trim()))
    .join(' — ')
const stackDe = (onde: string) =>
  tecnologias.filter((t) => t.experiencias?.includes(onde as 'Prime2B')).map((t) => t.nome)

/**
 * Tudo do COPY §2.7, da mais antiga para a mais recente (rodada 7; o ano gigante sobe com a
 * rolagem): as experiências (chips = tecnologias de `stack.ts` marcadas com a empresa) e, por
 * último, a formação (chips = certificações). A formação não tem ano de início no COPY: o ano
 * grande dela é o do TCC (2026, COPY §4.1), com o período "cursando".
 */
const BLOCOS: Bloco[] = [
  { ...mw, ano: ano(mw.periodo), periodo: extenso(mw.periodo), chips: stackDe('MW Online') },
  {
    ...prime,
    ano: ano(prime.periodo),
    periodo: extenso(prime.periodo),
    chips: stackDe('Prime2B'),
    atual: true,
  },
  { ...google, ano: ano(google.periodo), periodo: google.periodo, chips: ['Gemini'] },
  {
    ...unirp,
    ano: '2026',
    periodo: unirp.periodo.charAt(0).toUpperCase() + unirp.periodo.slice(1),
    chips: experiencia.certificacoes,
    formacao: true,
  },
]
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
 * - Desktop (≥ 1024px): col 1–5 presas (sticky 96px) com rótulo, H2, o ANO gigante (contorno
 *   azul-200, preenchimento azul subindo com o avanço na experiência ativa, por clip-path) e
 *   "02 / 04" + período. Col 7–12: os blocos (cargo, empresa, texto, chips); o ativo (mais perto do
 *   meio da tela) a 100% com barra azul de 3px, os outros a 40%. Ao trocar o ativo, cada dígito rola
 *   até o ano dele (0.6s, 0.05s entre dígitos).
 * - O ativo vem de um ScrollTrigger: as posições dos blocos são guardadas no refresh; o onUpdate só
 *   compara números e escreve (clip-path do preenchimento; atributos quando o índice muda).
 * - Mobile: sem sticky; cada bloco tem o seu ano grande, que preenche ao entrar (CSS).
 * - Movimento reduzido: o ano troca sem rolar, preenchido, e tudo fica a 100%.
 */
export function Experiencia({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  const [ativo, setAtivo] = useState(0)

  // Mobile: cada ano preenche ao entrar (só atributo; a transição é CSS).
  useEffect(() => {
    const anos = raiz.current?.querySelectorAll<HTMLElement>('.ano-bloco') ?? []
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.setAttribute('data-visto', '')
          io.unobserve(e.target)
        }),
      { rootMargin: '0px 0px -20% 0px' },
    )
    anos.forEach((a) => io.observe(a))
    return () => io.disconnect()
  }, [])

  useGSAP(
    () => {
      const el = raiz.current!
      const lista = el.querySelector<HTMLElement>('[data-trajetoria]')!
      const blocos = [...lista.querySelectorAll<HTMLElement>('[data-bloco]')]
      const fixo = el.querySelector<HTMLElement>('[data-ano-fixo]')!
      const cheio = fixo.querySelector<HTMLElement>('.ano-cheio')!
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
            const p = pos[n]
            const prog = reduzido ? 1 : Math.min(1, Math.max(0, (c - p.topo) / (p.fim - p.topo)))
            cheio.style.clipPath = `inset(${((1 - prog) * 100).toFixed(1)}% 0 0 0)`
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
          cheio.style.clipPath = ''
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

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
          <h2 id="experiencia-titulo" className="mt-6 h2-secao">
            {experiencia.h2}
          </h2>
          <div data-ano-fixo aria-hidden className="mt-10 hidden lg:block">
            <div className="relative font-display text-[min(16vw,15rem)] font-extrabold [font-stretch:62%] tabular-nums">
              <Ano valor={BLOCOS[0].ano} className="ano-contorno" />
              <Ano valor={BLOCOS[0].ano} className="ano-cheio absolute inset-0" />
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
              key={x.onde}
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
                className="ano-bloco relative mb-5 font-display text-[clamp(4.5rem,24vw,8rem)] font-extrabold [font-stretch:62%] tabular-nums lg:hidden"
              >
                <Ano valor={x.ano} className="ano-contorno" />
                <Ano valor={x.ano} className="ano-cheio absolute inset-0" />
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
              <p className="mt-5 max-w-[56ch] text-chumbo">{x.texto}</p>
              {x.formacao && (
                <p className="mt-6 text-sm font-semibold text-texto">
                  {experiencia.certificacoesTitulo}
                </p>
              )}
              <ul className={clsx('flex flex-wrap gap-2', x.formacao ? 'mt-3' : 'mt-5')}>
                {x.chips.map((c) => (
                  <li
                    key={c}
                    className="inline-flex h-[30px] items-center rounded-lg bg-azul-100 px-2.5 text-xs font-medium text-azul-700"
                  >
                    {c}
                  </li>
                ))}
              </ul>
              {x.formacao && (
                <a
                  href={CV}
                  download="mario-otavio-cv.pdf"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-azul-700 underline decoration-azul-200 underline-offset-4 hover:decoration-azul-700"
                >
                  <Download aria-hidden className="size-4" />
                  {experiencia.cv}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </ThemeSection>
  )
}
