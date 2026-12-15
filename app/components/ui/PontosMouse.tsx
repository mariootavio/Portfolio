import { useEffect, useRef, type RefObject } from 'react'
import { prefersReducedMotion } from '~/lib/gsap'
import { registrarLoop } from '~/lib/loop'
import { seguirPonteiro } from '~/lib/ponteiro'

type Props = {
  /** Recebe o mouse (a seção inteira; o texto e o botão ficam por cima do canvas). */
  alvo: RefObject<HTMLElement | null>
  /** Enquanto devolver `false`, o loop não desenha (ex.: banner ainda escondido). */
  ligado?: () => boolean
  className?: string
}

const COR = '255,255,255'
const REPOUSO = 0.12
/** Rodada 21: destaque reforçado (antes 70%, raio 140 e 0,75 → 2px com queda quadrática). */
const ACESO = 0.9
const RAIO = 170
/** Raio do ponto (px CSS): em repouso igual ao `.fundo-pontos`; aceso, 2,2×. */
const R0 = 0.75
const R1 = R0 * 2.2
/** Queda suave do brilho (1 → 0 do centro à borda, sem quina nas duas pontas). */
const queda = (t: number) => (t >= 1 ? 0 : (1 - t * t) ** 2)
/** Onda do toque: a cada 7s uma faixa diagonal de 90px cruza a tela em 2.6s. */
const ONDA_CICLO = 7
const ONDA_DURA = 2.6
const ONDA_LARGO = 90
const ONDA_FORCA = 0.4

/**
 * Grade de pontos que reage ao mouse (rodada 19), no fundo azul do CTA final. Mesma grade do
 * `.fundo-pontos` (pontos a cada 13px, 10px abaixo de 1024px), brancos a 12%; num raio de 170px
 * em volta do cursor eles crescem até 2,2× e vão a 90% (rodada 21; queda suave, com o ponteiro
 * suavizado de `lib/ponteiro.ts`, que também faz a entrada e a saída do brilho). Sem cursor (toque), uma onda leve passa de tempos em
 * tempos. Rodada 24: o brilho vale igual na seção inteira (antes ficava a 15% na área do texto,
 * que no desktop é quase a faixa toda do meio). O canvas cobre 100% da seção, sem clique; o mouse
 * vem da seção, e a posição é relativa ao canvas (retângulo relido a cada movimento e também na
 * rolagem e no resize, `seguirPonteiro`).
 * Leveza: a grade em repouso é desenhada uma vez num canvas fora da tela; a cada quadro só a
 * região que mudou é recomposta (a do brilho anterior + a do novo). O loop é o único do site
 * (`registrarLoop`: ticker do GSAP, parado fora da tela) e não desenha nada sem mudança.
 * Movimento reduzido: só a grade parada.
 */
