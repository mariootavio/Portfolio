import clsx from 'clsx'
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { DotSymbol, type BrilhoPontos } from '~/components/ui/DotSymbol'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { PontosMouse } from '~/components/ui/PontosMouse'
import { fechamento } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { registrarLoop } from '~/lib/loop'
import { VIRADA } from '~/lib/viradas'
import { FechamentoFundo } from './FechamentoFundo'
import { ocultarAssetsNoTexto, posicionarSimbolos, type PosSimbolo } from './fechamentoLayout'

/** O fundo do banner só desenha com o banner visível (o GSAP o deixa `visibility: hidden` até o
 *  azul nascer). Sem pin (movimento reduzido) ele fica sempre visível. */
const bannerVisivel = () =>
  document.querySelector<HTMLElement>('[data-banner-fundo]')?.style.visibility !== 'hidden'

/** Pontos dos símbolos do banner: brancos a 35%; perto do cursor, como a grade (rodada 21). */
const SIMBOLO_COR = '#ffffff'
const SIMBOLO_ALFA = 0.35
/** Parte da timeline em que o azul já cobre a tela: os símbolos se montam a partir daí. */
const CHEIO = 0.88
/** Cada símbolo pré-amostra só a própria forma (array estável por forma). */
const SO_A_FORMA: Record<number, readonly number[]> = { 9: [9], 10: [10] }

