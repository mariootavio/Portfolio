/**
 * npm run slices
 *
 * Lê os originais exportados do Figma em assets/projetos/<slug>/original/
 * e gera em public/images/projetos/<slug>/:
 *
 * Sites (original/home.png e, se houver, uma PNG por página: sobre-nos, servicos, galeria,
 * exportacao, contato; todas com 1920 de largura):
 *   desktop/<pagina>-NN.{avif,webp}        fatias de 2000px de altura, 1440 de largura
 *   desktop/<pagina>-NN-1920.{avif,webp}   mesmas fatias em 1920 (maior largura do original)
 *   (as abas do SiteViewer seguem a ordem de PAGINAS; a capa e a roda saem da home)
 *   capa.{avif,webp}                   1800×1200, recorte do topo
 *   roda.{avif,webp} / roda-300.*      3:4 (600×800 e 300×400), recorte do topo
 *
 * Apps (config APPS abaixo, exportados do Figma em 2x):
 *   telas/<fluxo>-NN.{avif,webp}       390 de largura em 2x (780px)
 *   roda.{avif,webp} / roda-300.*      tela inicial dentro de um celular simples
 *
 * E um manifest.json por projeto, conferido contra os arquivos no fim.
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const SRC = join(ROOT, 'assets', 'projetos')
const OUT = join(ROOT, 'public', 'images', 'projetos')

sharp.cache(false)
const LIMITE = { limitInputPixels: false }

const WEBP = { quality: 78, effort: 5 }
const AVIF = { quality: 50, effort: 4 }

/** Largura de referência das fatias e altura de cada uma nessa largura. */
const BASE = 1440
const FATIA = 2000
const LARGURAS = [1440, 1920]

/** Cor de fundo da roda dos apps (--color-preto do DESIGN). */
const PRETO = '#0a0b0d'

/**
 * Apps: telas exportadas em 2x. `indice` recorta uma tela de um frame com
 * várias telas lado a lado (402px de largura, 32px de espaço → passo 434).
 */
