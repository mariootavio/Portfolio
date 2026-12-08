import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '~/lib/gsap'

/**
 * Símbolo de pontos do "O que eu faço" (`mockup/secoes.html`, versão A). Um <canvas> que cobre a
 * seção inteira, atrás do conteúdo e sem moldura: grade fraca de pontos no fundo e, à direita, os
 * pontos que se reorganizam na forma da frente ativa:
 * 01 `</>` · 02 janela + cursor · 03 grafo de 4 nós · 04 velocímetro.
 *
 * - Formas desenhadas num canvas 400×400 fora da tela, amostradas numa grade n×n (alfa > 110) e
 *   ordenadas pelo ângulo em relação ao centro. Cache por forma e tamanho.
 * - Mola (v = v·0.72 + d·0.1 por quadro), atraso escalonado até 380ms; as partículas que sobram se
 *   espalham e somem; cintilar leve; o mouse empurra num raio de 90px.
 * - Desktop: a opacidade cai por baixo do texto da lista; abaixo de 1024px, fixa em 0.28.
 * - rAF só com a seção visível; DPR ≤ 2. Movimento reduzido: a forma aparece direto, parada.
 */

type Props = {
  /** Frente ativa (0–3). */
  ativo: number
  /** Seção inteira (área do canvas e do mouse). */
  secao: React.RefObject<HTMLElement | null>
  /** Lista do acordeão (posição do símbolo e "apagamento" por baixo do texto). */
  lista: React.RefObject<HTMLElement | null>
}

const LADO = 400
const CORES = ['#2b59ff', '#2b59ff', '#2b59ff', '#8fb0ff', '#0a0b0d'] // azul peso 3, claro 1, preto 1
const RAIO_MOUSE = 90

type Particula = {
  x: number
  y: number
  vx: number
  vy: number
  tx: number
  ty: number
  al: number
  h: number
  ini: number
  on: boolean
}

