import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '~/lib/gsap'

/**
 * Símbolo de pontos do "O que eu faço" (remodelagem de 08/12). Um <canvas> que cobre a seção
 * inteira, atrás do conteúdo e sem moldura: uma grade fraca de pontos no fundo e, à direita, os
 * pontos (partículas) que se reorganizam na forma da frente ativa:
 * 01 `</>` · 02 janela + cursor · 03 grafo de 4 nós · 04 velocímetro.
 *
 * - Formas desenhadas num canvas 400×400 fora da tela e amostradas numa grade n×n (alfa > 110),
 *   ordenadas pelo ângulo em relação ao centro (os pontos se reorganizam girando). Cache por forma
 *   e tamanho.
 * - Mola por partícula (v = v·0.72 + d·0.1 por quadro), atraso escalonado até 380ms, as que sobram
 *   se espalham e somem, cintilar leve (±25%), o mouse empurra num raio de 90px.
 * - No desktop a opacidade cai por baixo do texto da lista; abaixo de 1024px fica fixa em 0.28.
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

const COR_FUNDO = '#d9dde4'
const CORES = ['#2b59ff', '#2b59ff', '#2b59ff', '#8fb0ff', '#0a0b0d'] // azul peso 3, claro 1, preto 1
const LADO = 400
const RAIO_MOUSE = 90

type Ponto = { x: number; y: number }
type Particula = {
  x: number
  y: number
  vx: number
  vy: number
  a: number
  alvo: Ponto | null
  cor: string
  inicio: number
  fase: number
  sobra: boolean
}

// ── Formas ────────────────────────────────────────────────────────────────
function desenhar(ctx: CanvasRenderingContext2D, forma: number) {
  ctx.clearRect(0, 0, LADO, LADO)
  ctx.fillStyle = '#000'
  ctx.strokeStyle = '#000'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (forma === 0) {
    ctx.font = '600 150px "IBM Plex Mono", ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('</>', LADO / 2, LADO / 2 + 6)
  } else if (forma === 1) {
    // Janela com barra de título + cursor de seta.
    ctx.lineWidth = 22
    ctx.beginPath()
    ctx.roundRect(48, 70, 270, 210, 26)
    ctx.stroke()
    ctx.fillRect(48, 70, 270, 52)
    ctx.beginPath()
    ctx.moveTo(250, 230)
    ctx.lineTo(250, 360)
    ctx.lineTo(282, 330)
    ctx.lineTo(304, 376)
    ctx.lineTo(326, 366)
    ctx.lineTo(304, 320)
    ctx.lineTo(346, 318)
    ctx.closePath()
    ctx.fill()
  } else if (forma === 2) {
    // Grafo: nó central maior ligado a 3 nós.
    const c = { x: 200, y: 210 }
    const nos = [
      { x: 80, y: 90 },
      { x: 330, y: 110 },
      { x: 150, y: 340 },
    ]
    ctx.lineWidth = 16
    for (const n of nos) {
      ctx.beginPath()
      ctx.moveTo(c.x, c.y)
      ctx.lineTo(n.x, n.y)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(nos[0].x, nos[0].y)
    ctx.lineTo(nos[1].x, nos[1].y)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(c.x, c.y, 62, 0, Math.PI * 2)
    ctx.fill()
    for (const n of nos) {
      ctx.beginPath()
      ctx.arc(n.x, n.y, 38, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    // Velocímetro: arco, marcações, ponteiro e eixo.
    const c = { x: 200, y: 250 }
    ctx.lineWidth = 24
    ctx.beginPath()
    ctx.arc(c.x, c.y, 150, Math.PI * 0.9, Math.PI * 2.1)
    ctx.stroke()
    ctx.lineWidth = 12
    for (let i = 0; i <= 6; i++) {
      const ang = Math.PI * 0.9 + (i / 6) * Math.PI * 1.2
      ctx.beginPath()
      ctx.moveTo(c.x + Math.cos(ang) * 104, c.y + Math.sin(ang) * 104)
      ctx.lineTo(c.x + Math.cos(ang) * 124, c.y + Math.sin(ang) * 124)
      ctx.stroke()
    }
    const ang = Math.PI * 1.72
    ctx.lineWidth = 18
    ctx.beginPath()
    ctx.moveTo(c.x, c.y)
    ctx.lineTo(c.x + Math.cos(ang) * 120, c.y + Math.sin(ang) * 120)
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(c.x, c.y, 30, 0, Math.PI * 2)
    ctx.fill()
  }
}

const cache = new Map<string, Ponto[]>()
let rascunho: CanvasRenderingContext2D | null = null

/** Pontos da forma numa grade n×n, em coordenadas 0..1, ordenados pelo ângulo. */
function amostrar(forma: number, n: number): Ponto[] {
  const chave = `${forma}-${n}`
  const pronto = cache.get(chave)
  if (pronto) return pronto
  if (!rascunho) {
    const c = document.createElement('canvas')
    c.width = c.height = LADO
    rascunho = c.getContext('2d', { willReadFrequently: true })
  }
  const ctx = rascunho!
  desenhar(ctx, forma)
  const dados = ctx.getImageData(0, 0, LADO, LADO).data
  const pts: Ponto[] = []
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const px = Math.floor(((i + 0.5) / n) * LADO)
      const py = Math.floor(((j + 0.5) / n) * LADO)
      if (dados[(py * LADO + px) * 4 + 3] > 110) pts.push({ x: i / n, y: j / n })
    }
  pts.sort((a, b) => Math.atan2(a.y - 0.5, a.x - 0.5) - Math.atan2(b.y - 0.5, b.x - 0.5))
  cache.set(chave, pts)
  return pts
}

