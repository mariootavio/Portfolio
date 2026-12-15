/**
 * Formas dos símbolos de pontos (DotSymbol de #servicos, de #perguntas e do banner azul do CTA
 * final). 0–3: frentes de "O que eu faço" (`</>`, janela + cursor, grafo, velocímetro); 4–6
 * (rodada 9, FAQ): "?", três pontos e balão de fala; 7–8 (rodada 11, O que eu faço com 5 frentes):
 * navegador (barra com 3 pontos e blocos de conteúdo) e, desde a rodada 12, wireframe de tela com
 * seleção pontilhada, 4 alças e cursor de seta (UX/UI; antes era a caneta de vetor); 9–10
 * (rodada 21, banner azul do CTA final): dev (`</>` com linhas de código) e tela (navegador com
 * destaque e 3 cards), diferentes dos de "O que eu faço".
 * Separado do componente para o fast refresh (arquivo de componente só exporta componentes).
 */
const LADO = 400 // canvas de rascunho das formas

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
  } else if (i === 4) {
    // "?" em traços: gancho, haste e ponto.
    g.lineWidth = 9 * u
    g.beginPath()
    g.arc(50 * u, 34 * u, 17 * u, Math.PI * 1.05, Math.PI * 0.5)
    g.lineTo(50 * u, 62 * u)
    g.stroke()
    g.beginPath()
    g.arc(50 * u, 80 * u, 6.5 * u, 0, Math.PI * 2)
    g.fill()
  } else if (i === 5) {
    // Três pontos ("digitando").
    for (const x of [24, 50, 76]) {
      g.beginPath()
      g.arc(x * u, 52 * u, 10 * u, 0, Math.PI * 2)
      g.fill()
    }
  } else if (i === 7) {
    // Navegador: janela, barra de cima com 3 pontos e blocos de conteúdo.
    g.lineWidth = 6 * u
    g.beginPath()
    g.roundRect(12 * u, 18 * u, 76 * u, 62 * u, 8 * u)
    g.stroke()
    g.lineWidth = 5 * u
    g.beginPath()
    g.moveTo(12 * u, 33 * u)
    g.lineTo(88 * u, 33 * u)
    g.stroke()
    for (const x of [22, 31, 40]) {
      g.beginPath()
      g.arc(x * u, 25.5 * u, 3.2 * u, 0, Math.PI * 2)
      g.fill()
    }
    g.fillRect(22 * u, 42 * u, 26 * u, 18 * u)
    g.fillRect(54 * u, 42 * u, 24 * u, 6 * u)
    g.fillRect(54 * u, 53 * u, 18 * u, 6 * u)
    g.fillRect(22 * u, 66 * u, 56 * u, 6 * u)
  } else if (i === 8) {
    // UX/UI = "interface + clique" (revisão de 14/12). Janela simples no alto à esquerda (barra de
    // topo com 3 pontos, bloco de imagem e 2 linhas de texto) e uma seta de cursor grande, fora da
    // janela, sobrepondo o canto inferior direito. Um halo apagado em volta da seta separa a seta
    // da moldura (antes a seta era pequena e grudava na borda).
    g.lineWidth = 5 * u
    g.beginPath()
    g.roundRect(4 * u, 4 * u, 58 * u, 58 * u, 7 * u)
    g.stroke()
    g.beginPath()
    g.moveTo(4 * u, 19 * u)
    g.lineTo(62 * u, 19 * u)
    g.stroke()
    for (const x of [13, 21, 29]) {
      g.beginPath()
      g.arc(x * u, 11.5 * u, 3.2 * u, 0, Math.PI * 2)
      g.fill()
    }
    g.fillRect(14 * u, 27 * u, 38 * u, 12 * u)
    g.beginPath()
    g.moveTo(14 * u, 46 * u)
    g.lineTo(52 * u, 46 * u)
    g.moveTo(14 * u, 54 * u)
    g.lineTo(38 * u, 54 * u)
    g.stroke()
    // Seta (bico em cima à esquerda, sobre o canto da janela), em escala: base de 12×20 unidades.
    const seta = () => {
      const s = 2.15
      const x0 = 56
      const y0 = 56
      const p = [
        [0, 0],
        [0, 17],
        [4, 13.2],
        [7, 20],
        [10.2, 18.6],
        [7.3, 11.9],
        [12.4, 11.9],
      ]
      g.beginPath()
      p.forEach(([x, y], k) => {
        const px = (x0 + x * s) * u
        const py = (y0 + y * s) * u
        if (k) g.lineTo(px, py)
        else g.moveTo(px, py)
      })
      g.closePath()
    }
    // Halo apagado em volta da seta: a moldura para antes dela.
    g.save()
    g.globalCompositeOperation = 'destination-out'
    g.lineWidth = 11 * u
    seta()
    g.stroke()
    g.fill()
    g.restore()
    // Seta cheia; o traço engorda a cauda, que na grade do mobile sumia.
    g.lineWidth = 2.5 * u
    seta()
    g.fill()
    g.stroke()
  } else if (i === 9) {
    // Dev (rodada 21, banner azul do CTA): faixa larga e baixa (~2,2:1), para caber entre o header
    // e o título: `</>` à esquerda e 3 linhas de código à direita (um trecho de código, não só a
    // tag do 0).
    g.lineWidth = 7 * u
    g.beginPath()
    g.moveTo(20 * u, 34 * u)
    g.lineTo(6 * u, 50 * u)
    g.lineTo(20 * u, 66 * u)
    g.moveTo(35 * u, 31 * u)
    g.lineTo(27 * u, 69 * u)
    g.moveTo(42 * u, 34 * u)
    g.lineTo(56 * u, 50 * u)
    g.lineTo(42 * u, 66 * u)
    g.stroke()
    g.lineWidth = 6 * u
    g.beginPath()
    g.moveTo(67 * u, 37 * u)
    g.lineTo(94 * u, 37 * u)
    g.moveTo(67 * u, 50 * u)
    g.lineTo(86 * u, 50 * u)
    g.moveTo(67 * u, 63 * u)
    g.lineTo(78 * u, 63 * u)
    g.stroke()
  } else if (i === 10) {
    // Tela (rodada 21, banner azul do CTA): navegador com barra e 3 bolinhas, bloco de destaque
    // na largura toda e 3 cards embaixo (o 7 tem bloco à esquerda e linhas à direita).
    g.lineWidth = 5 * u
    g.beginPath()
    g.roundRect(8 * u, 14 * u, 84 * u, 72 * u, 7 * u)
    g.stroke()
    g.beginPath()
    g.moveTo(8 * u, 28 * u)
    g.lineTo(92 * u, 28 * u)
    g.stroke()
    for (const x of [17, 25, 33]) {
      g.beginPath()
      g.arc(x * u, 21 * u, 3.2 * u, 0, Math.PI * 2)
      g.fill()
    }
    g.fillRect(18 * u, 37 * u, 64 * u, 17 * u)
    for (const x of [18, 41, 64]) g.fillRect(x * u, 61 * u, 18 * u, 16 * u)
  } else if (i === 6) {
    // Balão de fala com duas linhas de texto.
    g.lineWidth = 7 * u
    g.beginPath()
    g.roundRect(14 * u, 18 * u, 72 * u, 52 * u, 12 * u)
    g.stroke()
    g.beginPath()
    g.moveTo(28 * u, 66 * u)
    g.lineTo(22 * u, 86 * u)
    g.lineTo(46 * u, 66 * u)
    g.closePath()
    g.fill()
    g.lineWidth = 6 * u
    g.beginPath()
    g.moveTo(30 * u, 36 * u)
    g.lineTo(70 * u, 36 * u)
    g.moveTo(30 * u, 52 * u)
    g.lineTo(56 * u, 52 * u)
    g.stroke()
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
export function amostrar(forma: number, n: number) {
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

/** Caixa da parte desenhada da forma, em fração do lado (0–1): onde os pontos de fato ficam. */
export function caixaDaForma(forma: number, n = 40) {
  const pts = amostrar(forma, n)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return {
    l: Math.min(...xs) / n,
    t: Math.min(...ys) / n,
    r: (Math.max(...xs) + 1) / n,
    b: (Math.max(...ys) + 1) / n,
  }
}
