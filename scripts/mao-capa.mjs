/**
 * Mão das capas dos apps (rodada 42). `npm run mao`. Lê `assets/projetos/_capas/mao-celular.png`
 * (PNG transparente com a tela do celular em verde #00FF00) e:
 * 1. acha a área verde pelos pixels (verde = G bem acima de R e B, com tolerância para a sombra e
 *    o antialias), ajusta uma reta a cada borda (só o trecho reto, longe dos cantos arredondados) e
 *    cruza as retas: os 4 cantos da tela, em px da imagem;
 * 2. gera `mao-celular-recortada.png`: o verde vira transparente (a borda com transparência
 *    gradual) e a franja que sobra perde o verde (despill: G limitado ao maior entre R e B). A tela
 *    real entra por baixo, e a ilha, a borda e os cantos do aparelho continuam sendo os da foto;
 *    Rodada 45: o fundo da foto já é transparente; por segurança, a borda de fora perde os pixels
 *    claros (quase brancos) que encostam no transparente (halo branco), e a contagem sai no log;
 * 3. prolonga o punho para a esquerda (rodada 45): a foto corta o punho reto na borda esquerda
 *    (de `y` 1227 até o pé). Com a foto alinhada ao pé da capa e o celular no centro, esse corte
 *    cairia dentro da capa; então o punho continua para a esquerda (`PROLONGA` px, o bastante para
 *    passar da borda esquerda da capa) com a própria malha: as colunas da borda da foto repetidas
 *    num período em que a malha emenda (o de maior correlação com a coluna 0), cada uma descida
 *    para a borda de cima do punho ficar reta na altura do corte;
 * 4. grava `capaMao` (imagem recortada, tamanho, cantos e `topo`, a 1ª linha do aparelho) no
 *    bloco marcado do `app/content/projetos.ts`, em px da imagem prolongada.
 * No fim, conta os pixels ainda verdes e os claros na borda (os dois têm que dar 0).
 */
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const RAIZ = path.resolve(import.meta.dirname, '..')
const PASTA = path.join(RAIZ, 'assets/projetos/_capas')
const ORIGEM = path.join(PASTA, 'mao-celular.png')
const SAIDA = path.join(PASTA, 'mao-celular-recortada.png')

const { data, info } = await sharp(ORIGEM).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const px = (x, y) => (y * W + x) * 4
/** Quanto o pixel é "verde de tela": G acima do maior entre R e B. */
const verdor = (i) => data[i + 1] - Math.max(data[i], data[i + 2])
const ehVerde = (x, y) => {
  const i = px(x, y)
  return data[i + 3] > 200 && verdor(i) > 60 && data[i + 1] > 90
}

// 1. Caixa da área verde.
let x0 = W,
  x1 = 0,
  y0 = H,
  y1 = 0
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++)
    if (ehVerde(x, y)) {
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
    }
if (x1 <= x0) throw new Error('nenhum verde encontrado')

/** Reta por mínimos quadrados: v = a·t + b. */
function reta(pontos) {
  const n = pontos.length
  let st = 0,
    sv = 0,
    stt = 0,
    stv = 0
  for (const [t, v] of pontos) {
    st += t
    sv += v
    stt += t * t
    stv += t * v
  }
  const a = (n * stv - st * sv) / (n * stt - st * st)
  return { a, b: (sv - a * st) / n }
}
const faixa = (de, ate, f0, f1) => {
  const r = []
  for (let k = Math.round(de + (ate - de) * f0); k <= Math.round(de + (ate - de) * f1); k++)
    r.push(k)
  return r
}
// Bordas: primeiro/último verde de cada linha (esquerda/direita) e coluna (topo/pé), no trecho
// reto (15% a 85%); no topo, longe da ilha (colunas de 15–35% e 65–85%).
const linhas = faixa(y0, y1, 0.15, 0.85)
const esq = reta(
  linhas.map((y) => {
    let x = x0
    while (!ehVerde(x, y)) x++
    return [y, x]
  }),
)
const dir = reta(
  linhas.map((y) => {
    let x = x1
    while (!ehVerde(x, y)) x--
    return [y, x + 1]
  }),
)
const colunas = [...faixa(x0, x1, 0.15, 0.35), ...faixa(x0, x1, 0.65, 0.85)]
const topo = reta(
  colunas.map((x) => {
    let y = y0
    while (!ehVerde(x, y)) y++
    return [x, y]
  }),
)
const pe = reta(
  faixa(x0, x1, 0.15, 0.85).map((x) => {
    let y = y1
    while (!ehVerde(x, y)) y--
    return [x, y + 1]
  }),
)
// Cruza x = a·y + b (laterais) com y = c·x + d (topo/pé).
const cruza = (lat, hor) => {
  const y = (hor.a * lat.b + hor.b) / (1 - hor.a * lat.a)
  return [+(lat.a * y + lat.b).toFixed(1), +y.toFixed(1)]
}
const cantos = [cruza(esq, topo), cruza(dir, topo), cruza(dir, pe), cruza(esq, pe)]
// Onde a foto corta o punho: 1º pixel opaco da borda esquerda.
let mangaY = 0
while (mangaY < H && data[px(0, mangaY) + 3] < 128) mangaY++
// Topo do aparelho: a 1ª linha com pixel opaco.
let topoAparelho = 0
while (topoAparelho < H && ![...Array(W).keys()].some((x) => data[px(x, topoAparelho) + 3] >= 128))
  topoAparelho++

