import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Button } from '~/components/ui/Button'
import { DotSymbol } from '~/components/ui/DotSymbol'
import { IconeWhatsApp } from '~/components/ui/IconeWhatsApp'
import { PontosMouse } from '~/components/ui/PontosMouse'
import { fechamento } from '~/content/copy'
import { wa } from '~/lib/config'
import { gsap, SplitText, useGSAP } from '~/lib/gsap'
import { posicionarSimbolos, type PosSimbolo } from './fechamentoLayout'

const AZUL = '#2b59ff'
/** Quadrados da onda: 24px (16px abaixo de 768px). */
const CELULA = { desktop: 24, mobile: 16 }
/** Parte do avanço que a onda usa para subir do pé ao topo; o resto é o atraso por coluna e o ruído. */
const SUBIDA = 0.72
const ATRASO_COLUNA = 0.18
const RUIDO_CELULA = 0.06
/** Quanto do avanço cada quadrado leva para ficar azul por inteiro. */
const ACENDE = 0.06

const SIMBOLO_COR = '#ffffff'
const SIMBOLO_ALFA = 0.5
const SO_A_FORMA: Record<number, readonly number[]> = { 0: [0], 8: [8] }
const BOTAO_BRANCO = {
  '--btn-primario-fundo': '#ffffff',
  '--btn-primario-texto': '#0a0b0d',
  '--btn-fill': '#0a0b0d',
  '--btn-fill-texto': '#ffffff',
} as CSSProperties

