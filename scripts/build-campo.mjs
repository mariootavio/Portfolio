/**
 * Gera o PNG estático do DitherField (DESIGN §6.14): o mesmo padrão do shader no instante 0
 * (grade de pontos com dithering Bayer 4×4 sobre ruído). Usado em movimento reduzido, no mobile
 * fraco e como fallback enquanto o three.js carrega. `npm run campo`.
 */
import sharp from 'sharp'

const W = 1600
const H = 1000
const CEL = 7
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const ruido = (x, y) => {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)
  const a = hash(xi, yi)
  const b = hash(xi + 1, yi)
  const c = hash(xi, yi + 1)
  const d = hash(xi + 1, yi + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
const AZUL = [0x2b, 0x59, 0xff]
const AZUL_CLARO = [0x8f, 0xb0, 0xff]

const px = Buffer.alloc(W * H * 4)
const cols = Math.ceil(W / CEL)
const rows = Math.ceil(H / CEL)
for (let j = 0; j < rows; j++)
  for (let i = 0; i < cols; i++) {
    const cy = j * CEL + CEL / 2
    let n = ruido(i * 0.035, j * 0.035) * 0.65 + ruido(i * 0.09, j * 0.09) * 0.35
    n = n * 0.95 - 0.22 + (1 - cy / H) * 0.12
    if (n <= BAYER[(j & 3) * 4 + (i & 3)]) continue
    const cor = n > 0.62 ? AZUL_CLARO : AZUL
    // ponto de 2×2 px (1.6px no shader)
    const x0 = i * CEL + 3
    const y0 = j * CEL + 3
    for (let y = y0; y < y0 + 2 && y < H; y++)
      for (let x = x0; x < x0 + 2 && x < W; x++) {
        const k = (y * W + x) * 4
        px[k] = cor[0]
        px[k + 1] = cor[1]
        px[k + 2] = cor[2]
        px[k + 3] = 255
      }
  }

await sharp(px, { raw: { width: W, height: H, channels: 4 } })
  .png({ palette: true, compressionLevel: 9 })
  .toFile('public/images/hero/campo.png')
console.log('public/images/hero/campo.png')
