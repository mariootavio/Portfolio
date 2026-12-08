import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '~/lib/gsap'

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
 */

type Props = {
  /** Frente ativa (0–3). */
  ativo: number
  /** Seção dona da grade de pontos (origem do `background`). */
  secao: React.RefObject<HTMLElement | null>
  className?: string
}

const LADO = 400 // canvas de rascunho das formas
const AZUL = '#2b59ff'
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

// ── Formas (unidades de 1/100 do lado) ────────────────────────────────────
function desenharForma(g: CanvasRenderingContext2D, i: number) {
  const u = LADO / 100
  g.clearRect(0, 0, LADO, LADO)
  g.fillStyle = g.strokeStyle = '#fff'
  g.lineCap = g.lineJoin = 'round'
  if (i === 0) {
    // `</>` em traços (sem depender de fonte): duas setas e a barra.
    g.lineWidth = 7 * u
    g.beginPath()
    g.moveTo(32 * u, 34 * u)
    g.lineTo(14 * u, 52 * u)
    g.lineTo(32 * u, 70 * u)
    g.moveTo(68 * u, 34 * u)
    g.lineTo(86 * u, 52 * u)
    g.lineTo(68 * u, 70 * u)
    g.moveTo(57 * u, 28 * u)
    g.lineTo(43 * u, 76 * u)
    g.stroke()
  } else if (i === 1) {
    g.lineWidth = 7 * u
    g.beginPath()
    g.roundRect(16 * u, 20 * u, 58 * u, 48 * u, 7 * u)
    g.stroke()
    g.lineWidth = 5 * u
    g.beginPath()
    g.moveTo(16 * u, 32 * u)
    g.lineTo(74 * u, 32 * u)
    g.stroke()
    g.beginPath()
    g.moveTo(58 * u, 52 * u)
    g.lineTo(84 * u, 64 * u)
    g.lineTo(72 * u, 68 * u)
    g.lineTo(78 * u, 82 * u)
    g.lineTo(72 * u, 85 * u)
    g.lineTo(66 * u, 71 * u)
    g.lineTo(58 * u, 78 * u)
    g.closePath()
    g.fill()
  } else if (i === 2) {
    const q = [
      [24, 30],
      [76, 30],
      [50, 72],
      [50, 46],
    ]
    g.lineWidth = 4 * u
    for (const [a, b] of [
      [0, 3],
      [1, 3],
      [2, 3],
      [0, 2],
      [1, 2],
    ]) {
      g.beginPath()
      g.moveTo(q[a][0] * u, q[a][1] * u)
      g.lineTo(q[b][0] * u, q[b][1] * u)
      g.stroke()
    }
    q.forEach(([x, y], k) => {
      g.beginPath()
      g.arc(x * u, y * u, (k === 3 ? 11 : 9) * u, 0, Math.PI * 2)
      g.fill()
    })
  } else {
    g.lineWidth = 8 * u
    g.beginPath()
    g.arc(50 * u, 62 * u, 32 * u, Math.PI * 1.05, Math.PI * 1.95)
    g.stroke()
    g.lineWidth = 5 * u
    g.beginPath()
    g.moveTo(50 * u, 62 * u)
    g.lineTo(72 * u, 40 * u)
    g.stroke()
    g.beginPath()
    g.arc(50 * u, 62 * u, 7 * u, 0, Math.PI * 2)
    g.fill()
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * (1.1 + k * 0.2)
      g.lineWidth = 3 * u
      g.beginPath()
      g.moveTo(50 * u + Math.cos(a) * 20 * u, 62 * u + Math.sin(a) * 20 * u)
      g.lineTo(50 * u + Math.cos(a) * 24 * u, 62 * u + Math.sin(a) * 24 * u)
      g.stroke()
    }
  }
}

const cache = new Map<string, [number, number][]>()
let rascunho: CanvasRenderingContext2D | null = null

/** Células acesas da forma numa grade n×n, ordenadas pelo ângulo (os pontos "giram" na troca). */
function amostrar(forma: number, n: number) {
  const chave = `${forma}-${n}`
  const pronto = cache.get(chave)
  if (pronto) return pronto
  if (!rascunho) {
    const c = document.createElement('canvas')
    c.width = c.height = LADO
    rascunho = c.getContext('2d', { willReadFrequently: true })
  }
  const g = rascunho!
  desenharForma(g, forma)
  const d = g.getImageData(0, 0, LADO, LADO).data
  const out: [number, number][] = []
  const passo = LADO / n
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const px = Math.floor((x + 0.5) * passo)
      const py = Math.floor((y + 0.5) * passo)
      if (d[(py * LADO + px) * 4 + 3] > 110) out.push([x, y])
    }
  out.sort(
    (a, b) => Math.atan2(a[1] - n / 2, a[0] - n / 2) - Math.atan2(b[1] - n / 2, b[0] - n / 2),
  )
  cache.set(chave, out)
  return out
}

const quandoOcioso = (fn: () => void) => {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(fn, { timeout: 1500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(fn, 200)
  return () => clearTimeout(id)
}

export function DotSymbol({ ativo, secao, className }: Props) {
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
    const sec = secao.current
    if (!cv || !bl || !sec) return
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

    const desenhar = () => {
      cx.clearRect(0, 0, L, L)
      cx.fillStyle = AZUL
      const sz = Math.max(1, Math.round(G * 0.46 * dpr)) / dpr
      const meio = sz / 2
      cx.beginPath()
      for (const p of pts) if (p.al >= 1) cx.rect(px(p.x - meio), px(p.y - meio), sz, sz)
      cx.fill()
      for (const p of pts) {
        if (p.al >= 1 || p.al < 0.01) continue
        cx.globalAlpha = p.al
        cx.fillRect(px(p.x - meio), px(p.y - meio), sz, sz)
      }
      cx.globalAlpha = 1
    }

    const quadro = () => {
      const agora = performance.now()
      let mexendo = false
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
      gsap.ticker.add(quadro)
    }
    function dormir() {
      if (!rodando) return
      rodando = false
      gsap.ticker.remove(quadro)
    }

    const alvos = (i: number) => amostrar(i, n).map(([x, y]) => [ox + x * G, oy + y * G])

    /** Troca a forma: só muda os alvos. `ja`: sem animação (resize, movimento reduzido). */
    const mostra = (i: number, ja = false) => {
      if (!n) return
      const a = alvos(i)
      const t = performance.now()
      const imediato = ja || reduz
      // Pontos novos nascem perto de um ponto da forma, apagados.
      while (pts.length < a.length) {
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
      const s = sec.getBoundingClientRect()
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
      // As outras 3 formas deste tamanho ficam prontas num momento livre.
      cancelarOcioso()
      const tam = n
      cancelarOcioso = quandoOcioso(() => {
        for (let i = 0; i < 4; i++) amostrar(i, tam)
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
    ro.observe(sec)

    medir()

    return () => {
      dormir()
      cancelarOcioso()
      clearTimeout(espera)
      io.disconnect()
      ro.disconnect()
      bl.removeEventListener('pointermove', onMove)
      bl.removeEventListener('pointerleave', onLeave)
      mostrarRef.current = () => {}
    }
  }, [secao])

  return (
    <div ref={bloco} aria-hidden className={className}>
      <canvas ref={tela} className="pointer-events-none absolute -top-12 -left-12 block size-0" />
    </div>
  )
}