/** Números pseudoaleatórios estáveis (a onda é a mesma a cada visita). */
function sorteio(semente: number) {
  let s = semente
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

/**
 * CTA azul do fim da /projetos (rodada 30). O da home (`Fechamento`, com as frases e o pin) não
 * muda. Aqui o fundo vira azul em pixels antes do texto: um canvas com uma grade de quadrados de
 * 24px (16px no mobile) acende em azul #2B59FF em onda, de baixo para cima, com atraso aleatório por
 * coluna e um ruído leve por quadrado, ligado ao scroll (ScrollTrigger, scrub 0.6, do topo da seção
 * a 90% da tela até 30%). Só com o bloco 100% azul entram o título (SplitText em linhas, 0.8s), o
 * texto e o botão do WhatsApp; ao rolar de volta, a onda e o texto se desfazem.
 * - Desempenho: sem loop próprio; o canvas só redesenha no `onUpdate` do tween do scroll (fora do
 *   trecho nada roda). DPR no máximo 2; o tamanho é medido só no ResizeObserver.
 * - Por cima do azul, os pontos que reagem ao mouse e os símbolos `</>` e tela, como no CTA da home.
 * - Movimento reduzido: sem onda; o fundo já é azul e o texto entra com fade.
 */
export function FechamentoPixels({ mensagem }: { mensagem: string }) {
  const raiz = useRef<HTMLElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const camada = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  const [simbolos, setSimbolos] = useState<PosSimbolo[]>([])
  const [cheio, setCheio] = useState(false)
  const cheioRef = useRef(false)

  const marcarCheio = (v: boolean) => {
    if (v === cheioRef.current) return
    cheioRef.current = v
    setCheio(v)
  }

  // Símbolos: posição medida (só no ResizeObserver).
  useEffect(() => {
    const c = camada.current
    const t = conteudo.current
    if (!c || !t) return
    const ro = new ResizeObserver(() => {
      const nova = posicionarSimbolos(c, t)
      setSimbolos((atual) => (JSON.stringify(atual) === JSON.stringify(nova) ? atual : nova))
    })
    ro.observe(c)
    return () => ro.disconnect()
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cv = tela.current!
        const ctx = cv.getContext('2d')!
        const estado = { p: 0 }
        let grade = { cols: 0, rows: 0, cel: 24, limiar: new Float32Array(0), dpr: 1, w: 0, h: 0 }

        // Limiar de cada quadrado: altura a partir do pé + atraso da coluna + ruído.
        const montar = (w: number, h: number) => {
          const cel = w < 768 ? CELULA.mobile : CELULA.desktop
          const cols = Math.ceil(w / cel)
          const rows = Math.ceil(h / cel)
          const dpr = Math.min(window.devicePixelRatio || 1, 2)
          cv.width = Math.round(w * dpr)
          cv.height = Math.round(h * dpr)
          const rnd = sorteio(7)
          const atraso = Array.from({ length: cols }, () => rnd() * ATRASO_COLUNA)
          const limiar = new Float32Array(cols * rows)
          for (let r = 0; r < rows; r++)
            for (let c = 0; c < cols; c++) {
              const doPe = (rows - 1 - r) / Math.max(rows - 1, 1)
              limiar[r * cols + c] = doPe * SUBIDA + atraso[c] + rnd() * RUIDO_CELULA
            }
          grade = { cols, rows, cel, limiar, dpr, w, h }
        }

        const desenhar = () => {
          const { cols, rows, cel, limiar, dpr, w, h } = grade
          const p = estado.p
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.clearRect(0, 0, w, h)
          ctx.fillStyle = AZUL
          if (p >= 0.999) {
            ctx.globalAlpha = 1
            ctx.fillRect(0, 0, w, h)
            return
          }
          for (let r = 0; r < rows; r++)
            for (let c = 0; c < cols; c++) {
              const a = (p - limiar[r * cols + c]) / ACENDE
              if (a <= 0) continue
              ctx.globalAlpha = a >= 1 ? 1 : a
              ctx.fillRect(c * cel, r * cel, cel, cel)
            }
          ctx.globalAlpha = 1
        }

        const ro = new ResizeObserver(([e]) => {
          montar(e.contentRect.width, e.contentRect.height)
          desenhar()
        })
        ro.observe(cv)

        // Texto: escondido até o azul fechar.
        const h2 = conteudo.current!.querySelector('h2')!
        const split = SplitText.create(h2, { type: 'lines', mask: 'lines' })
        const resto = conteudo.current!.querySelectorAll('[data-cta-resto]')
        gsap.set(camada.current, { autoAlpha: 0 })
        const entrada = gsap
          .timeline({ paused: true })
          .from(split.lines, { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.08 })
          .from(
            resto,
            { autoAlpha: 0, y: 16, duration: 0.6, ease: 'power3.out', stagger: 0.08 },
            0.2,
          )
          .to(camada.current, { autoAlpha: 1, duration: 0.6, ease: 'power1.out' }, 0)
        entrada.progress(1).progress(0)

        gsap.to(estado, {
          p: 1,
          ease: 'none',
          scrollTrigger: { trigger: raiz.current, start: 'top 90%', end: 'top 30%', scrub: 0.6 },
          onUpdate: () => {
            desenhar()
            if (estado.p >= 0.999 && !cheioRef.current) {
              marcarCheio(true)
              entrada.play()
            } else if (estado.p < 0.97 && cheioRef.current) {
              marcarCheio(false)
              entrada.reverse()
            }
          },
        })

        return () => {
          ro.disconnect()
          split.revert()
          marcarCheio(false)
        }
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        marcarCheio(true)
        gsap.from(conteudo.current, {
          autoAlpha: 0,
          duration: 0.6,
          scrollTrigger: { trigger: raiz.current, start: 'top 75%', once: true },
        })
      })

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
      className="relative grid min-h-svh place-items-center overflow-clip bg-preto py-28 text-branco motion-reduce:bg-azul"
    >
      <canvas ref={tela} aria-hidden className="absolute inset-0 size-full motion-reduce:hidden" />
      {/* Por cima do azul: pontos que reagem ao mouse e os símbolos `</>` e tela (decorativos). */}
      <div ref={camada} aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
        <PontosMouse alvo={raiz} ligado={() => cheioRef.current} />
        {simbolos.map((s) => (
          <DotSymbol
            key={`${s.forma}-${s.x}-${s.y}-${s.p}-${s.n}`}
            ativo={cheio ? s.forma : -1}
            formas={SO_A_FORMA[s.forma]}
            secao={camada}
            cor={SIMBOLO_COR}
            alfa={SIMBOLO_ALFA}
            alvo={raiz}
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
        <h2 id="contato-titulo" className={display}>
          {fechamento.frase2}
        </h2>
        <div data-cta-resto className="mt-5 flex flex-col items-center gap-8 md:mt-7">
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
    </section>
  )
}