export function PontosMouse({ alvo, ligado, className }: Props) {
  const tela = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = tela.current
    const el = alvo.current
    if (!cv || !el) return
    const cx = cv.getContext('2d')
    if (!cx) return
    const reduz = prefersReducedMotion()
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const base = document.createElement('canvas')
    const bx = base.getContext('2d')!

    let W = 0
    let H = 0
    let G = 13
    let dpr = 1
    // Região suja do quadro anterior (precisa ser recomposta) e se a onda passou.
    let suja: [number, number, number, number] | null = null

    const ponto = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
      c.moveTo(x + r, y)
      c.arc(x, y, r, 0, Math.PI * 2)
    }

    const medir = () => {
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (!w || !h) return
      W = w
      H = h
      G = window.matchMedia('(min-width: 1024px)').matches ? 13 : 10
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const c of [cv, base]) {
        c.width = Math.round(W * dpr)
        c.height = Math.round(H * dpr)
      }
      bx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bx.clearRect(0, 0, W, H)
      bx.fillStyle = `rgba(${COR},${REPOUSO})`
      bx.beginPath()
      for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) ponto(bx, x, y, R0)
      bx.fill()
      cx.setTransform(1, 0, 0, 1, 0, 0)
      cx.clearRect(0, 0, cv.width, cv.height)
      cx.drawImage(base, 0, 0)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      suja = null
    }

    /** Recompõe a grade em repouso no retângulo (px CSS). */
    const limpar = ([l, t, r, b]: [number, number, number, number]) => {
      const x = Math.max(0, Math.floor(l * dpr))
      const y = Math.max(0, Math.floor(t * dpr))
      const w = Math.min(cv.width, Math.ceil(r * dpr)) - x
      const h = Math.min(cv.height, Math.ceil(b * dpr)) - y
      if (w <= 0 || h <= 0) return
      cx.setTransform(1, 0, 0, 1, 0, 0)
      cx.clearRect(x, y, w, h)
      cx.drawImage(base, x, y, w, h, x, y, w, h)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    /** Brilho g (0–1) num ponto: alfa e raio sobem juntos. */
    const acender = (x: number, y: number, g: number) => {
      if (g < 0.02) return
      cx.globalAlpha = (REPOUSO + (ACESO - REPOUSO) * g) / ACESO
      cx.beginPath()
      ponto(cx, x, y, R0 + (R1 - R0) * g)
      cx.fill()
    }

    const ponteiro = fino && !reduz ? seguirPonteiro(el, { referencia: cv, soMouse: true }) : null
    let parado = true

    const quadro = (t: number) => {
      if (ligado && !ligado()) return
      const mexe = ponteiro ? ponteiro.passo(0.16) : false
      // Onda (só sem cursor): posição da faixa ao longo de x + y.
      const fase = fino ? -1 : (t % ONDA_CICLO) / ONDA_DURA
      const onda = fase >= 0 && fase <= 1
      if (!mexe && !onda && parado) return
      if (suja) limpar(suja)
      suja = null
      cx.fillStyle = `rgba(${COR},${ACESO})`
      if (ponteiro && ponteiro.forca > 0.005) {
        const { x: mx, y: my, forca } = ponteiro
        const l = mx - RAIO - R1
        const tp = my - RAIO - R1
        const r = mx + RAIO + R1
        const b = my + RAIO + R1
        limpar([l, tp, r, b])
        for (
          let y = G / 2 + Math.max(0, Math.ceil((tp - G / 2) / G)) * G;
          y < Math.min(b, H);
          y += G
        )
          for (
            let x = G / 2 + Math.max(0, Math.ceil((l - G / 2) / G)) * G;
            x < Math.min(r, W);
            x += G
          ) {
            const d = Math.hypot(x - mx, y - my)
            if (d < RAIO) acender(x, y, queda(d / RAIO) * forca)
          }
        suja = [l, tp, r, b]
      }
      if (onda) {
        const pos = -ONDA_LARGO + fase * (W + H + ONDA_LARGO * 2)
        limpar([0, 0, W, H])
        for (let y = G / 2; y < H; y += G) {
          const x0 = pos - y - ONDA_LARGO
          for (
            let x = G / 2 + Math.max(0, Math.ceil((x0 - G / 2) / G)) * G;
            x < Math.min(W, x0 + ONDA_LARGO * 2);
            x += G
          ) {
            const d = Math.abs(x + y - pos)
            if (d < ONDA_LARGO) acender(x, y, (1 - d / ONDA_LARGO) ** 2 * ONDA_FORCA)
          }
        }
        suja = [0, 0, W, H]
      }
      cx.globalAlpha = 1
      parado = !mexe && !onda
    }

    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(cv)
    const parar = reduz ? () => {} : registrarLoop(cv, quadro)

    return () => {
      parar()
      ro.disconnect()
      ponteiro?.parar()
    }
  }, [alvo, ligado])

  return (
    <canvas
      ref={tela}
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 block size-full'}
    />
  )
}