export function DotSymbol({ ativo, secao, lista }: Props) {
  const tela = useRef<HTMLCanvasElement>(null)
  const ativoRef = useRef(ativo)
  const trocar = useRef<(f: number) => void>(() => {})

  useEffect(() => {
    ativoRef.current = ativo
    trocar.current(ativo)
  }, [ativo])

  useEffect(() => {
    const cv = tela.current
    const sec = secao.current
    if (!cv || !sec) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const reduz = prefersReducedMotion()

    let W = 0
    let H = 0
    let G = 13
    let desktop = true
    let S = 0
    let ox = 0 // canto superior esquerdo do símbolo
    let oy = 0
    let listaDireita = 0
    let particulas: Particula[] = []
    let fundo: HTMLCanvasElement | null = null
    let visivel = false
    let raf = 0
    let ultimaForma = -1
    const mouse = { x: -9999, y: -9999, ativo: false }

    const medir = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = sec.getBoundingClientRect()
      W = r.width
      H = r.height
      desktop = window.innerWidth >= 1024
      G = desktop ? 13 : 10
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      cv.style.width = `${W}px`
      cv.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const l = lista.current?.getBoundingClientRect()
      const lTop = l ? l.top - r.top : H * 0.4
      const lAlt = l ? l.height : H * 0.4
      listaDireita = l ? l.right - r.left : W * 0.5
      let cx: number
      let cy: number
      if (desktop) {
        S = Math.min(H * 0.9, W * 0.6, 900)
        cx = W * 0.62
        cy = Math.max(lTop + lAlt / 2, lTop + S * 0.45)
      } else {
        S = Math.min(W * 1.05, 560)
        cx = W * 0.62
        cy = lTop + lAlt / 2
      }
      ox = Math.round((cx - S / 2) / G) * G
      oy = Math.round((cy - S / 2) / G) * G

      // Grade fraca de pontos (pré-desenhada).
      fundo = document.createElement('canvas')
      fundo.width = cv.width
      fundo.height = cv.height
      const f = fundo.getContext('2d')!
      f.setTransform(dpr, 0, 0, dpr, 0, 0)
      f.fillStyle = COR_FUNDO
      for (let y = G / 2; y < H; y += G)
        for (let x = G / 2; x < W; x += G) f.fillRect(x - 0.75, y - 0.75, 1.5, 1.5)

      ir(ativoRef.current, true)
    }

    const alvoAbs = (p: Ponto): Ponto => ({ x: ox + p.x * S + G / 2, y: oy + p.y * S + G / 2 })

    /** Leva as partículas para a forma `forma`. */
    const ir = (forma: number, remedir = false) => {
      if (forma === ultimaForma && !remedir) return
      ultimaForma = forma
      const n = Math.max(8, Math.round(S / G))
      const alvos = amostrar(forma, n).map(alvoAbs)
      const agora = performance.now()
      const vivas = particulas.filter((p) => !p.sobra)
      // Cria as que faltam (nascem no centro do símbolo).
      while (vivas.length < alvos.length) {
        const nova: Particula = {
          x: ox + S / 2 + (Math.random() - 0.5) * 40,
          y: oy + S / 2 + (Math.random() - 0.5) * 40,
          vx: 0,
          vy: 0,
          a: reduz ? 1 : 0,
          alvo: null,
          cor: CORES[Math.floor(Math.random() * CORES.length)],
          inicio: 0,
          fase: Math.random() * Math.PI * 2,
          sobra: false,
        }
        vivas.push(nova)
        particulas.push(nova)
      }
      vivas.forEach((p, i) => {
        if (i < alvos.length) {
          p.alvo = alvos[i]
          p.inicio = agora + (reduz ? 0 : (i / alvos.length) * 380)
          if (reduz || remedir) {
            p.x = p.alvo.x
            p.y = p.alvo.y
            p.vx = p.vy = 0
            if (reduz) p.a = 1
          }
        } else {
          // Sobras: espalham um pouco e somem.
          p.sobra = true
          p.alvo = null
          p.vx = (Math.random() - 0.5) * 3
          p.vy = (Math.random() - 0.5) * 3
        }
      })
      if (reduz) {
        particulas = particulas.filter((p) => !p.sobra)
        pintar(performance.now())
      }
    }
    trocar.current = (f) => ir(f)

    const alfaPorX = (x: number) =>
      desktop ? Math.min(0.9, Math.max(0.16, (x - listaDireita + 40) / 260)) : 0.28

    const pintar = (t: number) => {
      ctx.clearRect(0, 0, W, H)
      if (fundo) ctx.drawImage(fundo, 0, 0, W, H)
      const lado = G * 0.46
      for (const p of particulas) {
        const cint = reduz ? 1 : 1 + 0.25 * Math.sin(t / 600 + p.fase)
        const a = p.a * alfaPorX(p.x) * cint
        if (a <= 0.01) continue
        ctx.globalAlpha = Math.min(1, a)
        ctx.fillStyle = p.cor
        ctx.fillRect(p.x - lado / 2, p.y - lado / 2, lado, lado)
      }
      ctx.globalAlpha = 1
    }

    const passo = (t: number) => {
      raf = 0
      for (const p of particulas) {
        if (p.sobra) {
          p.vx *= 0.94
          p.vy *= 0.94
          p.x += p.vx
          p.y += p.vy
          p.a = Math.max(0, p.a - 0.03)
          continue
        }
        if (p.alvo && t >= p.inicio) {
          p.vx = p.vx * 0.72 + (p.alvo.x - p.x) * 0.1
          p.vy = p.vy * 0.72 + (p.alvo.y - p.y) * 0.1
          p.a = Math.min(1, p.a + 0.06)
        }
        if (mouse.ativo) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const d = Math.hypot(dx, dy)
          if (d < RAIO_MOUSE && d > 0.01) {
            const forca = (1 - d / RAIO_MOUSE) * 2.2
            p.vx += (dx / d) * forca
            p.vy += (dy / d) * forca
          }
        }
        p.x += p.vx
        p.y += p.vy
      }
      particulas = particulas.filter((p) => !p.sobra || p.a > 0)
      pintar(t)
      if (visivel) raf = requestAnimationFrame(passo)
    }

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      if (visivel && !reduz && !raf) raf = requestAnimationFrame(passo)
    })
    io.observe(sec)

    const onMove = (e: PointerEvent) => {
      if (reduz || e.pointerType !== 'mouse') return
      const r = sec.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
      mouse.ativo = true
    }
    const onLeave = () => {
      mouse.ativo = false
    }
    sec.addEventListener('pointermove', onMove)
    sec.addEventListener('pointerleave', onLeave)

    // Remede ao redimensionar e quando um item do acordeão termina de abrir (a lista muda de altura).
    const ro = new ResizeObserver(() => medir())
    ro.observe(sec)
    const onFim = (e: TransitionEvent) => {
      if (e.propertyName === 'grid-template-rows') medir()
    }
    lista.current?.addEventListener('transitionend', onFim)
    const listaEl = lista.current

    void document.fonts?.load('600 150px "IBM Plex Mono"').finally(() => {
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
      trocar.current = () => {}
    }
  }, [secao, lista])

  return (
    <canvas ref={tela} aria-hidden className="pointer-events-none absolute inset-0 z-0 block" />
  )
}
