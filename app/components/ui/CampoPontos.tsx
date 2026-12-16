import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '~/lib/gsap'
import { desligarLoop, ligarLoop } from '~/lib/loop'
import { seguirPonteiro } from '~/lib/ponteiro'

const AZUL = '43,89,255'
/** Pontos azuis a 24% (rodada 37; antes 12%) que acendem até 60% e se afastam em volta do cursor. */
const REPOUSO = 0.24
const ACESO = 0.6
const RAIO = 160
const EMPURRA = 6 // px no centro do raio
const R0 = 0.75 // raio do ponto (px CSS), o mesmo do `.fundo-pontos`
const R1 = 1.5
/** Sem cursor por este tempo, o loop dorme. */
const DORME = 1500

/** Queda suave do brilho (1 → 0 do centro à borda), a mesma do fundo do CTA. */
const queda = (t: number) => (t >= 1 ? 0 : (1 - t * t) ** 2)

/**
 * Fundo do hero da /projetos (rodada 36; rodada 37 sem os símbolos e com o campo mais visível):
 * a grade do `.fundo-pontos` (13px; 10px abaixo de 1024) em azul a 24%, num canvas que cobre o pai
 * (o hero inteiro, que também recebe o mouse). Num raio de 160px em volta do cursor os pontos
 * acendem até 60%, crescem e se afastam até 6px (ponteiro suavizado de `lib/ponteiro.ts`, o mesmo
 * do campo da home e do CTA). No toque e com movimento reduzido, só o campo parado.
 * Leveza: a grade em repouso fica num canvas fora da tela; cada quadro acordado cola a grade e
 * redesenha só o quadrado em volta do cursor. O loop é o do site (`lib/loop.ts`) e dorme com o hero
 * fora da tela ou com o cursor parado por 1,5s. DPR até 2.
 */
export function CampoPontos({ className }: { className?: string }) {
  const tela = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = tela.current
    const el = cv?.parentElement
    const cx = cv?.getContext('2d')
    if (!cv || !el || !cx) return
    const reduz = prefersReducedMotion()
    const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const base = document.createElement('canvas')
    const bx = base.getContext('2d')!

    let W = 0
    let H = 0
    let G = 13
    let dpr = 1
    let visivel = false
    let rodando = false
    let ultimoMov = 0

    const ponteiro =
      fino && !reduz
        ? seguirPonteiro(el, {
            referencia: cv,
            soMouse: true,
            aoMover: () => {
              ultimoMov = performance.now()
              acordar()
            },
          })
        : null

    const ponto = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
      c.moveTo(x + r, y)
      c.arc(x, y, r, 0, Math.PI * 2)
    }

    const desenhar = () => {
      cx.setTransform(1, 0, 0, 1, 0, 0)
      cx.clearRect(0, 0, cv.width, cv.height)
      cx.drawImage(base, 0, 0)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!ponteiro || ponteiro.forca <= 0.005) return
      const { x: mx, y: my, forca } = ponteiro
      const m = RAIO + EMPURRA + R1
      const l = Math.max(0, Math.floor((mx - m) / G) * G)
      const t = Math.max(0, Math.floor((my - m) / G) * G)
      const r = Math.min(W, mx + m)
      const b = Math.min(H, my + m)
      if (r <= l || b <= t) return
      cx.clearRect(l, t, r - l, b - t)
      cx.fillStyle = `rgb(${AZUL})`
      // Pontos fora do raio: um lote só, no lugar e em repouso.
      cx.globalAlpha = REPOUSO
      cx.beginPath()
      const acesos: [number, number, number][] = []
      for (let y = t + G / 2; y < b; y += G)
        for (let x = l + G / 2; x < r; x += G) {
          const d = Math.hypot(x - mx, y - my)
          const g = d < RAIO ? queda(d / RAIO) * forca : 0
          if (g < 0.02) ponto(cx, x, y, R0)
          else acesos.push([x, y, g])
        }
      cx.fill()
      for (const [x, y, g] of acesos) {
        const d = Math.hypot(x - mx, y - my) || 1
        cx.globalAlpha = REPOUSO + (ACESO - REPOUSO) * g
        cx.beginPath()
        ponto(
          cx,
          x + ((x - mx) / d) * EMPURRA * g,
          y + ((y - my) / d) * EMPURRA * g,
          R0 + (R1 - R0) * g,
        )
        cx.fill()
      }
      cx.globalAlpha = 1
    }

    const quadro = () => {
      if (ponteiro?.passo(0.16)) desenhar()
      else if (performance.now() - ultimoMov > DORME) dormir()
    }
    function acordar() {
      if (rodando || !visivel) return
      rodando = true
      ligarLoop(quadro)
    }
    function dormir() {
      if (!rodando) return
      rodando = false
      desligarLoop(quadro)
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
      bx.fillStyle = `rgba(${AZUL},${REPOUSO})`
      bx.beginPath()
      for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) ponto(bx, x, y, R0)
      bx.fill()
      desenhar()
    }

    // Sem ponteiro (toque, movimento reduzido), o campo é só desenhado e nunca liga o loop.
    const io = ponteiro
      ? new IntersectionObserver(([e]) => {
          visivel = e.isIntersecting
          if (!visivel) dormir()
        })
      : null
    io?.observe(el)

    let espera = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(espera)
      espera = window.setTimeout(medir, W ? 150 : 0)
    })
    ro.observe(cv)

    return () => {
      dormir()
      clearTimeout(espera)
      io?.disconnect()
      ro.disconnect()
      ponteiro?.parar()
    }
  }, [])

  return (
    <canvas
      ref={tela}
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 block size-full'}
    />
  )
}
