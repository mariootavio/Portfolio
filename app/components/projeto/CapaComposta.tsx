import type { CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { Projeto, Recorte, Vitrine } from '~/content/projetos'
import { CAPA_H, CAPA_W, CELULAS, caixaCelula } from './capaTamanho'

/**
 * CapaComposta (rodada 32): a capa do card da /projetos, montada em HTML/CSS num quadro de
 * 1280×960 e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). A página só carrega a imagem pronta (`capa-card.webp`).
 * Nenhum texto adicionado além do nome do app (rodada 38); única outra exceção, o selo
 * "Em desenvolvimento" do Amparo app.
 * - Sites: o quadro inteiro é o site. Bento 12×12 sem padding, gap de 6px em #0B0C0E (as linhas
 *   do gap são o único desenho), 5 células com trechos reais (`bento` em `projetos.ts`, recortados
 *   pelo script em `assets/projetos/<slug>/bento/<A–E>.webp`). Sem moldura, blur ou sombra.
 *   Espelhado na horizontal nos cards de posição par.
 * - Apps (rodada 38, "vitrine"; antes, o mosaico 3D): no design system de cada app (`vitrine` em
 *   `projetos.ts`). Fundo na cor escura do app com um "chão" de luz na cor de destaque a 22% saindo
 *   do pé central, vinheta escura e grão a 4%. O nome do app gigante no terço de cima, 92% da
 *   largura, tom sobre tom (o fundo 12% mais claro), atrás de tudo. Um celular reto no centro
 *   (30% da largura, topo a 22%, sangrando pelo pé) com a tela principal, e atrás dele um leque de
 *   6 cartões (±10°, ±20°, ±30°) com telas reais e um cartão de marca (cor de destaque com um
 *   elemento recortado de uma tela real). Logo opcional no canto superior direito.
 */

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  opacity: 0.04,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Proporção das telas dos apps (393×852). */
const TELA = 393 / 852

/** Mistura um hex com branco (`t` > 0) ou preto (`t` < 0). */
function tom(hex: string, t: number, alfa = 1) {
  const n = parseInt(hex.slice(1), 16)
  const alvo = t > 0 ? 255 : 0
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (alvo - v) * Math.abs(t)))
  return `rgb(${c.join(' ')} / ${alfa})`
}

/** Fontes do nome gigante: Quicksand 700 (a do app Amparo, só para a capa) ou o display do site. */
const FONTE_NOME: Record<Vitrine['fonte'], CSSProperties> = {
  quicksand: { fontFamily: 'Quicksand Capa', fontWeight: 700 },
  display: { fontFamily: 'var(--font-display)', fontWeight: 800, fontStretch: '62%' },
}
const QUICKSAND = `@font-face{font-family:'Quicksand Capa';font-weight:700;font-display:block;src:url('/assets/projetos/amparo-app/quicksand-700.woff2') format('woff2')}`

/** Celular central: reto, moldura CSS (raio 40, borda 9px #0B0C0E, ilha), sombra forte. */
const CELULAR_W = CAPA_W * 0.3
function Celular({ src }: { src: string }) {
  return (
    <span
      style={{
        position: 'absolute',
        left: (CAPA_W - CELULAR_W) / 2,
        top: CAPA_H * 0.22,
        zIndex: 10,
        display: 'block',
        width: CELULAR_W,
        aspectRatio: `${TELA}`,
        overflow: 'hidden',
        border: '9px solid #0b0c0e',
        borderRadius: 40,
        background: '#0b0c0e',
        boxShadow: '0 0 0 1px rgb(255 255 255 / 0.08), 0 50px 100px rgb(0 0 0 / 0.55)',
      }}
    >
      <img
        src={`${src}.webp`}
        alt=""
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'top',
          borderRadius: 31,
        }}
      />
      <span
        style={{
          position: 'absolute',
          top: '2.4%',
          left: '37%',
          width: '26%',
          height: '3.4%',
          borderRadius: 99,
          background: '#0b0c0e',
        }}
      />
    </span>
  )
}