const APPS = {
  'amparo-app': {
    passo: 434 * 2,
    largura: 402 * 2,
    inicial: { fonte: 'abertura.png', indice: 0 },
    fluxos: [
      {
        id: 'acesso',
        nome: 'Acesso',
        telas: [
          { fonte: 'abertura.png', indice: 0, legenda: 'Abertura · Você não está sozinha' },
          { fonte: 'abertura.png', indice: 1, legenda: 'Abertura · Guarde o que importa' },
          { fonte: 'abertura.png', indice: 2, legenda: 'Abertura · Uma rede com você' },
          { fonte: 'abertura.png', indice: 3, legenda: 'Abertura · Sua história, suas escolhas' },
          { fonte: 'login.png', indice: 0, legenda: 'Login' },
          { fonte: 'login.png', indice: 2, legenda: 'Login · erro de validação' },
        ],
      },
      {
        id: 'cadastro',
        nome: 'Cadastro',
        telas: [
          // Os frames "Cadastro Telefone" e "Cadastro Pessoais" estão com os nomes trocados
          // no Figma: a ordem segue a etapa mostrada na própria tela.
          { fonte: 'cadastro-telefone.png', indice: 0, legenda: 'Etapa 1 · Dados pessoais' },
          { fonte: 'cadastro-pessoais.png', indice: 0, legenda: 'Etapa 2 · CPF' },
          { fonte: 'cadastro-email.png', indice: 0, legenda: 'Etapa 3 · E-mail' },
          { fonte: 'cadastro-senha.png', indice: 0, legenda: 'Etapa 4 · Senha' },
          {
            fonte: 'cadastro-senha.png',
            indice: 2,
            legenda: 'Etapa 4 · Senha fora dos requisitos',
          },
          { fonte: 'permissoes.png', indice: 0, legenda: 'Etapa 5 · Permissão de localização' },
          { fonte: 'permissoes.png', indice: 1, legenda: 'Etapa 6 · Notificações e câmera' },
        ],
      },
      {
        id: 'home',
        nome: 'Home',
        telas: [{ fonte: 'home.png', indice: 0, legenda: 'Home · botão SOS' }],
      },
      {
        id: 'rede-de-apoio',
        nome: 'Rede de apoio',
        telas: [{ fonte: 'rede-apoio.png', indice: 0, legenda: 'Etapa 8 · Cadastro das guardiãs' }],
      },
      {
        id: 'modo-disfarce',
        nome: 'Modo disfarce',
        telas: [
          { fonte: 'modo-disfarce.png', indice: 0, legenda: 'Etapa 7 · Ativar o modo disfarce' },
        ],
      },
    ],
  },
  'lava-jato-carlinhos': {
    inicial: { fonte: 'tela-inicial.png' },
    fluxos: [
      {
        id: 'acesso',
        nome: 'Acesso',
        telas: [
          { fonte: 'tela-inicial.png', legenda: 'Tela inicial' },
          { fonte: 'login.png', legenda: 'Login · versão clara' },
          { fonte: 'cadastro.png', legenda: 'Cadastro · versão clara' },
          { fonte: 'sucesso.png', legenda: 'Cadastro concluído · versão clara' },
          { fonte: 'login-dark.png', legenda: 'Login · versão escura' },
          { fonte: 'cadastro-dark.png', legenda: 'Cadastro · versão escura' },
          { fonte: 'sucesso-dark.png', legenda: 'Cadastro concluído · versão escura' },
          { fonte: 'login-yellow.png', legenda: 'Login · versão amarela' },
          { fonte: 'cadastro-yellow.png', legenda: 'Cadastro · versão amarela' },
        ],
      },
      {
        id: 'home',
        nome: 'Home',
        telas: [
          { fonte: 'home.png', legenda: 'Home · sem agendamento' },
          { fonte: 'home-b.png', legenda: 'Home · com agendamento' },
        ],
      },
      {
        id: 'agendamento',
        nome: 'Agendamento',
        telas: [
          { fonte: 'agendamento-1.png', legenda: 'Passo 1 · Escolha do serviço' },
          { fonte: 'agendamento-2.png', legenda: 'Passo 2 · Data e horário' },
          { fonte: 'agendamento-3.png', legenda: 'Passo 3 · Resumo do agendamento' },
        ],
      },
      {
        id: 'historico',
        nome: 'Histórico',
        telas: [
          { fonte: 'historico-1.png', legenda: 'Histórico · nenhum agendamento' },
          { fonte: 'historico-2.png', legenda: 'Histórico · agendamento concluído' },
          { fonte: 'historico-3.png', legenda: 'Histórico · agendamento ativo e concluído' },
          { fonte: 'historico-4.png', legenda: 'Histórico · agendamento ativo' },
        ],
      },
    ],
  },
}

const LARGURA_TELA = 780 // 390 em 2x

const pad = (n) => String(n).padStart(2, '0')

async function salvar(pipeline, base) {
  await Promise.all([
    pipeline.clone().webp(WEBP).toFile(`${base}.webp`),
    pipeline.clone().avif(AVIF).toFile(`${base}.avif`),
  ])
}

/** Recorte do topo em `w`×`h`, cobrindo a largura toda. */
async function topo(arquivo, w, h, base) {
  await salvar(sharp(arquivo, LIMITE).resize(w, h, { fit: 'cover', position: 'top' }), base)
}

/** Ordem das abas do SiteViewer (rodada 32); outra PNG em original/ entra no fim. */
const PAGINAS = ['home', 'sobre-nos', 'servicos', 'galeria', 'exportacao', 'contato']