// ── Formas (mesma geometria do mockup, em unidades de 1/100 do lado) ──────
function desenhar(g: CanvasRenderingContext2D, i: number) {
  const u = LADO / 100
  g.clearRect(0, 0, LADO, LADO)
  g.fillStyle = g.strokeStyle = '#fff'
  g.lineCap = g.lineJoin = 'round'
  if (i === 0) {
    g.font = `600 ${44 * u}px "IBM Plex Mono", ui-monospace, monospace`
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText('</>', 50 * u, 52 * u)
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

/** Células acesas da forma numa grade n×n, ordenadas pelo ângulo. */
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
  desenhar(g, forma)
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

export function DotSymbol({ ativo, secao, lista }: Props) {
  const tela = useRef<HTMLCanvasElement>(null)
  const ativoRef = useRef(ativo)
  const mostrarRef = useRef<(f: number) => void>(() => {})

  useEffect(() => {
    ativoRef.current = ativo
    mostrarRef.current(ativo)
  }, [ativo])

  useEffect(() => {
    const cv = tela.current
    const sec = secao.current
    if (!cv || !sec) return
    const cx = cv.getContext('2d')
    if (!cx) return
    const reduz = prefersReducedMotion()

    let W = 0
    let H = 0
    let G = 13
    let celular = false
    let slot = { x: 0, y: 0, S: 0 }
    let borda = 0
    let pts: Particula[] = []
    let vivo = false
    let raf = 0
    let mx = -1e3
    let my = -1e3

    const alvos = (i: number) => {
      const n = Math.round(slot.S / G)
      return amostrar(i, n).map(([x, y]) => [slot.x + (x + 0.5) * G, slot.y + (y + 0.5) * G])
    }

    const mostra = (i: number, ja = false) => {
      if (!W) return
      const a = alvos(i)
      const t = performance.now()
      while (pts.length < a.length + 60)
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: 0,
          vy: 0,
          tx: 0,
          ty: 0,
          al: 0,
          h: Math.random(),
          ini: 0,
          on: false,
        })
      pts.forEach((p, k) => {
        p.ini = t + (reduz || ja ? 0 : ((k % 50) / 50) * 380)
        if (k < a.length) {
          p.tx = a[k][0]
          p.ty = a[k][1]
          p.on = true
        } else {
          // Sobras: espalham um pouco e somem.
          p.on = false
          p.tx = p.x + (Math.random() - 0.5) * 80
          p.ty = p.y + (Math.random() - 0.5) * 80
        }
        if (reduz || ja) {
          p.x = p.tx
          p.y = p.ty
          p.al = p.on ? 1 : 0
        }
      })
      if (reduz) desenharQuadro(t)
    }
    mostrarRef.current = (f) => mostra(f)

    const medir = () => {
      const r = sec.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width
      H = r.height
      if (!W || !H) return
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      cv.style.width = `${W}px`
      cv.style.height = `${H}px`
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      celular = W < 1024
      G = celular ? 10 : 13
      const S = celular ? Math.min(W * 1.05, 560) : Math.min(H * 0.9, W * 0.6, 900)
      const lr = lista.current?.getBoundingClientRect()
      const lTop = lr ? lr.top - r.top : H * 0.4
      const lAlt = lr ? lr.height : H * 0.4
      const cy = celular ? lTop + lAlt * 0.5 : lTop + Math.max(lAlt * 0.5, S * 0.45)
      const cxx = W * 0.62
      const snap = (v: number) => Math.round(v / G) * G
      slot = { x: snap(cxx - S / 2), y: snap(cy - S / 2), S }
      borda = lr ? lr.right - r.left : W * 0.5
      mostra(ativoRef.current, true)
    }

    const alfa = (x: number) =>
      celular ? 0.28 : Math.max(0.16, Math.min(0.9, (x - borda + 40) / 260))

    const desenharQuadro = (now: number) => {
      cx.clearRect(0, 0, W, H)
      cx.fillStyle = '#d9dde4'
      for (let y = 0; y < H; y += G)
        for (let x = 0; x < W; x += G) cx.fillRect(x + G / 2 - 0.75, y + G / 2 - 0.75, 1.5, 1.5)
      const sz = G * 0.46
      for (const p of pts) {
        if (!reduz) {
          if (now >= p.ini) {
            p.vx = p.vx * 0.72 + (p.tx - p.x) * 0.1
            p.vy = p.vy * 0.72 + (p.ty - p.y) * 0.1
          }
          const dx = p.x - mx
          const dy = p.y - my
          const d = Math.hypot(dx, dy)
          if (d < RAIO_MOUSE && d > 0) {
            const f = (1 - d / RAIO_MOUSE) * 2.2
            p.vx += (dx / d) * f
            p.vy += (dy / d) * f
          }
          p.x += p.vx
          p.y += p.vy
          p.al += ((p.on ? 1 : 0) - p.al) * 0.08
        }
        if (p.al < 0.02) continue
        const tw = reduz ? 0 : (Math.sin(now / 700 + p.h * 12) * 0.5 + 0.5) * 0.25
        cx.globalAlpha = Math.max(0, Math.min(1, p.al * alfa(p.x) * (0.75 + tw)))
        cx.fillStyle = CORES[Math.floor(p.h * CORES.length)]
        cx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz)
      }
      cx.globalAlpha = 1
    }

    const quadro = (now: number) => {
      raf = 0
      if (!vivo) return
      desenharQuadro(now)
      raf = requestAnimationFrame(quadro)
    }

    const io = new IntersectionObserver(([e]) => {
      vivo = e.isIntersecting
      if (vivo && !reduz && !raf) raf = requestAnimationFrame(quadro)
    })
    io.observe(cv)

    const onMove = (e: PointerEvent) => {
      if (reduz) return
      const r = cv.getBoundingClientRect()
      mx = e.clientX - r.left
      my = e.clientY - r.top
    }
    const onLeave = () => {
      mx = my = -1e3
    }
    sec.addEventListener('pointermove', onMove)
    sec.addEventListener('pointerleave', onLeave)

    // Remede ao redimensionar e quando um item do acordeão termina de abrir.
    const ro = new ResizeObserver(() => medir())
    ro.observe(sec)
    const listaEl = lista.current
    const onFim = (e: TransitionEvent) => {
      if (e.propertyName === 'grid-template-rows') medir()
    }
    listaEl?.addEventListener('transitionend', onFim)

    void document.fonts?.load('600 176px "IBM Plex Mono"').finally(() => {
      cache.clear()
      medir()
    })
    medir()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      sec.removeEventListener('pointermove', onMove)
      sec.removeEventListener('pointerleave', onLeave)
      listaEl?.removeEventListener('transitionend', onFim)
      mostrarRef.current = () => {}
    }
  }, [secao, lista])

  return (
    <canvas ref={tela} aria-hidden className="pointer-events-none absolute inset-0 z-0 block" />
  )
}
