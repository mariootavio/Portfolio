import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { CampoEstatico } from '~/components/three/campo'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { contato } from '~/content/copy'
import { EMAIL, GITHUB, LINKEDIN, MSG, wa } from '~/lib/config'
import { initAppear } from '~/lib/appear'
import { gsap, MQ, SCRAMBLE, useGSAP } from '~/lib/gsap'
import { mostrarToast } from '~/lib/navegacao'
import { quandoPuder3D } from '~/lib/tres'

const DitherField = lazy(() => import('~/components/three/DitherField'))

const ATRACAO = 8 // px máximos do botão magnético

/**
 * CTA final `#contato` (prompt 10; DESIGN §6.14; COPY §2.8). O mesmo campo de pontos do hero,
 * com pontos maiores e opacidade cheia, sumindo nas bordas (máscara radial). O three.js só carrega
 * quando a seção se aproxima da tela; até lá (e sem 3D) fica o padrão estático.
 */
export function CtaFinal() {
  const raiz = useRef<HTMLElement>(null)
  const ima = useRef<HTMLDivElement>(null)
  const [perto, setPerto] = useState(false)
  const [tres, setTres] = useState(false)
  const [tresPronto, setTresPronto] = useState(false)

  // Carrega o campo quando a seção está a ~1 tela de distância.
  useEffect(() => {
    const el = raiz.current
    if (!el) return
    let vivo = true
    const espera = quandoPuder3D()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setPerto(true)
        void espera.promessa.then(() => vivo && setTres(true))
        io.disconnect()
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => {
      vivo = false
      espera.cancelar()
      io.disconnect()
    }
  }, [])

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        initAppear(raiz.current!)
        q('[data-scramble]').forEach((el) => {
          const texto = el.textContent ?? ''
          gsap.to(el, {
            duration: 0.6,
            scrambleText: { text: texto, chars: SCRAMBLE.rotulo, revealDelay: 0.1 },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          })
        })
      })
      // Botão magnético só no desktop com movimento.
      mm.add(`${MQ.desktop} and (pointer: fine)`, () => {
        const el = ima.current
        if (!el) return
        const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
        const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
        const mover = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
          x(gsap.utils.clamp(-1, 1, dx) * ATRACAO)
          y(gsap.utils.clamp(-1, 1, dy) * ATRACAO)
        }
        const soltar = () => {
          x(0)
          y(0)
        }
        el.addEventListener('pointermove', mover)
        el.addEventListener('pointerleave', soltar)
        return () => {
          el.removeEventListener('pointermove', mover)
          el.removeEventListener('pointerleave', soltar)
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const copiarEmail = () => {
    void navigator.clipboard?.writeText(EMAIL).then(
      () => mostrarToast(contato.copiado),
      () => {},
    )
  }

  return (
    <ThemeSection
      ref={raiz}
      tema="escuro"
      grade={false}
      id="contato"
      aria-labelledby="contato-titulo"
      className="isolate flex min-h-[90svh] flex-col"
      containerClassName="flex flex-1 flex-col"
    >
      {/* Campo de pontos com máscara radial (some nas bordas). */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_55%,#000_30%,transparent_75%)]"
      >
        {perto && <CampoEstatico oculto={tresPronto} />}
        {tres && (
          <Suspense fallback={null}>
            <DitherField
              alvo={raiz}
              escala={1.4}
              interativo={window.matchMedia('(pointer: fine)').matches}
              aoCriar={() => setTresPronto(true)}
            />
          </Suspense>
        )}
      </div>

      <SectionLabel rotulo={contato.rotulo} indice={contato.indice} />

      <div className="my-auto py-16">
        <h2 id="contato-titulo" data-lines className="display-xl">
          {contato.h2}
        </h2>
        <p data-appear className="mt-8 lead text-texto-2">
          {contato.texto}
        </p>

        <div className="mt-12 flex flex-col items-start gap-8 md:flex-row md:items-center">
          <div ref={ima} data-appear>
            <Button href={wa(MSG.cta)} external className="h-14! px-7! text-base!">
              {contato.botao}
            </Button>
          </div>
          <ul data-appear-stagger className="flex flex-wrap items-center gap-x-6 gap-y-2 code">
            <li>
              <button
                type="button"
                onClick={copiarEmail}
                className="inline-flex min-h-11 items-center text-texto-2 underline decoration-linha underline-offset-4 transition-colors hover:text-texto hover:decoration-azul-claro"
              >
                {EMAIL}
              </button>
            </li>
            <li>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center text-texto-2 transition-colors hover:text-texto"
              >
                {contato.linkedin}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center text-texto-2 transition-colors hover:text-texto"
              >
                {contato.github}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </ThemeSection>
  )
}