// 2. Recorte do verde com borda gradual e despill, só na caixa da tela (+24px: pega o reflexo
//    verde na borda de fora do aparelho).
const out = Buffer.from(data)
const M = 24
let restantes = 0
for (let y = Math.max(0, y0 - M); y <= Math.min(H - 1, y1 + M); y++)
  for (let x = Math.max(0, x0 - M); x <= Math.min(W - 1, x1 + M); x++) {
    const i = px(x, y)
    const d = verdor(i)
    if (d <= 6) continue
    const maxRB = Math.max(data[i], data[i + 2])
    if (d >= 70) out[i + 3] = 0
    else if (d > 20) {
      out[i + 3] = Math.round(data[i + 3] * (1 - (d - 20) / 50))
      out[i + 1] = maxRB
    } else out[i + 1] = maxRB
  }
for (let i = 0; i < out.length; i += 4)
  if (out[i + 3] > 8 && out[i + 1] - Math.max(out[i], out[i + 2]) > 30) restantes++

// Halo branco: pixel claro (os 3 canais acima de 200) na borda de fora (vizinho transparente) sai; a borda antialiased da foto já faz a transição de 1px.
const transparente = (x, y) => x < 0 || y < 0 || x >= W || y >= H || out[px(x, y) + 3] < 8
let halo = 0
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const i = px(x, y)
    if (out[i + 3] < 8 || Math.min(out[i], out[i + 1], out[i + 2]) <= 200) continue
    if (
      ![
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ].some(([dx, dy]) => transparente(x + dx, y + dy))
    )
      continue
    out[i + 3] = 0
    halo++
  }

// 3. Punho prolongado para a esquerda com a própria malha.
const PROLONGA = 480
const P = PROLONGA
const WP = W + P
/** Malha do punho: cinza (pouca saturação), escura e opaca. */
const cinza = (x, y) => {
  const i = px(x, y)
  const mx = Math.max(data[i], data[i + 1], data[i + 2])
  return data[i + 3] > 200 && mx - Math.min(data[i], data[i + 1], data[i + 2]) < 24 && mx < 175
}
/** Borda de cima do punho na coluna x: sobe do pé enquanto for malha (tolera 2 linhas soltas). */
const bordaPunho = (x) => {
  let y = H - 1
  let falhas = 0
  while (y > 0 && falhas < 3) {
    falhas = cinza(x, y - 1) ? 0 : falhas + 1
    y--
  }
  return y + falhas
}
const borda = Array.from({ length: 200 }, (_, x) => bordaPunho(x))
const altura = H - mangaY
const lum = (x, d) => {
  const i = px(x, Math.min(H - 1, borda[x] + d))
  return data[i] + data[i + 1] + data[i + 2]
}
// Período: a coluna (90–170) que mais se parece com a coluna 0, na mesma distância da borda.
let periodo = 90
let melhor = -Infinity
for (let t = 90; t <= 170; t++) {
  let soma = 0
  for (let d = 2; d < altura - 2; d++) soma -= Math.abs(lum(0, d) - lum(t, d))
  if (soma > melhor) [melhor, periodo] = [soma, t]
}
const ext = Buffer.alloc(WP * H * 4)
for (let y = 0; y < H; y++) {
  out.copy(ext, (y * WP + P) * 4, y * W * 4, (y + 1) * W * 4)
  const d = y - mangaY
  if (d < 0) continue
  for (let x = -P; x < 0; x++) {
    const xs = ((x % periodo) + periodo) % periodo
    // Da borda do punho ao pé da foto, na mesma altura do corte (encolhe se a coluna for mais curta).
    const ys = Math.round(borda[xs] + (d * (H - 1 - borda[xs])) / (H - 1 - mangaY))
    const o = (y * WP + P + x) * 4
    out.copy(ext, o, px(xs, ys), px(xs, ys) + 4)
    if (d === 0) ext[o + 3] = 128 // 1px de transição na borda de cima
  }
}
await sharp(ext, { raw: { width: WP, height: H, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(SAIDA)
const cantosP = cantos.map(([x, y]) => [+(x + P).toFixed(1), y])

// 3. Bloco no projetos.ts.
const arquivo = path.join(RAIZ, 'app/content/projetos.ts')
const ts = readFileSync(arquivo, 'utf8')
const nl = ts.includes('\r\n') ? '\r\n' : '\n'
const bloco = [
  '// capaMao:inicio (gerado por scripts/mao-capa.mjs; não editar à mão)',
  '/** Mão das capas dos apps (rodadas 42 e 45): a foto recortada (verde transparente, manga',
  ' * prolongada para a esquerda), tamanho, 1ª linha do aparelho (`topo`) e os 4 cantos da tela em px',
  ' * da imagem (cima-esq, cima-dir, baixo-dir, baixo-esq). */',
  'export const capaMao = {',
  "  recortada: '/assets/projetos/_capas/mao-celular-recortada.png',",
  `  largura: ${WP},`,
  `  altura: ${H},`,
  `  topo: ${topoAparelho},`,
  `  cantos: ${JSON.stringify(cantosP)} as [number, number][],`,
  '}',
  '// capaMao:fim',
].join(nl)
const re = /\/\/ capaMao:inicio[\s\S]*?\/\/ capaMao:fim/
if (!re.test(ts)) throw new Error('projetos.ts sem o bloco // capaMao:inicio … // capaMao:fim')
writeFileSync(arquivo, ts.replace(re, bloco))

console.log(
  `mão: ${W}×${H}, verde em x ${x0}–${x1}, y ${y0}–${y1}, manga cortada a partir de y ${mangaY}`,
)
console.log(
  `mão: punho prolongado ${P}px para a esquerda (a partir de y ${mangaY}, malha com período ${periodo}px), topo do aparelho em y ${topoAparelho}`,
)
console.log('mão: cantos (imagem prolongada)', JSON.stringify(cantosP))
console.log(
  `mão: pixels ainda verdes depois do recorte: ${restantes}; claros removidos da borda: ${halo}`,
)
if (restantes) process.exitCode = 1