/** Elemento real recortado de uma tela (frações da largura da tela, também no eixo y). */
function Elemento({ r, largura }: { r: Recorte; largura: number }) {
  const img = largura / r.w
  return (
    <span
      style={{
        position: 'relative',
        display: 'block',
        width: largura,
        height: r.h * img,
        overflow: 'hidden',
        borderRadius: r.raio,
        boxShadow: '0 24px 48px rgb(0 0 0 / 0.35)',
      }}
    >
      <img
        src={`${r.tela}.webp`}
        alt=""
        style={{
          position: 'absolute',
          left: -r.x * img,
          top: -r.y * img,
          width: img,
          maxWidth: 'none',
        }}
      />
    </span>
  )
}

/** Leque como uma mão de cartas: os 6 cartões partem do centro, com o topo a 25% da altura, e
 *  giram em volta de um pivô comum abaixo do quadro; quanto maior o giro, mais baixo e mais para
 *  fora (os das pontas cortados pelas bordas). Giros de dentro para fora. */
const CARTAO_W = CAPA_W * 0.26
const CARTAO_TOPO = CAPA_H * 0.25
const PIVO = 1280 // distância do topo do cartão ao pivô
const GIROS = [10, 20, 30] as const

function Cartao({ item, i, cor }: { item: string | Recorte; i: number; cor: string }) {
  // i: 0–5 da ponta esquerda à ponta direita; k: 0 (junto do celular) a 2 (ponta).
  const lado = i < 3 ? -1 : 1
  const k = i < 3 ? 2 - i : i - 3
  const giro = GIROS[k]
  const marca = typeof item !== 'string'
  return (
    <span
      style={{
        position: 'absolute',
        left: (CAPA_W - CARTAO_W) / 2,
        top: CARTAO_TOPO,
        zIndex: 5 - k,
        display: 'flex',
        alignItems: 'flex-start',
        // Cartão de marca: o elemento fica no lado de fora (o de dentro some atrás do vizinho).
        justifyContent: lado < 0 ? 'flex-start' : 'flex-end',
        padding: marca ? `${CARTAO_W * 0.4}px ${CARTAO_W * 0.07}px` : 0,
        width: CARTAO_W,
        aspectRatio: `${TELA}`,
        overflow: 'hidden',
        borderRadius: 28,
        border: '1px solid rgb(255 255 255 / 0.1)',
        background: marca ? cor : '#0b0c0e',
        boxShadow: '0 30px 60px rgb(0 0 0 / 0.4)',
        transform: `rotate(${lado * giro}deg)`,
        transformOrigin: `50% ${PIVO}px`,
      }}
    >
      {marca ? (
        <Elemento r={item} largura={CARTAO_W * 0.56} />
      ) : (
        <img
          src={`${item}.webp`}
          alt=""
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
          }}
        />
      )}
    </span>
  )
}

function CapaApp({ v }: { v: Vitrine }) {
  return (
    <>
      {v.fonte === 'quicksand' && <style>{QUICKSAND}</style>}
      <span style={{ position: 'absolute', inset: 0, background: v.fundo }} />
      {/* Chão de luz na cor de destaque, saindo do pé central (atrás do celular). */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 60% 55% at 50% 100%, ${tom(v.destaque, 0, 0.22)} 0%, transparent 100%)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 80% at 50% 55%, transparent 50%, rgb(0 0 0 / 0.55) 100%)',
        }}
      />
      {/* Nome gigante, tom sobre tom: 92% da largura (textLength), atrás de tudo. */}
      <svg width={CAPA_W} height={CAPA_H} style={{ position: 'absolute', inset: 0 }} aria-hidden>
        <text
          x={CAPA_W / 2}
          y={CAPA_H * 0.265}
          textAnchor="middle"
          textLength={CAPA_W * 0.92}
          lengthAdjust="spacingAndGlyphs"
          fill={tom(v.fundo, 0.12)}
          style={{ ...FONTE_NOME[v.fonte], fontSize: v.tamanhoNome }}
        >
          {v.nome}
        </text>
      </svg>
      {v.leque.map((item, i) => (
        <Cartao key={i} item={item} i={i} cor={v.cartao} />
      ))}
      <Celular src={v.central} />
      {v.logo && (
        <img
          src={v.logo}
          alt=""
          style={{ position: 'absolute', top: 38, right: 40, height: 28, opacity: 0.8, zIndex: 20 }}
        />
      )}
      <span style={{ ...RUIDO, zIndex: 30 }} />
    </>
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
        p.vitrine && <CapaApp v={p.vitrine} />
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
