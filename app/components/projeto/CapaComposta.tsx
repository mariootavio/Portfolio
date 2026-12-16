import { useEffect, useState, type CSSProperties } from 'react'
import { capaMao, type CenaApp, type Projeto, type TelaCapa } from '~/content/projetos'
import { CAPA_H, CAPA_W, CELULAS, caixaCelula } from './capaTamanho'
import {
  CARTAO_H,
  CARTAO_RAIO,
  FILEIRAS,
  GIRO_FILEIRAS,
  cartaoW,
  inicioFileira,
  passo,
} from './capaFileiras'
import { CAIXA_MAO, CENTRO_TELA, PROPORCAO_TELA, comSobra, matrix3d } from './maoCapa'

/**
 * CapaComposta (rodada 32): a capa do card da /projetos, montada em HTML/CSS num quadro de
 * 1280×960 e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). As páginas só carregam a imagem pronta (`capa-card.webp`).
 * Nenhum texto adicionado além do nome do app (o selo "Em desenvolvimento" saiu na rodada 45: fica
 * só no topo do case, fora da capa).
 * - Sites: o quadro inteiro é o site. Bento 12×12 sem padding, gap de 6px em #0B0C0E (as linhas
 *   do gap são o único desenho), 5 células com trechos reais (`bento` em `projetos.ts`, recortados
 *   pelo script em `assets/projetos/<slug>/bento/<A–E>.webp`). Sem moldura, blur ou sombra.
 *   Espelhado na horizontal nos cards de posição par.
 * - Apps (rodada 47: foto nova da mão ocupando o quadro e fileiras desfocadas; fileiras paradas
 *   desde a 44, tela de abertura desde a 43, a mão desde a 42; antes, os celulares 3D, os cartões ligados por linhas, a vitrine em leque e o
 *   mosaico 3D), dados em `cena` no `projetos.ts`: ver `CapaApp` abaixo. A tela real fica POR
 *   BAIXO da foto da mão (`capaMao`, verde recortado por `npm run mao`), levada aos 4 cantos da
 *   tela verde por homografia (`matrix3d`) com 2px de sobra; a ilha, a borda e os cantos são os
 *   da foto. O quadro só fica pronto (`data-pronto`) depois que a tela carregou e foi posicionada.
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

const CHEIO: CSSProperties = { position: 'absolute', inset: 0 }
/** Os 4 cantos da tela verde, em % da foto da mão (`clip-path`). */
const TELA_NA_FOTO = `polygon(${capaMao.cantos
  .map(([x, y]) => `${(x / capaMao.largura) * 100}% ${(y / capaMao.altura) * 100}%`)
  .join(', ')})`

/** Uma fileira de telas reais, parada, no deslocamento dela (`capaFileiras.ts`). */
function Fileira({ cena, i }: { cena: CenaApp; i: number }) {
  const { centro, escala, desfoque } = FILEIRAS[i]
  const telas = cena.fileiras[i]
  const x0 = inicioFileira(i, cena.proporcaoFileiras, telas.length)
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: centro - CARTAO_H / 2,
        width: CAPA_W,
        height: CARTAO_H,
        scale: escala,
        transformOrigin: '50% 50%',
        filter: `blur(${desfoque}px)`,
      }}
    >
      {telas.map((t, k) => (
        <img
          key={t}
          src={`${t}.webp`}
          alt=""
          style={{
            position: 'absolute',
            left: x0 + k * passo(cena.proporcaoFileiras),
            top: 0,
            width: cartaoW(cena.proporcaoFileiras),
            height: CARTAO_H,
            maxWidth: 'none',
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
 * Capa dos apps (rodadas 42 a 47). Camadas, de trás para a frente: gradiente da marca, linhas e
 * grão → nome gigante → 3 fileiras paradas de telas reais (giradas −8°, a 88%, desfocadas 5/3/5px)
 * → vinheta radial atrás do celular → sombra da mão (só atrás dela), tela de abertura em
 * perspectiva e a mão (100% nítida e opaca; a foto ocupa o quadro e o braço entra pela borda de
 * baixo).
 */
function CapaApp({ cena }: { cena: CenaApp }) {
  const [pronto, setPronto] = useState(false)
  const escuro = cena.gradiente[cena.gradiente.length - 1]
  const [cx, cy] = CENTRO_TELA
  return (
    <div data-aguarda="" data-pronto={pronto || undefined} style={CHEIO}>
      {cena.fonte === 'quicksand' && <style>{QUICKSAND}</style>}
      <span
        style={{ ...CHEIO, background: `linear-gradient(135deg, ${cena.gradiente.join(', ')})` }}
      />
      <span
        style={{
          ...CHEIO,
          backgroundImage:
            'repeating-linear-gradient(120deg, rgb(255 255 255 / 0.05) 0 1px, transparent 1px 14px)',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, #000 0%, transparent 100%)',
        }}
      />
      <span style={{ ...RUIDO, opacity: 0.03 }} />
      {/* Nome gigante: 110% da largura, centrado na vertical. */}
      <svg width={CAPA_W} height={CAPA_H} style={CHEIO} aria-hidden>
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
      {/* Fileiras: o grupo gira −8° em torno do centro do quadro. */}
      <div style={{ ...CHEIO, rotate: `${GIRO_FILEIRAS}deg`, opacity: 0.88 }}>
        {FILEIRAS.map((_, i) => (
          <Fileira key={i} cena={cena} i={i} />
        ))}
      </div>
      {/* Vinheta: escurece só o miolo atrás do celular. */}
      <span
        style={{
          ...CHEIO,
          background: `radial-gradient(ellipse 30% 44% at ${cx}px ${cy}px, rgb(0 0 0 / 0.4), transparent)`,
        }}
      />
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
            ...CHEIO,
            background: tom(escuro, -0.35),
            maskImage: `url('${capaMao.recortada}')`,
            maskSize: '100% 100%',
          }}
        />
        {/* A tela é transparente na foto recortada: o polígono dela completa a silhueta. */}
        <span style={{ ...CHEIO, background: tom(escuro, -0.35), clipPath: TELA_NA_FOTO }} />
      </span>
      <Tela tela={cena.tela} aoPronto={() => setPronto(true)} />
      <img
        src={capaMao.recortada}
        alt=""
        style={{ position: 'absolute', ...CAIXA_MAO, maxWidth: 'none' }}
      />
    </div>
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
        p.cena && <CapaApp cena={p.cena} />
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
    </div>
  )
}
