import { useRef, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { processo } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap, MQ } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { useGradeContinua } from '~/lib/gradeContinua'

const nn = (i: number) => String(i + 1).padStart(2, '0')

/**
 * Como eu trabalho `#processo` (seção nova de 08/12; COPY §2.5.2). Claro, com bolinhas.
 * Linha do tempo das 4 etapas: horizontal no desktop (≥ 1024px), vertical à esquerda abaixo disso.
 * A linha azul enche com a rolagem (tween com `scrub`, só `scaleX`/`scaleY`). As posições dos nós
 * viram limiares (0–1) medidos na montagem e a cada refresh do ScrollTrigger; o `onUpdate` só
 * ajusta a escala (pelo próprio tween) e troca `data-atingida` quando o índice muda.
 * Movimento reduzido: linha cheia e todas as etapas acesas.
 */
export function Processo({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)

  useGSAPOcioso(
    () => {
      const linha = raiz.current!.querySelector<HTMLElement>('[data-linha-tempo]')!
      const trilho = linha.querySelector<HTMLElement>('[data-trilho]')!
      const fill = linha.querySelector<HTMLElement>('[data-encher]')!
      const etapas = gsap.utils.toArray<HTMLElement>('[data-etapa]', linha)
      const nos = etapas.map((e) => e.querySelector<HTMLElement>('.etapa-no')!)
      const acender = (n: number) =>
        etapas.forEach((e, i) => e.toggleAttribute('data-atingida', i < n))

      const mm = gsap.matchMedia()
      mm.add(MQ.reduce, () => {
        gsap.set(fill, { scaleX: 1, scaleY: 1 })
        acender(etapas.length)
      })

      const montar = (horizontal: boolean) => () => {
        linha.setAttribute('data-ativa', '')
        let limiares: number[] = []
        const medir = () => {
          const r = trilho.getBoundingClientRect()
          limiares = nos.map((no) => {
            const b = no.getBoundingClientRect()
            return horizontal
              ? (b.left + b.width / 2 - r.left) / r.width
              : (b.top + b.height / 2 - r.top) / r.height
          })
        }
        medir()
        let atual = -1
        const prop = horizontal ? 'scaleX' : 'scaleY'
        gsap.set(fill, { [prop]: 0, transformOrigin: horizontal ? '0% 50%' : '50% 0%' })
        const tw = gsap.to(fill, {
          [prop]: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: linha,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: 0.4,
            onRefresh: medir,
          },
          onUpdate() {
            const p = this.progress()
            let n = 0
            while (n < limiares.length && p > 0 && p >= limiares[n] - 0.01) n++
            if (n !== atual) {
              atual = n
              acender(n)
            }
          },
        })
        return () => {
          tw.scrollTrigger?.kill()
          tw.kill()
          linha.removeAttribute('data-ativa')
          acender(0)
        }
      }
      mm.add(`(min-width: 1024px) and (prefers-reduced-motion: no-preference)`, montar(true))
      mm.add(`(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)`, montar(false))
      return () => mm.revert()
    },
    { scope: raiz },
  )

  useGradeContinua(raiz)

  return (
    <ThemeSection
      ref={raiz}
      tema="claro"
      fundo="pontos"
      virada={virada}
      // Rodada 22: fundo #FFFFFF, contínuo com a faixa e a Trajetória (mesmo `data-tema`: emenda
      // reta, sem virada entre elas); o resto do tema claro igual.
      data-tema="branco"
      style={{ '--t-fundo': 'var(--color-branco)' } as CSSProperties}
      id="processo"
      aria-labelledby="processo-titulo"
    >
      <div className="grid grid-cols-12 gap-x-4 gap-y-6 md:gap-x-6 lg:items-end">
        <div className="col-span-12 lg:col-span-7">
          <SectionLabel rotulo={processo.rotulo} />
          <h2 id="processo-titulo" className="mt-4 h2-secao lg:mt-6">
            {processo.h2}
          </h2>
        </div>
        <p className="col-span-12 max-w-[46ch] text-lg text-chumbo lg:col-span-4 lg:col-start-9 lg:max-w-none">
          {processo.subtitulo}
        </p>
      </div>

      <div data-linha-tempo className="relative mt-16 md:mt-20">
        {/* Trilho azul-100 + linha azul que enche. Desktop: no topo; mobile: à esquerda. */}
        <div
          data-trilho
          aria-hidden
          className="absolute top-2 bottom-2 left-[7px] w-0.5 bg-azul-100 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto"
        >
          <span data-encher className="absolute inset-0 block bg-azul" />
        </div>

        <ol className="grid gap-12 lg:grid-cols-4 lg:gap-6">
          {processo.etapas.map((e, i) => (
            <li key={e.titulo} data-etapa className="relative pl-10 lg:pt-12 lg:pl-0">
              <span aria-hidden className="etapa-no absolute top-0 left-0 size-4 rounded-full" />
              <p
                aria-hidden
                className="etapa-numero -mt-1 font-display text-[clamp(3rem,5vw,5.5rem)] leading-[0.85] font-extrabold [font-stretch:62%] lg:mt-0"
              >
                {nn(i)}
              </p>
              <h3 className="mt-4 text-2xl leading-tight font-semibold">
                <span className="sr-only">{nn(i)} </span>
                {e.titulo}
              </h3>
              <p className="mt-3 text-chumbo">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-16 flex justify-center md:mt-20">
        <Button href={wa(MSG.padrao)} external iconeInicio={<IconeWhatsApp />}>
          {processo.cta}
        </Button>
      </div>
    </ThemeSection>
  )
}
