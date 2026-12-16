import { useRef, type RefObject } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '~/lib/gsap'
import { desligarLoop, ligarLoop } from '~/lib/loop'
import { seguirPonteiro } from '~/lib/ponteiro'
import { amostrar } from './formasPontos'

type Props = {
  /** Os símbolos ficam na altura dele (lido ao medir: a ref do pai só existe depois deste efeito).
   *  O mouse e a visibilidade vêm do pai do canvas (o hero inteiro). */
  titulo: RefObject<HTMLElement | null>
  className?: string
}

const AZUL = '43,89,255'
/** Campo: pontos azuis bem discretos que acendem até 60% e se afastam em volta do cursor. */
const REPOUSO = 0.12
const ACESO = 0.6
const RAIO = 160
const EMPURRA = 6 // px no centro do raio
const R0 = 0.75 // raio do ponto (px CSS), o mesmo do `.fundo-pontos`
const R1 = 1.5
/** Símbolos: azul a 35%, nítidos; "respiram" até 65% disso. */
const ALFA_SIMBOLO = 0.35
/** Coluna central livre (texto). */
const COLUNA = 760
/** Sem cursor por este tempo (e sem animação), o loop dorme. */
const DORME = 1500

const NAVEGADOR = 7
const CELULAR = 9
/** Fração do lado da forma ocupada na largura (navegador: x 12–88; celular: x 31–69). */
const LARGURA_FORMA = { [NAVEGADOR]: 0.76, [CELULAR]: 0.38 } as const

/** Queda suave do brilho (1 → 0 do centro à borda), a mesma do fundo do CTA. */
const queda = (t: number) => (t >= 1 ? 0 : (1 - t * t) ** 2)

type Ponto = { x: number; y: number; tx: number; ty: number }
type Simbolo = { forma: 7 | 9; largura: number; cx: number; cy: number }

/**
 * Fundo do hero da /projetos (rodada 36): um canvas só com o campo de pontos e dois símbolos.
 * - Campo: a grade do `.fundo-pontos` (13px; 10px abaixo de 1024), azul a 12%. Num raio de 160px
 *   em volta do cursor os pontos acendem até 60%, crescem e se afastam até 6px (ponteiro suavizado
 *   de `lib/ponteiro.ts`, o mesmo do campo da home e do CTA). No toque, só o campo parado.
 * - Símbolos (formas de `formasPontos`, as mesmas dos símbolos de "O que eu faço" e do CTA, em
 *   quadradinhos de 0,46 do passo encaixados na grade): navegador à esquerda na altura do título e
 *   celular à direita, um pouco abaixo, fora da coluna central de 760px. Na entrada, os pontos de
 *   cada um se juntam de posições aleatórias (1,2s, power3.out, stagger pequeno); depois ficam
 *   parados e "respiram" a cada 4s. Abaixo de 1024: só o celular, menor, no canto superior direito;
 *   abaixo de 768, nenhum. Sem espaço para o navegador fora da coluna (≈1024–1140), só o celular.
 * Leveza: grade em repouso e símbolos prontos em canvas fora da tela; cada quadro acordado é a
 * grade colada, o recorte em volta do cursor redesenhado e os símbolos colados por cima. O loop é o
 * do site (`lib/loop.ts`) e dorme com o hero fora da tela ou sem cursor nem animação por 1,5s.
 * DPR até 2. Movimento reduzido: campo e símbolos desenhados uma vez, sem cursor.
 */
