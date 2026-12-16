/**
 * Mão das capas dos apps (rodadas 42 e 47). `npm run mao`. Lê `assets/projetos/_capas/mao-celular.png`
 * (foto 4:3 com fundo transparente, o braço entrando pela borda de baixo e a tela do celular em
 * verde #00FF00; a foto ocupa a capa inteira) e:
 * 1. acha a área verde pelos pixels (verde = G bem acima de R e B, com tolerância para a sombra e
 *    o antialias), ajusta uma reta a cada borda (só o trecho reto, longe dos cantos arredondados) e
 *    cruza as retas: os 4 cantos da tela, em px da imagem;
 * 2. gera `mao-celular-recortada.png`: o verde vira transparente (a borda com transparência
 *    gradual) e a franja que sobra perde o verde (despill: G limitado ao maior entre R e B). A tela
 *    real entra por baixo, e a ilha, a borda e os cantos do aparelho continuam sendo os da foto.
 *    Fundo: se a foto vier com fundo branco opaco, o branco ligado às bordas vira transparente
 *    (threshold) com 1px de transição; e, em qualquer caso, os pixels quase brancos da borda de fora
 *    saem (halo branco). As contagens saem no log;
 * 3. grava `capaMao` (imagem recortada, tamanho e cantos) no bloco marcado do
 *    `app/content/projetos.ts`.
 * No fim, conta os pixels ainda verdes (tem que dar 0).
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

// Fundo branco (só se a foto vier sem transparência): o branco ligado às bordas vira transparente
// e os vizinhos de dentro ficam com metade da opacidade (1px de transição).
const branco = (i) => out[i + 3] > 200 && Math.min(out[i], out[i + 1], out[i + 2]) > 235
let fundoBranco = 0
if (branco(px(0, 0)) && branco(px(W - 1, 0))) {
  const visto = new Uint8Array(W * H)
  const fila = []
  for (let x = 0; x < W; x++) fila.push([x, 0], [x, H - 1])
  for (let y = 0; y < H; y++) fila.push([0, y], [W - 1, y])
  while (fila.length) {
    const [x, y] = fila.pop()
    if (x < 0 || y < 0 || x >= W || y >= H || visto[y * W + x]) continue
    visto[y * W + x] = 1
    if (!branco(px(x, y))) continue
    out[px(x, y) + 3] = 0
    fundoBranco++
    fila.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  }
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const i = px(x, y)
      if (out[i + 3] < 8) continue
      if (
        [px(x - 1, y), px(x + 1, y), px(x, y - 1), px(x, y + 1)].some(
          (j) => out[j + 3] === 0 && visto[j / 4],
        )
      )
        out[i + 3] = Math.round(out[i + 3] / 2)
    }
}

// Halo branco: pixel claro (os 3 canais acima de 200) na borda de fora (vizinho transparente)
// sai; a borda antialiased da foto já faz a transição de 1px.
// Só o fundo da foto conta (não a tela recortada, onde a borda clara do aparelho é legítima).
const transparente = (x, y) =>
  x < 0 || y < 0 || x >= W || y >= H || (data[px(x, y) + 3] < 8 && out[px(x, y) + 3] < 8)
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
await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(SAIDA)

// 3. Bloco no projetos.ts.
const arquivo = path.join(RAIZ, 'app/content/projetos.ts')
const ts = readFileSync(arquivo, 'utf8')
const nl = ts.includes('\r\n') ? '\r\n' : '\n'
const bloco = [
  '// capaMao:inicio (gerado por scripts/mao-capa.mjs; não editar à mão)',
  '/** Mão das capas dos apps (rodadas 42 e 47): a foto recortada (verde transparente), tamanho e os',
  ' * 4 cantos da tela em px da imagem (cima-esq, cima-dir, baixo-dir, baixo-esq). */',
  'export const capaMao = {',
  "  recortada: '/assets/projetos/_capas/mao-celular-recortada.png',",
  `  largura: ${W},`,
  `  altura: ${H},`,
  `  cantos: ${JSON.stringify(cantos)} as [number, number][],`,
  '}',
  '// capaMao:fim',
].join(nl)
const re = /\/\/ capaMao:inicio[\s\S]*?\/\/ capaMao:fim/
if (!re.test(ts)) throw new Error('projetos.ts sem o bloco // capaMao:inicio … // capaMao:fim')
writeFileSync(arquivo, ts.replace(re, bloco))

console.log(`mão: ${W}×${H}, verde em x ${x0}–${x1}, y ${y0}–${y1}`)
console.log('mão: cantos', JSON.stringify(cantos))
console.log(
  `mão: pixels ainda verdes: ${restantes}; fundo branco removido: ${fundoBranco}; halo claro removido: ${halo}`,
)
if (restantes) process.exitCode = 1
