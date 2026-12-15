import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '~/lib/gsap'
import { desligarLoop, ligarLoop } from '~/lib/loop'
import { seguirPonteiro } from '~/lib/ponteiro'
import { amostrar } from './formasPontos'

/**
 * Símbolo de pontos do "O que eu faço" (ajuste de 08/12). Um bloco quadrado à direita, sem quadro
 * (sem fundo, borda, sombra nem cantos): só pontos azuis encaixados na grade de pontos da seção
 * (CSS `.fundo-pontos`), que se reorganizam na forma da frente ativa:
 * 01 `</>` · 02 janela + cursor · 03 grafo de 4 nós · 04 velocímetro.
 *
 * Leveza:
 * - o canvas cobre só o bloco + 48px de margem (o mouse empurra os pontos para fora do bloco);
 * - as 4 formas são amostradas uma vez por tamanho (cache) num `requestIdleCallback`;
 * - o loop roda no `gsap.ticker` e dorme: só com o bloco na tela E com algo acontecendo (ponto
 *   se movendo, alfa fora do alvo ou mouse no bloco). Trocar a frente e mover o mouse acordam;
 * - desenho em lote: um `fillStyle`, os pontos opacos num único `fill()`; `globalAlpha` só para
 *   os que estão aparecendo ou sumindo;
 * - trocar a frente só muda os alvos (não recria canvas nem pontos). Nada passa pelo React.
 * Movimento reduzido: sem loop; a forma ativa é desenhada uma vez a cada troca.
 *
 * Também no banner azul do CTA final (rodada 21): pontos brancos a 35% (`cor`, `alfa`), que
 * acendem e crescem perto do cursor (`brilho`) em vez de serem empurrados, e forma `-1` (vazia)
 * até o azul cobrir a tela; aí os pontos se montam como na troca de frente.
 */

/** Rodada 21 (banner azul do CTA): os pontos acendem e crescem perto do cursor, como a grade
 *  `PontosMouse` (no lugar de serem empurrados). */
export type BrilhoPontos = {
  /** Recebe o mouse (o bloco do símbolo pode estar sob uma camada sem clique). */
  alvo: React.RefObject<HTMLElement | null>
  raio: number
  /** Opacidade máxima perto do cursor. */
  aceso: number
  /** Tamanho máximo (× o tamanho em repouso). */
  escala: number
}

type Props = {
  /** Forma ativa (índice de `formasPontos`); negativa = nenhuma (os pontos somem). */
  ativo: number
  /** Seção dona da grade de pontos (origem do `background`). Sem ela (fundo liso, rodada 9: FAQ),
   *  os pontos usam a grade do próprio bloco. */
  secao?: React.RefObject<HTMLElement | null>
  /** Formas usadas (pré-amostradas no ocioso). Padrão: as 4 frentes de "O que eu faço". */
  formas?: readonly number[]
  /** Cor e opacidade dos pontos em repouso (padrão: azul a 100%). */
  cor?: string
  alfa?: number
  brilho?: BrilhoPontos
  className?: string
  style?: React.CSSProperties
}

const FORMAS_SERVICOS = [0, 1, 2, 3] as const

const AZUL = '#2b59ff'
/** Suavização do ponteiro por quadro (a mesma da grade `PontosMouse`). */
const PONTEIRO_K = 0.16
const MARGEM = 48
const RAIO_MOUSE = 70
const ESCALONA = 120 // ms entre o primeiro e o último ponto a sair

type Ponto = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  al: number
  ini: number
  on: boolean
}

