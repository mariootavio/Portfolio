import { useEffect, useState, type CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import { capaMao, type CenaApp, type Projeto, type TelaCapa } from '~/content/projetos'
import { CAPA_H, CAPA_W, CELULAS, caixaCelula } from './capaTamanho'
import { CapaAppViva } from './CapaAppViva'
import {
  CARTAO_GAP,
  CARTAO_H,
  CARTAO_RAIO,
  TIRA_H,
  TIRA_PAD,
  cartaoW,
  passo,
  tiraW,
} from './capaFileiras'
import { CAIXA_MAO, PROPORCAO_TELA, comSobra, matrix3d } from './maoCapa'

/**
 * CapaComposta (rodada 32): a capa do card da /projetos, montada em HTML/CSS num quadro de
 * 1280×960 e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). As páginas só carregam a imagem pronta (`capa-card.webp`).
 * Nenhum texto adicionado além do nome do app; única outra exceção, o selo "Em desenvolvimento".
 * - Sites: o quadro inteiro é o site. Bento 12×12 sem padding, gap de 6px em #0B0C0E (as linhas
 *   do gap são o único desenho), 5 células com trechos reais (`bento` em `projetos.ts`, recortados
 *   pelo script em `assets/projetos/<slug>/bento/<A–E>.webp`). Sem moldura, blur ou sombra.
 *   Espelhado na horizontal nos cards de posição par.
 * - Apps (rodada 42; antes, os celulares 3D em "faixa"/"destaque", o celular único, os cartões
 *   ligados por linhas, a vitrine em leque e o mosaico 3D), dados em `cena` no `projetos.ts`:
 *   - fundo em gradiente linear a 135° na família da marca, luz radial do tom mais claro atrás
 *     do celular, linhas diagonais finas (1px, branco a 5%, a cada 14px, 30°) com máscara radial
 *     e grão a 3%;
 *   - o nome do app gigante atrás da mão, centrado na vertical, 110% da largura (cortado nas
 *     laterais), branco a 12% ou preto a 10%, na fonte da marca;
 *   - a mão segurando o celular (`capaMao`, uma foto só para os 2 apps), com o centro da tela no
 *     centro do quadro e o aparelho com ~82% da altura, saindo pela borda de baixo. A tela real
 *     fica POR BAIXO da foto, levada aos 4 cantos da tela verde por homografia (`matrix3d`) com
 *     2px de sobra; o verde da foto foi recortado por `npm run mao` (borda gradual e despill), e
 *     a ilha, a borda e os cantos arredondados continuam sendo os da foto. Reflexo de vidro branco
 *     a 6% na diagonal; sombra da mão no tom escuro, deslocada para baixo à direita.
 *   O quadro só fica pronto (`data-pronto`) depois que a tela carregou e foi posicionada.
 */

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Fontes do nome gigante: Quicksand 700 (a do app Amparo, só para a capa) ou o display do site. */
const FONTE_NOME: Record<CenaApp['fonte'], CSSProperties> = {
  quicksand: { fontFamily: 'Quicksand Capa', fontWeight: 700 },
  display: { fontFamily: 'var(--font-display)', fontWeight: 800, fontStretch: '62%' },
}
const QUICKSAND = `@font-face{font-family:'Quicksand Capa';font-weight:700;font-display:block;src:url('/assets/projetos/amparo-app/quicksand-700.woff2') format('woff2')}`

/** Mistura um hex com preto (`t` < 0) ou branco (`t` > 0). */
function tom(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const alvo = t > 0 ? 255 : 0
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (alvo - v) * Math.abs(t)))
  return `rgb(${c.join(' ')})`
}

const janela = (t: TelaCapa) =>
  typeof t === 'string'
    ? { url: `${t}.webp`, de: 0, ate: 1 }
    : { url: `${t.tela}.webp`, de: t.de ?? 0, ate: t.ate ?? 1 }

/** Tela num retângulo de 1000 px de largura na proporção da tela da foto, levado aos cantos. */
const TW = 1000
const TH = TW * PROPORCAO_TELA
const TRANSFORMA = matrix3d(TW, TH, comSobra(2))
const RAIO_TELA = TW * 0.1

function Tela({ tela, aoPronto }: { tela: TelaCapa; aoPronto: () => void }) {
  const j = janela(tela)
  const [tam, setTam] = useState<[number, number] | null>(null)
  useEffect(() => {
    const img = new Image()
    img.onload = () => setTam([img.naturalWidth, img.naturalHeight])
    img.src = j.url
  }, [j.url])
  useEffect(() => {
    if (tam) aoPronto()
  }, [tam, aoPronto])
  if (!tam) return null
  const [iw, ih] = tam
  // "Cover" dentro da janela: mais alta que a tela, corta embaixo; mais larga, corta as laterais.
  const fh = j.ate - j.de
  let w = TW
  let h = (TW * ih) / iw
  let left = 0
  if ((fh * ih) / iw < PROPORCAO_TELA) {
    h = TH / fh
    w = (h * iw) / ih
    left = -(w - TW) / 2
  }
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: TW,
        height: TH,
        overflow: 'hidden',
        // Raio dos cantos da tela da foto (~10% da largura): sem ele, o canto reto da tela real
        // aparece por fora da curva do aparelho, onde a foto é transparente.
        borderRadius: RAIO_TELA,
        transformOrigin: '0 0',
        transform: TRANSFORMA,
        background: '#000',
      }}
    >
      <img
        src={j.url}
        alt=""
        style={{
          position: 'absolute',
          left,
          top: -j.de * h,
          width: w,
          height: h,
          maxWidth: 'none',
        }}
      />
      {/* Reflexo de vidro: faixa branca a 6% na diagonal. */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(120deg, transparent 30%, rgb(255 255 255 / 0.06) 46%, rgb(255 255 255 / 0.06) 54%, transparent 70%)',
        }}
      />
    </div>
  )
}

