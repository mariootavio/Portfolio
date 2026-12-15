import clsx from 'clsx'
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { DotSymbol } from '~/components/ui/DotSymbol'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { PontosMouse } from '~/components/ui/PontosMouse'
import { fechamento } from '~/content/copy'
import { MSG, wa } from '~/lib/config'
import { gsap } from '~/lib/gsap'
import { useGSAPOcioso } from '~/lib/useGSAPOcioso'
import { registrarLoop } from '~/lib/loop'
import { VIRADA } from '~/lib/viradas'
import { FechamentoFundo } from './FechamentoFundo'
import { espalharAssets, posicionarSimbolos, type PosSimbolo } from './fechamentoLayout'

/** O fundo do banner só desenha com o banner visível (o GSAP o deixa `visibility: hidden` até o
 *  azul nascer). Sem pin (movimento reduzido) ele fica sempre visível. */
const bannerVisivel = () =>
  document.querySelector<HTMLElement>('[data-banner-fundo]')?.style.visibility !== 'hidden'

/** Pontos dos símbolos do banner: brancos a 50% (rodada 24; 40% na 23). */
const SIMBOLO_COR = '#ffffff'
const SIMBOLO_ALFA = 0.5
/** Parte da timeline em que o azul já cobre a tela: os símbolos se montam a partir daí. */
const CHEIO = 0.88
/** Cada símbolo pré-amostra só a própria forma (array estável por forma). */
const SO_A_FORMA: Record<number, readonly number[]> = { 0: [0], 8: [8] }

/**
 * TESTE (rodadas 25 e 26): os dois títulos da fase preta numa caixa com blur (`.titulo-vidro` em
 * index.css, a mesma classe): "Tem um projeto em mente?" e, na rodada 26, "Vamos tirar
 * ele do papel." (camada atrás do texto, que some com fade no início da transição para o azul).
 * Os itens da fase preta passam atrás delas (sem área reservada em volta das frases; os que ficam
 * atrás vão a no máximo 0,6 de opacidade). `false` volta ao título solto da rodada 24 (névoa →
 * branco e ~60px livres em volta das frases).
 */
const TITLE_GLASS = true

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
 * 3. o "_" azul pisca; um retângulo azul nasce sobre ele, estica até a largura da frase e cresce
 *    até a tela inteira (clip-path inset com o raio indo a 0) e vira o banner: frase em branco,
 *    texto e o botão branco "Chamar no WhatsApp". (A rodada 21 trocou por um painel subindo da
 *    borda de baixo; a rodada 23 voltou a esta, igual à da rodada 20.)
 * Fundo das frases (rodada 5, `FechamentoFundo`): todas as capturas e tecnologias, espalhadas pela
 * seção inteira fora da área das frases (`espalharAssets`), em 3 profundidades com paralaxe e
 * flutuação (loop único, `lib/loop.ts`). Fundo do banner (rodadas 19, 21, 23 e 24): pontos brancos
 * que acendem em volta do mouse na seção inteira (`PontosMouse`) e os símbolos `</>` e tela com
 * cursor de "O que eu faço" (`DotSymbol`, posição e tamanho em `fechamentoLayout.ts`), que se
 * montam quando o azul cobre a tela e são empurrados pelo mouse como lá. Sem three.js nesta seção.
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