async function site(slug) {
  const pasta = join(SRC, slug, 'original')
  const original = join(pasta, 'home.png')
  const destino = join(OUT, slug)
  const desktop = join(destino, 'desktop')
  await rm(desktop, { recursive: true, force: true })
  await mkdir(desktop, { recursive: true })

  const pngs = (await readdir(pasta)).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4))
  const ordem = [
    ...PAGINAS.filter((p) => pngs.includes(p)),
    ...pngs.filter((p) => !PAGINAS.includes(p)).sort(),
  ]
  const fatias = []
  let alturaBase = 0
  for (const pagina of ordem) {
    const altura = await fatiarPagina(join(pasta, `${pagina}.png`), pagina, desktop, fatias)
    if (pagina === 'home') alturaBase = altura
  }

  await topo(original, 1800, 1200, join(destino, 'capa'))
  await topo(original, 600, 800, join(destino, 'roda'))
  await topo(original, 300, 400, join(destino, 'roda-300'))

  return {
    slug,
    tipo: 'site',
    formatos: ['avif', 'webp'],
    largura: BASE,
    altura: alturaBase,
    larguras: LARGURAS,
    fatias: fatias.map((f) => ({
      arquivo: `desktop/${f.nome}`,
      largura: BASE,
      altura: f.altura,
      variantes: LARGURAS.filter((l) => l !== BASE).map((l) => `desktop/${f.nome}-${l}`),
    })),
    capa: { arquivo: 'capa', largura: 1800, altura: 1200 },
    roda: [
      { arquivo: 'roda', largura: 600, altura: 800 },
      { arquivo: 'roda-300', largura: 300, altura: 400 },
    ],
  }
}

/** Fatias de uma página (`<pagina>-NN` em 1440 e 1920); devolve a altura total em 1440. */
async function fatiarPagina(original, pagina, desktop, fatias) {
  const meta = await sharp(original, LIMITE).metadata()
  const alturaBase = Math.round((meta.height * BASE) / meta.width)
  const total = Math.ceil(alturaBase / FATIA)

  for (const largura of LARGURAS) {
    const escala = largura / BASE
    const buf = await sharp(original, LIMITE).resize({ width: largura }).png().toBuffer()
    const alturaTotal = (await sharp(buf, LIMITE).metadata()).height
    for (let i = 0; i < total; i++) {
      const top = Math.round(i * FATIA * escala)
      const fim = i === total - 1 ? alturaTotal : Math.round((i + 1) * FATIA * escala)
      const nome = `${pagina}-${pad(i + 1)}`
      const sufixo = largura === BASE ? '' : `-${largura}`
      await salvar(
        sharp(buf, LIMITE).extract({ left: 0, top, width: largura, height: fim - top }),
        join(desktop, nome + sufixo),
      )
      if (largura === BASE) fatias.push({ nome, altura: fim - top })
    }
  }
  return alturaBase
}

/** Recorta uma tela (de um frame com várias lado a lado, se houver `indice`). */
async function tela(slug, cfg, { fonte, indice }) {
  const arquivo = join(SRC, slug, 'original', fonte)
  let img = sharp(arquivo, LIMITE)
  if (indice !== undefined) {
    const { height } = await sharp(arquivo, LIMITE).metadata()
    img = img.extract({ left: indice * cfg.passo, top: 0, width: cfg.largura, height })
  }
  return sharp(await img.png().toBuffer(), LIMITE)
    .resize({ width: LARGURA_TELA })
    .png()
    .toBuffer()
}

