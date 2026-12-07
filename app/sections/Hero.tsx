import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ProjectWheel } from '~/components/projeto/ProjectWheel'
import { Button } from '~/components/ui/Button'
import { GridLines } from '~/components/ui/GridLines'
import { NomeRolante } from '~/components/ui/NomeRolante'
import { Papeis } from '~/components/ui/Papeis'
import { TechMarquee } from '~/components/ui/TechMarquee'
import { hero } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap, MQ, SCRAMBLE, ScrollTrigger, useGSAP } from '~/lib/gsap'
import { bootRodouNesteCarregamento, introStart } from '~/lib/intro'

const DitherField = lazy(() => import('~/components/three/DitherField'))

/** Primeira montagem do hero neste carregamento (sem boot, não refaz a entrada por cima do HTML). */
let jaMontou = false

const CAMPO_OPACIDADE = 0.55
const CAMPO_PNG = '/images/hero/campo.png'

/**
 * O PNG do campo desenhado num <canvas> em padrão repetido: imagem de fundo (`background-image`)
 * conta como candidata a LCP e roubava o lugar do H1 no mobile; canvas não conta.
 */
function CampoEstatico({ oculto }: { oculto: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = cv.current
    if (!c) return
    const img = new Image()
    let padrao: CanvasPattern | null = null
    const desenhar = () => {
      const ctx = c.getContext('2d')
      if (!ctx || !padrao) return
      c.width = c.clientWidth
      c.height = c.clientHeight
      ctx.fillStyle = padrao
      ctx.fillRect(0, 0, c.width, c.height)
    }
    img.onload = () => {
      padrao = c.getContext('2d')?.createPattern(img, 'repeat') ?? null
      desenhar()
    }
    img.src = CAMPO_PNG
    const ro = new ResizeObserver(desenhar)
    ro.observe(c)
    return () => ro.disconnect()
  }, [])
  return (
    <canvas
      ref={cv}
      className="absolute inset-0 size-full transition-opacity duration-700"
      style={{ opacity: oculto ? 0 : 1 }}
    />
  )
}

/** O three.js só entra com movimento, e no mobile só em aparelho com mais de 4 núcleos. */
function podeTer3D() {
  if (window.matchMedia(MQ.reduce).matches) return false
  if (
    window.matchMedia('(max-width: 767.98px)').matches &&
    (navigator.hardwareConcurrency ?? 4) <= 4
  )
    return false
  try {
    return !!document.createElement('canvas').getContext('webgl')
  } catch {
    return false
  }
}

/**
 * Hero `#inicio` (variação G, `mockup/hero.html`; DESIGN §6.6, §6.14, §6.16, §7; COPY §2.1).
 * Tudo começa em `introStart` (fim do boot, ou na hora sem boot).
 */