/** `mensagem`: texto do WhatsApp do botão (padrão `MSG.cta`; a /projetos usa `MSG.projetos`). */
export function Fechamento({ virada, mensagem = MSG.cta }: { virada?: boolean; mensagem?: string }) {
  const raiz = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const banner = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  // Símbolos do banner: posição (medida) e se o azul já cobre a tela (aí os pontos se montam).
  const [simbolos, setSimbolos] = useState<PosSimbolo[]>([])
  const [cheio, setCheio] = useState(false)
  const cheioRef = useRef(false)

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
    const caixa = raiz.current?.querySelector('[data-saida1]')
    // Sem pin, as frases ficam empilhadas: os itens vão em volta da frase 1 (com a caixa com blur,
    // também atrás dela), fora do banner.
    const ro = new ResizeObserver(() => {
      posicionar()
      if (palco.current && frase && caixa && banner.current)
        espalharAssets(
          palco.current,
          TITLE_GLASS ? [] : [frase],
          [0, 0, 0],
          [banner.current],
          TITLE_GLASS ? [caixa] : [],
        )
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
          // Bloco da frase 1 (a caixa com blur, ou só o texto): é ele que sai.
          const saida1 = q('[data-saida1]')[0] as HTMLElement
          // Caixa com blur da frase 2 (rodada 26; só com TITLE_GLASS).
          const vidro2 = q('[data-vidro2]')[0] as HTMLElement | undefined
          const fundo = q('[data-banner-fundo]')[0] as HTMLElement
          const cta = q('[data-cta]')
          const cursor = q('[data-cursor-cta]')[0] as HTMLElement
          const acende1 = f1.querySelectorAll('[data-acende]')
          const acende2 = f2.querySelectorAll('[data-acende]')
          const palco = q('[data-palco]')[0] as HTMLElement
          const profs = q('[data-prof]') as HTMLElement[]
          const flutua = q('[data-flutua]') as HTMLElement[]
          const assets = q('[data-asset]') as HTMLElement[]
          // Rodada 24: no mobile a paralaxe é 60% da do desktop (a tela é baixa e o texto ocupa o
          // meio; com o desktop, a faixa livre em volta do texto ficava grande demais).
          const PARALAXE = ctx.conditions!.desktop ? [-40, -100, -160] : [-24, -60, -96]
          // A fuga começa em 56% da timeline: até lá cada profundidade sobe no máximo isto.
          const SUBIDA = PARALAXE.map((v) => v * 0.56)

          // Geometria medida no refresh (offsets ignoram transforms; nada é lido por quadro).
          let W = 0
          let H = 0
          let cur = { x: 0, y: 0, w: 0, h: 0 }
          let fr = { x: 0, y: 0, w: 0, h: 0 }
          const medir = () => {
            // No refresh (pin desfeito): retângulos reais, com o deslocamento das frases e do CTA
            // zerado só durante a leitura. A frase usa o retângulo do texto (Range), não o da
            // caixa do h2.
            const yp1 = gsap.getProperty(saida1, 'yPercent')
            const yp = gsap.getProperty(f2, 'yPercent')
            const yc = gsap.getProperty(cta[0], 'y')
            gsap.set([saida1, f2], { yPercent: 0 })
            gsap.set(cta, { y: 0 })
            const P = palco.getBoundingClientRect()
            const C = cursor.getBoundingClientRect()
            const faixa = document.createRange()
            faixa.selectNodeContents(f2)
            const F = faixa.getBoundingClientRect()
            // Símbolos do banner e itens da fase preta (rodada 23), com o texto na posição final.
            posicionar()
            // Rodada 25: com a caixa com blur, nada reservado; atrás da caixa e da frase 2, mais apagado.
            espalharAssets(
              palco,
              TITLE_GLASS ? [] : [f1, f2],
              SUBIDA,
              [],
              TITLE_GLASS && vidro2 ? [saida1, vidro2] : [],
            )
            gsap.set(saida1, { yPercent: yp1 })
            gsap.set(f2, { yPercent: yp })
            gsap.set(cta, { y: yc })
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
          if (vidro2) gsap.set(vidro2, { autoAlpha: 0 })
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
            .to(saida1, { yPercent: -60, autoAlpha: 0, duration: 0.12, ease: 'power1.in' }, 0.28)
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
          // parado fora da tela: perto = mais rápido. Também liga os símbolos do banner quando o
          // azul cobre a tela (e desliga ao voltar).
          // Rodada 26: a caixa com blur da frase 2 entra junto com ela (só o fade; o texto segue a
          // animação dele) e some com fade logo antes do azul nascer no "_", para não cobrir a
          // transição. Ela não mexe no layout (camada atrás do texto), então o banner fica igual.
          if (vidro2)
            tl.to(vidro2, { autoAlpha: 1, duration: 0.12, ease: 'power1.out' }, 0.39).to(
              vidro2,
              { autoAlpha: 0, duration: 0.03 },
              0.535,
            )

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
          {/* Rodada 25 (teste, `TITLE_GLASS`): a frase numa caixa com blur; a caixa sai junto. */}
          <div data-saida1 className={clsx(TITLE_GLASS && 'titulo-vidro titulo-vidro--envolve')}>
            <p data-frase className={display}>
              {/* Rodada 27: de volta ao cinza → branco palavra por palavra (o mesmo da frase 2), também
                dentro da caixa com blur. */}
              <Palavras texto={fechamento.frase1} />
            </p>
          </div>
        </div>

        {/* Banner: o fundo azul cresce atrás da frase 2 e vira o CTA. */}
        <div className="relative grid place-items-center motion-safe:absolute motion-safe:inset-0 motion-reduce:py-24">
          {/* Rodadas 21, 23 e 24: fundo em 2 camadas, as duas decorativas e sem clique: a grade de
              pontos que reage ao mouse (canvas 2D) e os 2 símbolos de "O que eu faço" (`</>` e
              tela com cursor, `DotSymbol`) na mesma grade, empurrados pelo mouse como lá. O recorte
              do azul vale para as duas. */}
          <div
            ref={banner}
            data-banner-fundo
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-clip bg-azul"
          >
            <PontosMouse alvo={palco} ligado={bannerVisivel} />
            {simbolos.map((s) => (
              <DotSymbol
                // A posição entra na chave: o DotSymbol prende os pontos à malha ao montar.
                key={`${s.forma}-${s.x}-${s.y}-${s.p}-${s.n}`}
                ativo={cheio ? s.forma : -1}
                formas={SO_A_FORMA[s.forma]}
                secao={banner}
                cor={SIMBOLO_COR}
                alfa={SIMBOLO_ALFA}
                alvo={palco}
                passo={s.p}
                matriz={s.n}
                className="absolute"
                style={{ left: s.x, top: s.y, width: s.s, height: s.s }}
              />
            ))}
          </div>
          <div
            ref={conteudo}
            className="relative container-site flex flex-col items-center text-center"
          >
            <div className="relative">
              {TITLE_GLASS && (
                <div
                  data-vidro2
                  aria-hidden
                  className="titulo-vidro titulo-vidro--fundo pointer-events-none absolute motion-reduce:hidden"
                />
              )}
              <h2 id="contato-titulo" data-frase className={clsx(display, 'relative')}>
                <Palavras texto={fechamento.frase2} />
                <span
                  data-cursor-cta
                  aria-hidden
                  className="ml-[0.04em] inline-block h-[0.12em] w-[0.42em] bg-azul align-baseline"
                />
              </h2>
            </div>
            {/* Rodada 9: frase, subtítulo e botão num bloco só, em fluxo: 28px (20px no mobile) entre o
                título e o subtítulo, 32px até o botão. */}
            <div data-cta className="mt-5 flex flex-col items-center gap-8 md:mt-7">
              <p className="max-w-[46ch] text-lg text-branco/85 md:text-xl">{fechamento.texto}</p>
              <Button
                href={wa(mensagem)}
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