/** Celular simples: moldura escura, cantos arredondados, tela recortada. */
async function celular(telaBuf, w, h) {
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

async function app(slug, cfg) {
  const destino = join(OUT, slug)
  const pastaTelas = join(destino, 'telas')
  await rm(pastaTelas, { recursive: true, force: true })
  await mkdir(pastaTelas, { recursive: true })

  const fluxos = []
  for (const fluxo of cfg.fluxos) {
    const telas = []
    for (const [i, t] of fluxo.telas.entries()) {
      const buf = await tela(slug, cfg, t)
      const nome = `telas/${fluxo.id}-${pad(i + 1)}`
      await salvar(sharp(buf), join(destino, nome))
      const { width, height } = await sharp(buf).metadata()
      telas.push({ arquivo: nome, largura: width, altura: height, legenda: t.legenda })
    }
    fluxos.push({ id: fluxo.id, nome: fluxo.nome, telas })
  }

  const inicial = await tela(slug, cfg, cfg.inicial)
  await salvar(await celular(inicial, 600, 800), join(destino, 'roda'))
  await salvar(await celular(inicial, 300, 400), join(destino, 'roda-300'))

  return {
    slug,
    tipo: 'app',
    formatos: ['avif', 'webp'],
    larguraTela: LARGURA_TELA / 2,
    densidade: 2,
    fluxos,
    roda: [
      { arquivo: 'roda', largura: 600, altura: 800 },
      { arquivo: 'roda-300', largura: 300, altura: 400 },
    ],
  }
}

/** Todo arquivo citado no manifest existe, e nada sobra sem estar no manifest. */
async function conferir(slug, manifest) {
  const pasta = join(OUT, slug)
  const citados = new Set()
  const add = (a) => manifest.formatos.forEach((f) => citados.add(`${a}.${f}`))
  manifest.fatias?.forEach((f) => [f.arquivo, ...f.variantes].forEach(add))
  if (manifest.capa) add(manifest.capa.arquivo)
  manifest.roda.forEach((r) => add(r.arquivo))
  manifest.fluxos?.forEach((fl) => fl.telas.forEach((t) => add(t.arquivo)))

  const existentes = new Set()
  for (const sub of ['', 'desktop', 'telas']) {
    const dir = join(pasta, sub)
    if (!existsSync(dir)) continue
    for (const nome of await readdir(dir)) {
      if (nome === 'manifest.json') continue
      const caminho = sub ? `${sub}/${nome}` : nome
      if ((await stat(join(dir, nome))).isFile()) existentes.add(caminho)
    }
  }
  const faltando = [...citados].filter((a) => !existentes.has(a))
  // Gerados por outros scripts na mesma pasta (`preparar-capas`: capa-desktop/mobile; `heros`: hero-*).
  const deOutros = /^(capa-desktop|capa-mobile|hero-)/
  const sobrando = [...existentes].filter((a) => !citados.has(a) && !deOutros.test(a))
  if (faltando.length || sobrando.length) {
    throw new Error(
      `${slug}: faltando ${faltando.join(', ') || '-'} · sobrando ${sobrando.join(', ') || '-'}`,
    )
  }
  return citados.size
}

async function tamanho(dir) {
  let total = 0
  for (const nome of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, nome.name)
    total += nome.isDirectory() ? await tamanho(p) : (await stat(p)).size
  }
  return total
}

const filtro = process.argv.slice(2)
const slugs = (await readdir(SRC, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .filter((s) => !filtro.length || filtro.includes(s))

for (const slug of slugs) {
  const t0 = Date.now()
  let manifest
  if (APPS[slug]) manifest = await app(slug, APPS[slug])
  else if (existsSync(join(SRC, slug, 'original', 'home.png'))) manifest = await site(slug)
  else {
    console.warn(`· ${slug}: sem original/home.png nem config de app, pulando`)
    continue
  }
  await writeFile(join(OUT, slug, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
  const arquivos = await conferir(slug, manifest)
  const peso = (await tamanho(join(OUT, slug))) / 1024 / 1024
  console.log(
    `✓ ${slug.padEnd(22)} ${String(arquivos).padStart(3)} arquivos  ${peso.toFixed(2)} MB  ${((Date.now() - t0) / 1000).toFixed(1)}s`,
  )
}

if (existsSync(OUT)) {
  const total = (await tamanho(join(ROOT, 'public', 'images'))) / 1024 / 1024
  console.log(`\npublic/images: ${total.toFixed(2)} MB`)
}
