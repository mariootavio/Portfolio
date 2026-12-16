import sharp from 'sharp'

/** Cor de fundo da roda dos apps (--color-preto do DESIGN). */
const PRETO = '#0a0b0d'

/** Celular simples: moldura escura, cantos arredondados, tela recortada. */
export async function celular(telaBuf, w, h) {
  const escala = w / 600
  const meta = await sharp(telaBuf).metadata()
  const telaH = Math.round(700 * escala)
  const telaW = Math.round((telaH * meta.width) / meta.height)
  const borda = Math.round(12 * escala)
  const corpoW = telaW + borda * 2
  const corpoH = telaH + borda * 2
  const raioCorpo = Math.round(52 * escala)
  const raioTela = Math.round(40 * escala)
  const x = Math.round((w - corpoW) / 2)
  const y = Math.round((h - corpoH) / 2)

  const mascara = Buffer.from(
    `<svg width="${telaW}" height="${telaH}"><rect width="${telaW}" height="${telaH}" rx="${raioTela}" fill="#fff"/></svg>`,
  )
  const telaRecortada = await sharp(telaBuf)
    .resize(telaW, telaH, { fit: 'cover', position: 'top' })
    .composite([{ input: mascara, blend: 'dest-in' }])
    .png()
    .toBuffer()

  const corpo = Buffer.from(
    `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${x}" y="${y}" width="${corpoW}" height="${corpoH}" rx="${raioCorpo}" fill="#16181c" stroke="#2c2f36" stroke-width="${Math.max(1, Math.round(2 * escala))}"/>
    </svg>`,
  )

  return sharp({ create: { width: w, height: h, channels: 3, background: PRETO } }).composite([
    { input: corpo, left: 0, top: 0 },
    { input: telaRecortada, left: x + borda, top: y + borda },
  ])
}