export function Hero() {
  const raiz = useRef<HTMLElement>(null)
  const campo = useRef<HTMLDivElement>(null)
  // Botão "pausar" da faixa: para a roda, o carrossel, o nome rolante, o sublinhado e o campo.
  const [pausado, setPausado] = useState(false)
  const pausadoRef = useRef(false)
  const sincronizarRolar = useRef<() => void>(() => {})
  useEffect(() => {
    pausadoRef.current = pausado
    sincronizarRolar.current()
    raiz.current?.toggleAttribute('data-parado', pausado)
  }, [pausado])
  const [tres, setTres] = useState(false)
  // O padrão estático do campo também espera a abertura (fora do caminho crítico).
  const [png, setPng] = useState(false)
  const [tresPronto, setTresPronto] = useState(false)

  // Nome sempre numa linha na largura do container (DESIGN §4): o CSS já chega perto; depois das
  // fontes, corrige pela largura medida (só se passar de 1%).
  useEffect(() => {
    const h1 = raiz.current?.querySelector<HTMLElement>('h1')
    const linha = h1?.querySelector<HTMLElement>('.nome-plano')
    if (!h1 || !linha) return
    const base = h1.style.fontSize // o tamanho do CSS (prop style), sem o ajuste
    const ajustar = () => {
      h1.style.fontSize = base
      const disponivel = h1.clientWidth
      const largura = linha.getBoundingClientRect().width
      if (!largura) return
      const razao = disponivel / largura
      if (Math.abs(1 - razao) < 0.01) return
      const atual = parseFloat(getComputedStyle(h1).fontSize)
      h1.style.fontSize = `${Math.min(atual * razao * 0.995, 320)}px`
    }
    void document.fonts.ready.then(ajustar)
    const ro = new ResizeObserver(ajustar)
    ro.observe(h1)
    return () => ro.disconnect()
  }, [])

  // DitherField depois da abertura (fora do caminho crítico).
  useEffect(() => {
    let vivo = true
    void introStart.then(() => {
      if (!vivo) return
      setPng(true)
      if (podeTer3D()) setTres(true)
    })
    return () => {
      vivo = false
    }
  }, [])

  useGSAP(
    () => {
      const entrada = bootRodouNesteCarregamento() || jaMontou
      jaMontou = true
      const q = gsap.utils.selector(raiz)
      const mm = gsap.matchMedia()

      mm.add(MQ.reduce, () => {
        gsap.set(campo.current, { opacity: CAMPO_OPACIDADE })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const sec = raiz.current!
        const linhaNome = q('[data-nome-linha]')
        const rots = q('[data-rot]')
        const itens = q('[data-hero-item]')
        const rotulos = q('[data-scramble]')

        if (entrada) {
          gsap.set(campo.current, { opacity: 0 })
          gsap.set(linhaNome, { yPercent: 110 })
          gsap.set(itens, { y: 24, autoAlpha: 0 })
          gsap.set(q('[data-hero-roda]'), { y: 60, autoAlpha: 0 })
          gsap.set(q('[data-hero-faixa]'), { yPercent: 100 })
        } else gsap.set(campo.current, { opacity: CAMPO_OPACIDADE })

        // Letras rolando em onda (ciclo de 7s: parada 30%, gira 16%, parada 26%, gira 16%).
        const ease = 'power3.inOut'
        const rolar = gsap.timeline({ repeat: -1, paused: true })
        rolar
          .to(rots, { rotationX: -180, duration: 1.12, ease, stagger: 0.06 }, 2.1)
          .to(rots, { rotationX: -360, duration: 1.12, ease, stagger: 0.06 }, 5.04)
          .set({}, {}, 7)

        let ativo = true
        let comecou = false
        // Gira só se já começou, está na tela e o botão não pausou.
        const sincronizar = () => {
          if (comecou && ativo && !pausadoRef.current) rolar.play()
          else rolar.pause()
        }
        sincronizarRolar.current = sincronizar
        const st = ScrollTrigger.create({
          trigger: sec,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            ativo = self.isActive
            sec.toggleAttribute('data-pausado', !ativo)
            sincronizar()
          },
        })

        let vivo = true
        const tl = gsap.timeline({ paused: true })
        void introStart.then(() => {
          if (!vivo) return
          if (entrada) {
            tl.to(linhaNome, { yPercent: 0, duration: 1, ease: 'expo.out' }, 0)
              .to(
                itens,
                { y: 0, autoAlpha: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06 },
                0.25,
              )
              .to(
                q('[data-hero-roda]'),
                { y: 0, autoAlpha: 1, duration: 1.1, ease: 'expo.out' },
                0.35,
              )
              .to(q('[data-hero-faixa]'), { yPercent: 0, duration: 0.8, ease: 'expo.out' }, 0.5)
              .to(campo.current, { opacity: CAMPO_OPACIDADE, duration: 1.2, ease: 'power1.out' }, 0)
            rotulos.forEach((el) => {
              const texto = el.textContent ?? ''
              tl.to(
                el,
                {
                  duration: 0.6,
                  scrambleText: { text: texto, chars: SCRAMBLE.rotulo, revealDelay: 0.1 },
                },
                0.1,
              )
            })
            tl.play()
          }
          gsap.delayedCall(entrada ? 1.2 : 0.6, () => {
            comecou = true
            // Troca o nome plano (LCP) pelas letras 3D só agora, depois da primeira pintura.
            sec.querySelector('h1')?.setAttribute('data-rolando', '')
            sincronizar()
          })
        })

        return () => {
          vivo = false
          sincronizarRolar.current = () => {}
          tl.kill()
          rolar.kill()
          st.kill()
          gsap.set(rots, { clearProps: 'transform' })
          sec.querySelector('h1')?.removeAttribute('data-rolando')
        }
      })

      return () => mm.revert()
    },
    { scope: raiz },
  )

  return (
    <section
      ref={raiz}
      id="inicio"
      data-theme="escuro"
      aria-labelledby="hero-nome"
      className="relative isolate overflow-clip bg-fundo text-texto max-md:min-h-svh md:h-[max(720px,100svh)]"
    >
      {/* Campo de pontos: PNG estático por baixo; o three.js cobre quando carrega. */}
      <div
        ref={campo}
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(180deg,#000_0,#000_55%,transparent_92%)] opacity-55"
      >
        {png && <CampoEstatico oculto={tresPronto} />}
        {tres && (
          <Suspense fallback={null}>
            <DitherField
              alvo={raiz}
              parado={pausado}
              interativo={window.matchMedia('(pointer: fine)').matches}
              aoCriar={() => setTresPronto(true)}
            />
          </Suspense>
        )}
      </div>
      <GridLines className="-z-10" />

      <div className="relative flex min-h-[inherit] flex-col md:h-full">
        <div className="container-site flex items-start justify-end gap-4 pt-24 md:pt-28">
          <p className="flex items-center gap-2 font-mono text-xs font-medium text-texto-2">
            <span
              aria-hidden
              className="size-[7px] rounded-full bg-[#3ddc84] shadow-[0_0_0_4px_rgb(61_220_132/0.15)]"
            />
            <span className="max-md:sr-only" data-scramble>
              {hero.status}
            </span>
          </p>
        </div>

        <div className="relative container-site mt-[clamp(16px,3vh,40px)]">
          {/* 5.36em = largura medida de MARIO OTAVIO em cilindros (com o espaço de 0.22em) / 0.995:
              o CSS já acerta e o ajuste por JS fica abaixo de 1% (sem CLS). */}
          <NomeRolante
            id="hero-nome"
            texto={hero.h1}
            className="display-hero"
            style={{
              fontSize: 'min(calc(min(100vw - var(--gutter) * 2, var(--container)) / 5.36), 20rem)',
            }}
          />

          <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Papeis />
            <div data-hero-item className="flex flex-wrap gap-2.5 max-md:[&>*]:flex-1">
              <Button href={wa(MSG.padrao)} external>
                {hero.botoes.whatsapp}
              </Button>
              <Button href="/#projetos" variant="secondary">
                {hero.botoes.projetos}
              </Button>
            </div>
          </div>
        </div>

        <ProjectWheel pausado={pausado} />

        {/* Faixa do pé: logos da stack em carrossel + pausa de todo movimento automático (WCAG 2.2.2). */}
        <div
          data-hero-faixa
          className="absolute inset-x-0 bottom-0 z-[6] border-t border-linha bg-preto/92 py-3 backdrop-blur-[8px]"
        >
          <div className="container-site flex items-center gap-4 md:gap-6">
            <TechMarquee pausado={pausado} />
            <button
              type="button"
              aria-pressed={pausado}
              onClick={() => setPausado((v) => !v)}
              className="inline-flex h-11 shrink-0 items-center rounded-lg border border-linha px-3 font-mono text-xs text-texto-2 transition-colors hover:border-destaque hover:text-texto"
            >
              {pausado ? hero.pausa.continuar : hero.pausa.pausar}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
