import { Fragment, useRef } from 'react'
import { hero } from '~/content/copy'
import { gsap, ScrollTrigger, useGSAP } from '~/lib/gsap'
import { introStart } from '~/lib/intro'

const VEL_DIGITAR = 0.065 // s por letra
const VEL_APAGAR = 0.03
const PAUSA_ENTRE = 0.35 // o cursor pula para o 2º papel
const PAUSA_FIM = 3 // os dois escritos na tela
const PAUSA_VAZIO = 0.5

/**
 * Papeis (DESIGN §6.16, ajustado pelo Mario em 07/12): os dois papéis lado a lado com `+` entre
 * eles (empilhados no mobile), ambos em branco, digitados **um de cada vez** com o cursor de
 * inserção (`|` azul piscando): escreve o 1º, o cursor pula e escreve o 2º, segura, apaga e repete.
 * O sublinhado azul acompanha a digitação.
 *
 * O HTML pré-renderizado traz os dois títulos completos (sem JS e com movimento reduzido fica
 * assim). Cada título tem uma cópia invisível que reserva a largura: digitar não mexe no layout.
 */
export function Papeis() {
  const { itens, ariaLabel } = hero.papeis
  const raiz = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(raiz)
        const textos = q<HTMLElement>('[data-digita]')
        const cursores = q<HTMLElement>('[data-insert]')
        const linhas = q<HTMLElement>('[data-sublinha]')
        const completos = itens.map((p) => p.titulo)

        const escrever = (i: number, n: number) => {
          textos[i].textContent = completos[i].slice(0, Math.round(n))
          gsap.set(linhas[i], { scaleX: Math.round(n) / completos[i].length })
        }
        const cursorEm = (i: number | null) =>
          cursores.forEach((c, k) => c.toggleAttribute('data-ativo', k === i))

        itens.forEach((_, i) => escrever(i, 0))
        cursorEm(0)

        const tl = gsap.timeline({ repeat: -1, paused: true })
        const p0 = { n: 0 }
        const p1 = { n: 0 }
        const [a, b] = completos
        tl.call(() => cursorEm(0))
          .to(p0, {
            n: a.length,
            duration: a.length * VEL_DIGITAR,
            ease: 'none',
            onUpdate: () => escrever(0, p0.n),
          })
          .call(() => cursorEm(1), undefined, `+=${PAUSA_ENTRE}`)
          .to(p1, {
            n: b.length,
            duration: b.length * VEL_DIGITAR,
            ease: 'none',
            onUpdate: () => escrever(1, p1.n),
          })
          .to(p1, {
            n: 0,
            duration: b.length * VEL_APAGAR,
            ease: 'none',
            delay: PAUSA_FIM,
            onUpdate: () => escrever(1, p1.n),
          })
          .call(() => cursorEm(0))
          .to(p0, {
            n: 0,
            duration: a.length * VEL_APAGAR,
            ease: 'none',
            onUpdate: () => escrever(0, p0.n),
          })
          .to({}, { duration: PAUSA_VAZIO })

        // Começa com a abertura e para fora da tela.
        let visivel = true
        let comecou = false
        const st = ScrollTrigger.create({
          trigger: raiz.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            visivel = self.isActive
            if (!comecou) return
            if (visivel) tl.play()
            else tl.pause()
          },
        })
        let vivo = true
        void introStart.then(() => {
          if (!vivo) return
          gsap.delayedCall(0.4, () => {
            comecou = true
            if (visivel) tl.play()
          })
        })

        return () => {
          vivo = false
          tl.kill()
          st.kill()
          textos.forEach((t, i) => (t.textContent = completos[i]))
          cursorEm(null)
          gsap.set(linhas, { clearProps: 'transform' })
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    // Grupo com nome (COPY §2.1) para o leitor ler os dois papéis juntos.
    <div
      ref={raiz}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="group"
      aria-label={ariaLabel}
      className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-end md:gap-x-[clamp(12px,2vw,28px)] md:gap-y-4"
    >
      {itens.map((p, i) => (
        <Fragment key={p.titulo}>
          {i > 0 && (
            <span
              aria-hidden
              data-hero-item
              className="hidden pb-3 font-mono text-[clamp(18px,2vw,28px)] leading-none text-texto-2 md:block"
            >
              +
            </span>
          )}
          <p data-hero-item className="relative flex flex-col gap-1.5 pb-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.04em] text-texto-2">
              {p.legenda}
            </span>
            <span className="flex items-center gap-2.5 font-sans text-[clamp(22px,2.5vw,38px)] leading-none font-bold whitespace-nowrap text-branco max-md:text-2xl">
              <span
                aria-hidden
                className="rounded-[6px] border border-azul px-[0.45em] py-[0.35em] font-mono text-[0.5em] leading-none font-medium text-azul-claro"
              >
                {p.icone}
              </span>
              <span className="relative">
                {/* Reserva a largura do título inteiro. */}
                <span className="invisible">{p.titulo}</span>
                <span className="absolute inset-y-0 left-0 flex items-center">
                  <span data-digita>{p.titulo}</span>
                  <span
                    aria-hidden
                    data-insert
                    className="ml-[0.08em] hidden h-[0.8em] w-[0.36em] cursor-pisca bg-azul data-ativo:inline-block"
                  />
                </span>
              </span>
            </span>
            <span
              aria-hidden
              data-sublinha
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-azul to-azul-claro"
            />
          </p>
        </Fragment>
      ))}
    </div>
  )
}