/** Quadro de 1280×960 das camadas fotografadas (fundo e mão). */
const QUADRO: CSSProperties = {
  position: 'relative',
  width: CAPA_W,
  height: CAPA_H,
  overflow: 'hidden',
}

/** Camada 1 da capa viva: gradiente da marca, linhas diagonais, grão e o nome gigante. */
export function CamadaFundo({ cena }: { cena: CenaApp }) {
  return (
    <div style={QUADRO}>
      {cena.fonte === 'quicksand' && <style>{QUICKSAND}</style>}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg, ${cena.gradiente.join(', ')})`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(120deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 14px)',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 0%, transparent 100%)',
        }}
      />
      <span style={{ ...RUIDO, opacity: 0.03 }} />
      {/* Nome gigante: 110% da largura, centrado na vertical. */}
      <svg width={CAPA_W} height={CAPA_H} style={{ position: 'absolute', inset: 0 }} aria-hidden>
        <text
          x={CAPA_W / 2}
          y={CAPA_H / 2}
          textAnchor="middle"
          dominantBaseline="central"
          textLength={CAPA_W * 1.1}
          lengthAdjust="spacingAndGlyphs"
          fill={cena.corNome}
          style={{ ...FONTE_NOME[cena.fonte], fontSize: cena.tamanhoNome }}
        >
          {cena.nome}
        </text>
      </svg>
    </div>
  )
}

/** Camada 2: a tira de uma fileira (as telas lado a lado, fundo transparente). */
export function CamadaFileira({ cena, i }: { cena: CenaApp; i: number }) {
  const telas = cena.fileiras[i]
  const w = cartaoW(cena.proporcaoFileiras)
  return (
    <div
      style={{
        position: 'relative',
        width: tiraW(cena.proporcaoFileiras, telas.length),
        height: TIRA_H,
      }}
    >
      {telas.map((t, k) => (
        <img
          key={t}
          src={`${t}.webp`}
          alt=""
          style={{
            position: 'absolute',
            left: k * passo(cena.proporcaoFileiras) + CARTAO_GAP / 2,
            top: TIRA_PAD,
            width: w,
            height: CARTAO_H,
            objectFit: 'cover',
            objectPosition: 'top',
            borderRadius: CARTAO_RAIO,
            boxShadow: '0 10px 22px rgb(0 0 0 / 0.28)',
          }}
        />
      ))}
    </div>
  )
}

/**
 * Camada 4: a sombra da mão (só atrás dela), a tela de abertura em perspectiva, a mão (100%
 * nítida e opaca; o corte da manga fica abaixo do quadro) e o selo. Fundo transparente.
 */
export function CamadaMao({ projeto: p }: { projeto: Projeto }) {
  const cena = p.cena!
  const [pronto, setPronto] = useState(false)
  const escuro = cena.gradiente[cena.gradiente.length - 1]
  return (
    <div data-aguarda="" data-pronto={pronto || undefined} style={QUADRO}>
      {/* Sombra: a silhueta da foto no tom escuro, para baixo à direita (por trás da mão). */}
      <span
        style={{
          position: 'absolute',
          ...CAIXA_MAO,
          transform: 'translate(30px, 36px)',
          filter: 'blur(24px)',
          opacity: 0.45,
        }}
      >
        <span
          style={{
            position: 'absolute',
            inset: 0,
            background: tom(escuro, -0.35),
            maskImage: `url('${capaMao.original}')`,
            maskSize: '100% 100%',
          }}
        />
      </span>
      <Tela tela={cena.tela} aoPronto={() => setPronto(true)} />
      <img
        src={capaMao.recortada}
        alt=""
        style={{ position: 'absolute', ...CAIXA_MAO, maxWidth: 'none' }}
      />
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}

function Selo() {
  return (
    <span
      style={{
        position: 'absolute',
        top: 32,
        left: 32,
        zIndex: 40,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        height: 40,
        padding: '0 18px 0 14px',
        borderRadius: 999,
        background: 'rgb(10 11 13 / 0.7)',
        border: '1px solid rgb(255 255 255 / 0.16)',
        color: '#fff',
        fontSize: 17,
        fontWeight: 600,
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: 99, background: '#2b59ff' }} />
      {cardProjeto.selo}
    </span>
  )
}

function CapaSite({ slug, espelhar }: { slug: string; espelhar: boolean }) {
  return (
    <>
      {CELULAS.map((k) => {
        const c = caixaCelula(k, espelhar)
        return (
          <img
            key={k}
            src={`/assets/projetos/${slug}/bento/${k}.webp`}
            alt=""
            style={{ position: 'absolute', display: 'block', ...c }}
          />
        )
      })}
    </>
  )
}

export function CapaComposta({
  projeto: p,
  espelhar = false,
}: {
  projeto: Projeto
  espelhar?: boolean
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: CAPA_W,
        height: CAPA_H,
        overflow: 'hidden',
        background: '#0b0c0e',
      }}
    >
      {p.tipo === 'App' ? (
        p.cena && <CapaAppViva projeto={p} parado />
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.tipo !== 'App' && p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