const quandoOcioso = (fn: () => void) => {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(fn, { timeout: 1500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(fn, 200)
  return () => clearTimeout(id)
}

export function DotSymbol({
  ativo,
  secao,
  formas = FORMAS_SERVICOS,
  cor = AZUL,
  alfa = 1,
  brilho,
  className,
  style,
}: Props) {
  const bloco = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLCanvasElement>(null)
  const ativoRef = useRef(ativo)
  const mostrarRef = useRef<(f: number) => void>(() => {})

  useEffect(() => {
    ativoRef.current = ativo
    mostrarRef.current(ativo)
  }, [ativo])

  useEffect(() => {
    const cv = tela.current
    const bl = bloco.current
    const sec = secao ? secao.current : null
    if (!cv || !bl || (secao && !sec)) return
    const cx = cv.getContext('2d')
    if (!cx) return
    const reduz = prefersReducedMotion()
    const desktop = window.matchMedia('(min-width: 1024px)')

    let L = 0 // lado do canvas (px CSS)
    let G = 13
    let n = 0
    let dpr = 1
    let ox = 0 // primeiro ponto da grade da seção dentro do canvas
    let oy = 0
    let pts: Ponto[] = []
    let visivel = false
    let rodando = false
    let dentro = false
    let mx = -1e3
    let my = -1e3
    let cancelarOcioso = () => {}
    let sujo = false // houve movimento desde o último desenho

    const px = (v: number) => Math.round(v * dpr) / dpr

    // Modo brilho: ponteiro suavizado (coordenadas do canvas); o movimento acorda o loop.
    const alvoBrilho = brilho?.alvo.current
    const ponteiro =
      brilho && alvoBrilho && !reduz
        ? seguirPonteiro(alvoBrilho, { referencia: cv, soMouse: true, aoMover: () => acordar() })
        : null
    /** Brilho (0–1) de um ponto: queda suave (1 − d²/R²)², a mesma da grade do banner. */
    const luz = (p: Ponto) => {
      if (!ponteiro || !brilho || ponteiro.forca < 0.005) return 0
      const d2 = ((p.x - ponteiro.x) ** 2 + (p.y - ponteiro.y) ** 2) / brilho.raio ** 2
      return d2 >= 1 ? 0 : (1 - d2) ** 2 * ponteiro.forca
    }

    const desenhar = () => {
      cx.clearRect(0, 0, L, L)
      cx.fillStyle = cor
      const sz = Math.max(1, Math.round(G * 0.46 * dpr)) / dpr
      const meio = sz / 2
      cx.globalAlpha = alfa
      cx.beginPath()
      for (const p of pts)
        if (p.al >= 1 && luz(p) < 0.02) cx.rect(px(p.x - meio), px(p.y - meio), sz, sz)
      cx.fill()
      for (const p of pts) {
        if (p.al < 0.01) continue
        const g = luz(p)
        if (p.al >= 1 && g < 0.02) continue
        const a = brilho ? alfa + (brilho.aceso - alfa) * g : alfa
        const s = brilho ? sz * (1 + (brilho.escala - 1) * g) : sz
        cx.globalAlpha = p.al * a
        cx.fillRect(px(p.x - s / 2), px(p.y - s / 2), s, s)
      }
      cx.globalAlpha = 1
    }

    const quadro = () => {
      const agora = performance.now()
      let mexendo = ponteiro ? ponteiro.passo(PONTEIRO_K) : false
      for (const p of pts) {
        if (agora >= p.ini) {
          p.vx = p.vx * 0.68 + (p.tx - p.x) * 0.18
          p.vy = p.vy * 0.68 + (p.ty - p.y) * 0.18
        }
        if (dentro) {
          const dx = p.x - mx
          const dy = p.y - my
          const d = Math.hypot(dx, dy)
          if (d < RAIO_MOUSE && d > 0) {
            const f = (1 - d / RAIO_MOUSE) * 2.2
            p.vx += (dx / d) * f
            p.vy += (dy / d) * f
          }
        }
        p.x += p.vx
        p.y += p.vy
        const alvo = p.on ? 1 : 0
        p.al += (alvo - p.al) * 0.25
        if (Math.abs(alvo - p.al) < 0.01) p.al = alvo
        else mexendo = true
        // A menos de 1px e devagar: encaixa no alvo (corta a cauda da mola; o salto não se vê).
        if (
          agora >= p.ini &&
          Math.abs(p.vx) < 0.3 &&
          Math.abs(p.vy) < 0.3 &&
          Math.abs(p.tx - p.x) < 1 &&
          Math.abs(p.ty - p.y) < 1
        ) {
          p.x = p.tx
          p.y = p.ty
          p.vx = p.vy = 0
        } else mexendo = true
      }
      // Pontos já apagados saem da lista (o desenho só percorre o que aparece).
      if (!mexendo) pts = pts.filter((p) => p.on)
      // Mouse parado longe dos pontos: nada mudou, nada a redesenhar.
      if (mexendo || sujo) desenhar()
      sujo = mexendo
      if (!mexendo && !dentro) dormir()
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

    const alvos = (i: number) =>
      i < 0 ? [] : amostrar(i, n).map(([x, y]) => [ox + x * G, oy + y * G])

    /** Troca a forma: só muda os alvos. `ja`: sem animação (resize, movimento reduzido). */
    const mostra = (i: number, ja = false) => {
      if (!n) return
      const a = alvos(i)
      const t = performance.now()
      const imediato = ja || reduz
      // Pontos novos nascem perto de um ponto da forma, apagados.
      while (a.length && pts.length < a.length) {
        const [x, y] = a[Math.floor(Math.random() * a.length)]
        pts.push({
          x: x + (Math.random() - 0.5) * G * 6,
          y: y + (Math.random() - 0.5) * G * 6,
          vx: 0,
          vy: 0,
          tx: x,
          ty: y,
          al: 0,
          ini: 0,
          on: false,
        })
      }
      pts.forEach((p, k) => {
        p.ini = t + (imediato ? 0 : ((k % 50) / 50) * ESCALONA)
        p.on = k < a.length
        // Sobras: ficam onde estão e somem (~150ms).
        p.tx = p.on ? a[k][0] : p.x
        p.ty = p.on ? a[k][1] : p.y
        if (imediato) {
          p.x = p.tx
          p.y = p.ty
          p.vx = p.vy = 0
          p.al = p.on ? 1 : 0
        }
      })
      if (imediato) {
        pts = pts.filter((p) => p.on)
        desenhar()
      } else acordar()
    }
    mostrarRef.current = (f) => mostra(f)

    /** Geometria do bloco. Só refaz o canvas e os alvos se algo mudou (a altura da seção muda a
     *  cada abertura do acordeão, mas o símbolo não sai do lugar: a troca em curso continua). */
    const medir = (forcar = false) => {
      const b = bl.getBoundingClientRect()
      // Sem seção: a "grade" começa no próprio bloco (o primeiro ponto fica a G/2 da borda).
      const s = sec ? sec.getBoundingClientRect() : b
      if (!b.width) return
      const novoDpr = Math.min(window.devicePixelRatio || 1, 2)
      const novoL = b.width + MARGEM * 2
      const novoG = desktop.matches ? 13 : 10
      // A grade da seção tem pontos em (k + 0.5)·G a partir do canto dela: o símbolo começa no
      // primeiro ponto dentro do bloco (deslocamento do canvas em relação à seção, módulo G).
      const primeiro = (d: number) => (Math.ceil((MARGEM + d) / novoG - 0.5) + 0.5) * novoG - d
      const novoOx = primeiro(b.left - MARGEM - s.left)
      const novoOy = primeiro(b.top - MARGEM - s.top)
      const igual =
        novoDpr === dpr &&
        Math.abs(novoL - L) < 0.5 &&
        novoG === G &&
        Math.abs(novoOx - ox) < 0.5 &&
        Math.abs(novoOy - oy) < 0.5
      if (igual && !forcar) return
      dpr = novoDpr
      L = novoL
      G = novoG
      ox = novoOx
      oy = novoOy
      cv.width = Math.round(L * dpr)
      cv.height = Math.round(L * dpr)
      cv.style.width = cv.style.height = `${L}px`
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      n = Math.floor(b.width / G)
      mostra(ativoRef.current, true)
      // As outras formas deste tamanho ficam prontas num momento livre.
      cancelarOcioso()
      const tam = n
      cancelarOcioso = quandoOcioso(() => {
        for (const i of formas) if (i >= 0) amostrar(i, tam)
      })
    }

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      if (visivel) acordar()
      else dormir()
    })
    io.observe(cv)

    const onMove = (e: PointerEvent) => {
      if (reduz || e.pointerType !== 'mouse') return
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
      dentro = true
      sujo = true
      acordar()
    }
    const onLeave = () => {
      dentro = false
      mx = my = -1e3
    }
    bl.addEventListener('pointermove', onMove)
    bl.addEventListener('pointerleave', onLeave)

    // Remede (com espera de 150ms) quando o bloco ou a seção mudam de tamanho.
    let espera = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(espera)
      espera = window.setTimeout(() => medir(), 150)
    })
    ro.observe(bl)
    if (sec) ro.observe(sec)

    medir()

    return () => {
      dormir()
      cancelarOcioso()
      clearTimeout(espera)
      io.disconnect()
      ro.disconnect()
      ponteiro?.parar()
      bl.removeEventListener('pointermove', onMove)
      bl.removeEventListener('pointerleave', onLeave)
      mostrarRef.current = () => {}
    }
  }, [secao, formas, cor, alfa, brilho])

  return (
    <div ref={bloco} aria-hidden className={className} style={style}>
      <canvas ref={tela} className="pointer-events-none absolute -top-12 -left-12 block size-0" />
    </div>
  )
}