export function CampoPontos({ titulo, className }: Props) {
  const tela = useRef<HTMLCanvasElement>(null)

  useGSAP(
    (_ctx, contextSafe) => {
      const cv = tela.current
      const el = cv?.parentElement
      const cx = cv?.getContext('2d')
      if (!cv || !el || !cx || !contextSafe) return
      const reduz = prefersReducedMotion()
      const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      const base = document.createElement('canvas')
      const bx = base.getContext('2d')!
      const simb = document.createElement('canvas')
      const sx = simb.getContext('2d')!

      let W = 0
      let H = 0
      let G = 13
      let dpr = 1
      let pts: Ponto[] = []
      let montado = reduz
      let visivel = false
      let rodando = false
      let ultimoMov = 0
      // Uma animação mudou algo desde o último quadro (os tweens marcam; o loop desenha).
      let sujo = false
      const estado = { entrada: reduz ? 1 : 0, resp: 1 }
      let montagem: gsap.core.Timeline | null = null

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
      const lado = () => Math.max(1, Math.round(G * 0.46 * dpr)) / dpr
      const px = (v: number) => Math.round(v * dpr) / dpr

      /** Onde ficam os símbolos nesta largura (px CSS do canvas). */
      const simbolos = (): Simbolo[] => {
        if (W < 768) return []
        const h1 = titulo.current
        const c = cv.getBoundingClientRect()
        const r = h1?.getBoundingClientRect()
        const meioY = r ? r.top - c.top + r.height / 2 : H * 0.35
        if (W < 1024) {
          // Canto superior direito, abaixo do header (que vai até ~96px).
          const largura = 76
          return [{ forma: CELULAR, largura, cx: W - 20 - largura / 2 - 16, cy: 215 }]
        }
        const livre = (W - COLUNA) / 2
        const nav = Math.min(320, livre - 48)
        const cel = Math.min(140, livre - 48)
        const lista: Simbolo[] = []
        if (nav >= 180) lista.push({ forma: NAVEGADOR, largura: nav, cx: livre / 2, cy: meioY })
        lista.push({ forma: CELULAR, largura: cel, cx: W - livre / 2, cy: meioY + 90 })
        return lista
      }

      /** Alvos dos pontos dos símbolos, encaixados na grade do campo. */
      const alvos = () =>
        simbolos().flatMap(({ forma, largura, cx: mx, cy: my }) => {
          const n = Math.round(largura / LARGURA_FORMA[forma] / G)
          const ox = (Math.round((mx - (n * G) / 2) / G) + 0.5) * G
          const oy = (Math.round((my - (n * G) / 2) / G) + 0.5) * G
          return amostrar(forma, n).map(([i, j]) => ({ tx: ox + i * G, ty: oy + j * G }))
        })

      /** Símbolos montados num canvas fora da tela (a 100%; o alfa entra na colagem). */
      const prepararSimbolos = () => {
        sx.setTransform(1, 0, 0, 1, 0, 0)
        sx.clearRect(0, 0, simb.width, simb.height)
        sx.setTransform(dpr, 0, 0, dpr, 0, 0)
        sx.fillStyle = `rgb(${AZUL})`
        const s = lado()
        sx.beginPath()
        for (const p of pts) sx.rect(px(p.tx - s / 2), px(p.ty - s / 2), s, s)
        sx.fill()
      }

      const desenhar = () => {
        cx.setTransform(1, 0, 0, 1, 0, 0)
        cx.clearRect(0, 0, cv.width, cv.height)
        cx.drawImage(base, 0, 0)
        cx.setTransform(dpr, 0, 0, dpr, 0, 0)

        if (ponteiro && ponteiro.forca > 0.005) {
          const { x: mx, y: my, forca } = ponteiro
          const m = RAIO + EMPURRA + R1
          const l = Math.max(0, Math.floor((mx - m) / G) * G)
          const t = Math.max(0, Math.floor((my - m) / G) * G)
          const r = Math.min(W, mx + m)
          const b = Math.min(H, my + m)
          if (r > l && b > t) {
            cx.clearRect(l, t, r - l, b - t)
            cx.fillStyle = `rgb(${AZUL})`
            // Pontos fora do raio: um lote só, no lugar e a 12%.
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
          }
        }

        const alfa = ALFA_SIMBOLO * estado.entrada * estado.resp
        if (pts.length && alfa > 0.005) {
          cx.globalAlpha = alfa
          if (montado) {
            cx.setTransform(1, 0, 0, 1, 0, 0)
            cx.drawImage(simb, 0, 0)
          } else {
            cx.fillStyle = `rgb(${AZUL})`
            const s = lado()
            cx.beginPath()
            for (const p of pts) cx.rect(px(p.x - s / 2), px(p.y - s / 2), s, s)
            cx.fill()
          }
        }
        cx.globalAlpha = 1
        cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      }

      const quadro = () => {
        const mexe = ponteiro ? ponteiro.passo(0.16) : false
        if (mexe || sujo) {
          sujo = false
          desenhar()
        } else if (performance.now() - ultimoMov > DORME) dormir()
      }
      function acordar() {
        if (reduz || rodando || !visivel) return
        rodando = true
        ligarLoop(quadro)
      }
      function dormir() {
        if (!rodando) return
        rodando = false
        desligarLoop(quadro)
      }
      const marcar = () => {
        sujo = true
        acordar()
      }

      // "Respiro" a cada ~4s: 2,2s de onda leve e 1,8s parado. Pausa com o hero fora da tela.
      const respiro = gsap.timeline({ repeat: -1, repeatDelay: 1.8, paused: true })
      respiro
        .to(estado, { resp: 0.65, duration: 1.1, ease: 'sine.inOut', onUpdate: marcar })
        .to(estado, { resp: 1, duration: 1.1, ease: 'sine.inOut', onUpdate: marcar })

      /** Entrada: os pontos de cada símbolo se juntam a partir de posições aleatórias. */
      const montar = () => {
        if (!pts.length) {
          montado = true
          return
        }
        for (const p of pts) {
          const a = Math.random() * Math.PI * 2
          const d = 80 + Math.random() * 200
          p.x = Math.min(W, Math.max(0, p.tx + Math.cos(a) * d))
          p.y = Math.min(H, Math.max(0, p.ty + Math.sin(a) * d))
        }
        montagem = gsap
          .timeline({
            delay: 0.3,
            onUpdate: marcar,
            onComplete: () => {
              montado = true
              montagem = null
              desenhar()
              respiro.play(0)
              if (!visivel) respiro.pause()
            },
          })
          .to(estado, { entrada: 1, duration: 0.8, ease: 'power1.out' }, 0)
          .to(
            pts,
            {
              x: (i: number) => pts[i].tx,
              y: (i: number) => pts[i].ty,
              duration: 1.2,
              ease: 'power3.out',
              stagger: { amount: 0.25, from: 'random' },
            },
            0,
          )
      }

      const medir = contextSafe(() => {
        const w = cv.clientWidth
        const h = cv.clientHeight
        if (!w || !h) return
        W = w
        H = h
        G = window.matchMedia('(min-width: 1024px)').matches ? 13 : 10
        dpr = Math.min(window.devicePixelRatio || 1, 2)
        for (const c of [cv, base, simb]) {
          c.width = Math.round(W * dpr)
          c.height = Math.round(H * dpr)
        }
        bx.setTransform(dpr, 0, 0, dpr, 0, 0)
        bx.fillStyle = `rgba(${AZUL},${REPOUSO})`
        bx.beginPath()
        for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) ponto(bx, x, y, R0)
        bx.fill()

        pts = alvos().map(({ tx, ty }) => ({ x: tx, y: ty, tx, ty }))
        prepararSimbolos()
        if (!montado && !montagem) montar()
        else if (montagem) {
          // Redimensionou no meio da entrada: os pontos vão direto para o lugar.
          montagem.progress(1)
        }
        desenhar()
      })

      const io = new IntersectionObserver(([e]) => {
        visivel = e.isIntersecting
        if (visivel) {
          if (montado && !reduz) respiro.resume()
          acordar()
        } else {
          respiro.pause()
          dormir()
        }
      })
      io.observe(el)

      let espera = 0
      const ro = new ResizeObserver(() => {
        clearTimeout(espera)
        espera = window.setTimeout(medir, W ? 150 : 0)
      })
      ro.observe(cv)

      return () => {
        dormir()
        clearTimeout(espera)
        io.disconnect()
        ro.disconnect()
        ponteiro?.parar()
      }
    },
    { scope: tela },
  )

  return (
    <canvas
      ref={tela}
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 block size-full'}
    />
  )
}
