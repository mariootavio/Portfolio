import clsx from 'clsx'
import { Fragment, lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { PontosMouse } from '~/components/ui/PontosMouse'
import { fechamento } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { registrarLoop } from '~/lib/loop'
import { VIRADA } from '~/lib/viradas'
import { FechamentoFundo } from './FechamentoFundo'

/** Objetos 3D do banner (rodada 19): chunk próprio, só quando a seção chega perto da tela. */
const ObjetosCta = lazy(() => import('~/components/three/ObjetosCta'))

/** O fundo do banner só desenha com o banner visível (o GSAP o deixa `visibility: hidden` até o
 *  azul nascer). Sem pin (movimento reduzido) ele fica sempre visível. */
const bannerVisivel = () =>
  document.querySelector<HTMLElement>('[data-banner-fundo]')?.style.visibility !== 'hidden'

function temWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

/**
 * Carrega os objetos 3D quando a seção fica a 400px da tela (fora do bundle inicial). Decide
 * mobile (< 768px: 3 objetos, sem paralaxe) e movimento reduzido (1 quadro parado).
 */
function useObjetos3D(raiz: React.RefObject<HTMLElement | null>) {
  const [estado, setEstado] = useState<{ mobile: boolean; reduzido: boolean } | null>(null)
  useEffect(() => {
    const el = raiz.current
    if (!el || !temWebGL()) return
    const mq = window.matchMedia('(max-width: 767.98px)')
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)')
    let perto = false
    const atualizar = () => {
      if (perto) setEstado({ mobile: mq.matches, reduzido: reduz.matches })
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        perto = true
        atualizar()
        io.disconnect()
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    mq.addEventListener('change', atualizar)
    reduz.addEventListener('change', atualizar)
    return () => {
      io.disconnect()
      mq.removeEventListener('change', atualizar)
      reduz.removeEventListener('change', atualizar)
    }
  }, [raiz])
  return estado
}

/** Cada palavra em duas camadas: névoa embaixo e branco por cima (acende só com opacity). */
function Palavras({ texto }: { texto: string }) {
  // O espaço fica fora do inline-block (dentro dele, colapsaria).
  return texto.split(' ').map((p, i, arr) => (
    <Fragment key={i}>
      <span className="relative inline-block">
        <span className="text-nevoa motion-reduce:text-branco">{p}</span>
        <span
          data-acende
          aria-hidden
          className="absolute inset-0 text-branco opacity-0 motion-reduce:hidden"
        >
          {p}
        </span>
      </span>
      {i < arr.length - 1 && ' '}
    </Fragment>
  ))
}

const BOTAO_BRANCO = {
  '--btn-primario-fundo': '#ffffff',
  '--btn-primario-texto': '#0a0b0d',
  '--btn-fill': '#0a0b0d',
  '--btn-fill-texto': '#ffffff',
} as CSSProperties

/**
 * Frases + banner CTA `#contato` (rodada 4, 08/12; COPY §2.8, rascunho). Seção presa (pin) por
 * ~200% da tela (160% abaixo de 1024px), fundo preto, tudo num timeline com `scrub`:
 * 1. "Tem um projeto em mente?": as palavras acendem uma a uma (névoa → branco, por opacity);
 * 2. a frase 1 sobe e some; a frase 2 entra de baixo, já acendendo;
 * 3. um retângulo azul (raio 24) aparece atrás da frase e cresce até a tela inteira (clip-path
 *    inset com o raio indo a 0) e vira o banner: frase em branco, texto e o botão branco
 *    "Chamar no WhatsApp".
 * Fundo das frases (rodada 5, `FechamentoFundo`): os 4 símbolos de pontos, capas e pílulas em 3
 * profundidades com paralaxe e flutuação (loop único, `lib/loop.ts`). Fundo do banner (rodada 19):
 * pontos brancos que acendem em volta do mouse (`PontosMouse`) e objetos 3D em linhas (`ObjetosCta`).
 * Só transform, opacity e clip-path. Movimento reduzido: sem pin, as duas frases e o banner um
 * embaixo do outro (classes `motion-safe:`/`motion-reduce:`), fundo parado.
 */
/** Posição e tamanho de `el` relativos a `raiz`, por offsets (ignora transforms). */
function relativo(el: HTMLElement, raiz: HTMLElement) {
  let x = 0
  let y = 0
  let e: HTMLElement | null = el
  while (e && e !== raiz) {
    x += e.offsetLeft
    y += e.offsetTop
    e = e.offsetParent as HTMLElement | null
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

export function Fechamento({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  const objetos = useObjetos3D(raiz)

  useGSAPOcioso(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        {
          desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const q = gsap.utils.selector(raiz)
          const [f1, f2] = q('[data-frase]') as HTMLElement[]
          const fundo = q('[data-banner-fundo]')[0] as HTMLElement
          const cta = q('[data-cta]')
          const cursor = q('[data-cursor-cta]')[0] as HTMLElement
          const acende1 = f1.querySelectorAll('[data-acende]')
          const acende2 = f2.querySelectorAll('[data-acende]')
          const palco = q('[data-palco]')[0] as HTMLElement
          const profs = q('[data-prof]') as HTMLElement[]
          const flutua = q('[data-flutua]') as HTMLElement[]
          const simbolos = () => q('[data-simbolo]') as HTMLElement[]
          const assets = q('[data-asset]') as HTMLElement[]
          // O brilho pode estar desligado (BRILHO_CTA, rodada 10): sem ele, o tween vai num objeto vazio.
          const brilho = q('[data-brilho]')[0] ?? {}

          // Geometria medida no refresh (offsets ignoram transforms; nada é lido por quadro).
          let W = 0
          let H = 0
          let cur = { x: 0, y: 0, w: 0, h: 0 }
          let fr = { x: 0, y: 0, w: 0, h: 0 }
          const medir = () => {
            // No refresh (pin desfeito): retângulos reais, com o deslocamento da frase 2 zerado só
            // durante a leitura. A frase usa o retângulo do texto (Range), não o da caixa do h2.
            const yp = gsap.getProperty(f2, 'yPercent')
            gsap.set(f2, { yPercent: 0 })
            const P = palco.getBoundingClientRect()
            const C = cursor.getBoundingClientRect()
            const faixa = document.createRange()
            faixa.selectNodeContents(f2)
            const F = faixa.getBoundingClientRect()
            gsap.set(f2, { yPercent: yp })
            W = P.width
            H = P.height
            cur = { x: C.left - P.left, y: C.top - P.top, w: C.width, h: C.height }
            fr = { x: F.left - P.left, y: F.top - P.top, w: F.width, h: F.height }
          }
          medir()
          // Recorte do azul em números (4 insets + raio), escrito no onUpdate: interpolar o texto do
          // clip-path desalinhava os números (o navegador normaliza a string e o raio virava inset).
          const g = { t: 0, r: 0, b: 0, l: 0, raio: 0 }
          const aplicar = () => {
            fundo.style.clipPath = `inset(${g.t.toFixed(1)}px ${g.r.toFixed(1)}px ${g.b.toFixed(1)}px ${g.l.toFixed(1)}px round ${g.raio.toFixed(1)}px)`
          }
          // Cada asset foge para fora da tela, na direção oposta ao centro (onde está o cursor).
          const fuga = (el: HTMLElement, eixo: 'x' | 'y') => {
            const p = relativo(el, palco)
            const dx = p.x + p.w / 2 - W / 2
            const dy = p.y + p.h / 2 - H / 2
            const d = Math.hypot(dx, dy) || 1
            const dist = Math.max(W, H) * 0.75
            return ((eixo === 'x' ? dx : dy) / d) * dist
          }

          gsap.set(f2, { yPercent: 60, autoAlpha: 0 })
          gsap.set(fundo, { autoAlpha: 0 })
          gsap.set(cta, { y: 16, autoAlpha: 0 })

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: raiz.current,
              start: 'top top',
              end: ctx.conditions!.desktop ? '+=200%' : '+=160%',
              pin: palco,
              // Rodada 11: anticipatePin evita o quadro de atraso ao prender (rolagem rápida).
              anticipatePin: 1,
              scrub: 0.6,
              invalidateOnRefresh: true,
              onRefreshInit: medir,
              // will-change nos assets só enquanto a seção está presa.
              onToggle: (self) => palco.toggleAttribute('data-preso', self.isActive),
            },
          })
          tl.to(acende1, { opacity: 1, duration: 0.05, stagger: 0.05 }, 0)
            .to(f1, { yPercent: -60, autoAlpha: 0, duration: 0.12, ease: 'power1.in' }, 0.28)
            .to(f2, { yPercent: 0, autoAlpha: 1, duration: 0.12, ease: 'power1.out' }, 0.39)
            .to(acende2, { opacity: 1, duration: 0.04, stagger: 0.04 }, 0.42)
            // O "_" pisca 2 vezes quando a frase acende.
            .to(
              cursor,
              { opacity: 0, duration: 0.008, repeat: 3, yoyo: true, repeatDelay: 0.012 },
              0.5,
            )
            // O azul nasce exatamente sobre o "_" (o "_" some por baixo dele)…
            .set(fundo, { autoAlpha: 1 }, 0.56)
            .set(cursor, { opacity: 0 }, 0.561)
            // 1) estica na horizontal até a largura da frase (25% do trecho);
            .fromTo(
              g,
              {
                t: () => cur.y,
                r: () => W - cur.x - cur.w,
                b: () => H - cur.y - cur.h,
                l: () => cur.x,
                raio: 2,
              },
              {
                t: () => cur.y,
                r: () => W - fr.x - fr.w,
                b: () => H - cur.y - cur.h,
                l: () => fr.x,
                raio: 8,
                duration: 0.08,
                ease: 'power2.inOut',
                immediateRender: false,
                onUpdate: aplicar,
              },
              0.56,
            )
            // 2) cresce em todas as direções até cobrir a tela (raio 8 → 0).
            .to(
              g,
              {
                t: 0,
                r: 0,
                b: 0,
                l: 0,
                raio: 0,
                duration: 0.24,
                ease: 'power2.inOut',
                onUpdate: aplicar,
              },
              0.64,
            )
            .to(brilho, { scale: 2.6, duration: 0.24, ease: 'power2.inOut' }, 0.64)
            // Os assets fogem do cursor para fora da tela e somem quando o azul começa a crescer.
            .to(
              assets,
              {
                x: (_: number, el: HTMLElement) => fuga(el, 'x'),
                y: (_: number, el: HTMLElement) => fuga(el, 'y'),
                autoAlpha: 0,
                duration: 0.14,
                ease: 'power2.in',
              },
              0.56,
            )
            // 3) com a tela azul: texto de apoio e botão (fade + y 16px).
            .to(cta, { y: 0, autoAlpha: 1, duration: 0.08, ease: 'power2.out' }, 0.9)
            .to({}, { duration: 0.02 })

          // Paralaxe (pelo progresso do pin) e flutuação lenta num único callback do ticker,
          // parado fora da tela: perto = mais rápido.
          const st = tl.scrollTrigger!
          const setP = profs.map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void)
          const setF = flutua.map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void)
          const PARALAXE = [-40, -100, -160]
          const PER = [9, 7.5, 6]
          let setS: ((v: number) => void)[] = []
          const parar = registrarLoop(palco, (t) => {
            const p = st.progress
            for (let k = 0; k < setP.length; k++) {
              setP[k](PARALAXE[k] * p)
              setF[k](8 * Math.sin((t * Math.PI * 2) / PER[k] + k * 1.7))
            }
            // Símbolos (±60px): entram depois, no ocioso; os setters são criados quando chegam.
            if (setS.length < 4)
              setS = simbolos().map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void)
            for (let i = 0; i < setS.length; i++) setS[i]((i < 2 ? -60 : 60) * p)
          })
          return () => parar()
        },
      )
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const display =
    'font-display text-[clamp(2.5rem,7vw,7.5rem)] leading-[0.92] font-extrabold uppercase [font-stretch:62%] text-balance'

  return (
    <section
      ref={raiz}
      id="contato"
      data-theme="escuro"
      data-tema="escuro"
      aria-labelledby="contato-titulo"
      className={clsx(virada && VIRADA, 'relative bg-preto text-branco')}
    >
      <div
        ref={palco}
        data-palco
        className="relative motion-safe:h-svh motion-safe:min-h-[560px] motion-safe:overflow-clip"
      >
        <FechamentoFundo />

        {/* Frase 1 */}
        <div className="container-site grid place-items-center text-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          <p data-frase className={display}>
            <Palavras texto={fechamento.frase1} />
          </p>
        </div>

        {/* Banner: o fundo azul cresce atrás da frase 2 e vira o CTA. */}
        <div className="relative grid place-items-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          {/* Rodada 19: fundo em 2 camadas, as duas decorativas e sem clique: a grade de pontos que
              reage ao mouse (canvas 2D) e os objetos 3D em linhas (lazy). O recorte do azul vale
              para as duas. */}
          <div
            data-banner-fundo
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-clip bg-azul"
          >
            <PontosMouse alvo={palco} calma={conteudo} ligado={bannerVisivel} />
            {objetos && (
              <Suspense fallback={null}>
                <ObjetosCta
                  alvo={palco}
                  ligado={bannerVisivel}
                  calma={conteudo}
                  mobile={objetos.mobile}
                  reduzido={objetos.reduzido}
                />
              </Suspense>
            )}
          </div>
          <div
            ref={conteudo}
            className="relative container-site flex flex-col items-center text-center"
          >
            <h2 id="contato-titulo" data-frase className={display}>
              <Palavras texto={fechamento.frase2} />
              <span
                data-cursor-cta
                aria-hidden
                className="ml-[0.04em] inline-block h-[0.12em] w-[0.42em] bg-azul align-baseline"
              />
            </h2>
            {/* Rodada 9: frase, subtítulo e botão num bloco só, em fluxo: 28px (20px no mobile) entre o
                título e o subtítulo, 32px até o botão. */}
            <div data-cta className="mt-5 flex flex-col items-center gap-8 md:mt-7">
              <p className="max-w-[46ch] text-lg text-branco/85 md:text-xl">{fechamento.texto}</p>
              <Button
                href={wa(MSG.cta)}
                external
                iconeInicio={<IconeWhatsApp className="size-[18px]" />}
                className="h-14! px-7! text-base!"
                style={BOTAO_BRANCO}
              >
                {fechamento.botao}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