const mesmaPosicao = (a: PosSimbolo[], b: PosSimbolo[]) => JSON.stringify(a) === JSON.stringify(b)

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
 * 3. o "_" (branco desde a rodada 21) pisca; o azul sobe da borda de baixo como um painel de cantos
 *    de cima arredondados (clip-path inset, raio 48 → 0) até a tela inteira e vira o banner: frase
 *    em branco, texto e o botão branco "Chamar no WhatsApp". Na fase preta não há destaque azul.
 * Fundo das frases (rodada 5, `FechamentoFundo`): capas e pílulas espalhadas fora da área do texto,
 * em 3 profundidades com paralaxe e flutuação (loop único, `lib/loop.ts`). Fundo do banner
 * (rodadas 19 e 21): pontos brancos que acendem em volta do mouse (`PontosMouse`) e os símbolos de
 * pontos dev e tela (`DotSymbol`, posição em `fechamentoLayout.ts`), que se montam quando o azul cobre
 * a tela. Sem three.js nesta seção.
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
  const banner = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  // Símbolos do banner: posição (medida) e se o azul já cobre a tela (aí os pontos se montam).
  const [simbolos, setSimbolos] = useState<PosSimbolo[]>([])
  const [cheio, setCheio] = useState(false)
  const cheioRef = useRef(false)
  const [brilho] = useState<BrilhoPontos>(() => ({
    alvo: palco,
    raio: 170,
    aceso: 0.9,
    escala: 1.6,
  }))

  const marcarCheio = (v: boolean) => {
    if (v === cheioRef.current) return
    cheioRef.current = v
    setCheio(v)
  }
  const posicionar = () => {
    if (!banner.current || !conteudo.current) return
    const nova = posicionarSimbolos(banner.current, conteudo.current)
    setSimbolos((atual) => (mesmaPosicao(atual, nova) ? atual : nova))
  }

  // Movimento reduzido: sem pin nem timeline; banner sempre visível, símbolos já montados (parados).
  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches || !palco.current) return
    marcarCheio(true)
    const frase = raiz.current?.querySelector('[data-frase]')
    const ro = new ResizeObserver(() => {
      posicionar()
      if (palco.current && frase) ocultarAssetsNoTexto(palco.current, [frase], [0, 0, 0])
    })
    ro.observe(palco.current)
    return () => ro.disconnect()
    // posicionar e marcarCheio só usam refs e setters estáveis.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
          const assets = q('[data-asset]') as HTMLElement[]
          const PARALAXE = [-40, -100, -160]
          // A fuga começa em 56% da timeline: até lá cada profundidade sobe no máximo isto.
          const SUBIDA = PARALAXE.map((v) => v * 0.56)

          // Geometria medida no refresh (offsets ignoram transforms; nada é lido por quadro).
          let W = 0
          let H = 0
          const medir = () => {
            const P = palco.getBoundingClientRect()
            W = P.width
            H = P.height
            // Símbolos do banner: o texto é medido na posição final (frase 2 e CTA sem o
            // deslocamento de entrada, zerado só durante a leitura).
            const yp = gsap.getProperty(f2, 'yPercent')
            const yc = gsap.getProperty(cta[0], 'y')
            gsap.set(f2, { yPercent: 0 })
            gsap.set(cta, { y: 0 })
            posicionar()
            // Fase preta: itens que cairiam atrás das frases ficam fora neste tamanho de tela.
            ocultarAssetsNoTexto(palco, [f1, f2], SUBIDA)
            gsap.set(f2, { yPercent: yp })
            gsap.set(cta, { y: yc })
          }
          medir()
          // Recorte do azul (rodada 21): sobe da borda de baixo como um painel de cantos de cima
          // arredondados (inset de cima de 100% → 0, raio 48 → 0). Antes nascia do "_" e esticava
          // num retângulo atrás da frase (o destaque azul saiu da fase preta).
          const g = { t: 0, raio: 48 }
          const aplicar = () => {
            fundo.style.clipPath = `inset(${g.t.toFixed(1)}px 0px 0px 0px round ${g.raio.toFixed(1)}px ${g.raio.toFixed(1)}px 0px 0px)`
          }
          // Cada asset foge para fora da tela, na direção oposta ao centro (onde está o texto).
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
            // O "_" (branco) pisca 2 vezes quando a frase acende e fica.
            .to(
              cursor,
              { opacity: 0, duration: 0.008, repeat: 3, yoyo: true, repeatDelay: 0.012 },
              0.5,
            )
            // O azul sobe da borda de baixo até cobrir a tela (raio 48 → 0).
            .set(fundo, { autoAlpha: 1 }, 0.56)
            .fromTo(
              g,
              { t: () => H, raio: 48 },
              {
                t: 0,
                raio: 0,
                duration: 0.32,
                ease: 'power2.inOut',
                immediateRender: false,
                onUpdate: aplicar,
              },
              0.56,
            )
            // Os assets fogem para fora da tela quando o azul começa a subir.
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
          // parado fora da tela: perto = mais rápido. Também liga os símbolos do banner quando o
          // azul cobre a tela (e desliga ao voltar).
          const st = tl.scrollTrigger!
          const setP = profs.map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void)
          const setF = flutua.map((el) => gsap.quickSetter(el, 'y', 'px') as (v: number) => void)
          const PER = [9, 7.5, 6]
          const parar = registrarLoop(palco, (t) => {
            const p = st.progress
            for (let k = 0; k < setP.length; k++) {
              setP[k](PARALAXE[k] * p)
              setF[k](8 * Math.sin((t * Math.PI * 2) / PER[k] + k * 1.7))
            }
            marcarCheio(tl.progress() >= CHEIO)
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

        {/* Banner: o fundo azul sobe da borda de baixo e vira o CTA. */}
        <div className="relative grid place-items-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          {/* Rodada 21: fundo em 2 camadas, as duas decorativas e sem clique: a grade de pontos que
              reage ao mouse (canvas 2D) e 2 símbolos de pontos (dev e tela, `DotSymbol`) na mesma
              grade, que também acendem perto do cursor. O recorte do azul vale para as duas. */}
          <div
            ref={banner}
            data-banner-fundo
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-clip bg-azul"
          >
            <PontosMouse alvo={palco} calma={conteudo} ligado={bannerVisivel} />
            {simbolos.map((s) => (
              <DotSymbol
                key={s.forma}
                ativo={cheio ? s.forma : -1}
                formas={SO_A_FORMA[s.forma]}
                secao={banner}
                cor={SIMBOLO_COR}
                alfa={SIMBOLO_ALFA}
                brilho={brilho}
                className="absolute"
                style={{ left: s.x, top: s.y, width: s.s, height: s.s }}
              />
            ))}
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
                className="ml-[0.04em] inline-block h-[0.12em] w-[0.42em] bg-branco align-baseline"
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
