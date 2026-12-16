import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { CartaoFlutuante, CenaApp, Projeto, Recorte } from '~/content/projetos'
import { CAPA_H, CAPA_W, CELULAS, caixaCelula } from './capaTamanho'

/**
 * CapaComposta (rodada 32): a capa do card da /projetos, montada em HTML/CSS num quadro de
 * 1280×960 e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). A página só carrega a imagem pronta (`capa-card.webp`).
 * Nenhum texto adicionado além do nome do app; única outra exceção, o selo "Em desenvolvimento".
 * - Sites: o quadro inteiro é o site. Bento 12×12 sem padding, gap de 6px em #0B0C0E (as linhas
 *   do gap são o único desenho), 5 células com trechos reais (`bento` em `projetos.ts`, recortados
 *   pelo script em `assets/projetos/<slug>/bento/<A–E>.webp`). Sem moldura, blur ou sombra.
 *   Espelhado na horizontal nos cards de posição par.
 * - Apps (rodada 39; antes, a vitrine em leque e o mosaico 3D), dados em `cena` no `projetos.ts`:
 *   - fundo na cor de destaque do app, com luz radial 15% mais clara atrás do celular, vinheta
 *     25% mais escura, linhas diagonais finas (1px, branco a 5%, a cada 14px, 30°) com máscara
 *     radial e grão a 3%. Uma cor só;
 *   - o nome do app gigante atrás do celular, centrado na vertical, 110% da largura (cortado nas
 *     laterais), branco a 12% ou preto a 10%, na fonte da marca;
 *   - celular 3D (perspective 1800px; rotateY −16°, rotateX 5°, rotateZ 2°), inteiro (topo a 6%,
 *     pé a 4% da borda), moldura de 10px na cor escura da marca, lateral de 10 camadas 30% mais
 *     escuras, reflexo de 1px e ilha; sombra longa para baixo à direita no tom escuro;
 *   - 3 ou 4 cartões de vidro com recortes reais da interface, cada um ligado por uma linha curva
 *     de 1px (branca a 50%) ao ponto da tela que leva a ele, com um ponto de 8px e halo de 16px.
 *     As pontas das linhas são medidas no navegador depois da transformação 3D.
 */

/** Mistura um hex com branco (`t` > 0) ou preto (`t` < 0). */
function tom(hex: string, t: number, alfa = 1) {
  const n = parseInt(hex.slice(1), 16)
  const alvo = t > 0 ? 255 : 0
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (alvo - v) * Math.abs(t)))
  return `rgb(${c.join(' ')} / ${alfa})`
}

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

/** Celular: inteiro, do topo a 6% até 4% acima da borda de baixo. */
const CEL_TOPO = CAPA_H * 0.06
const CEL_H = CAPA_H * 0.9
const BORDA = 10
const ESPESSURA = 10
const GIRO_3D = 'rotateY(-16deg) rotateX(5deg) rotateZ(2deg)'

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

/** Cartão de vidro com um recorte real. */
const PAD = 14
function Cartao({ c, i }: { c: CartaoFlutuante; i: number }) {
  const w = CAPA_W * c.largura
  return (
    <span
      data-cartao={i}
      style={{
        position: 'absolute',
        left: CAPA_W * c.x,
        top: CAPA_H * c.y,
        zIndex: c.frente ? 20 : 5,
        display: 'block',
        width: w,
        padding: PAD,
        borderRadius: 16,
        background: 'rgb(255 255 255 / 0.14)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgb(255 255 255 / 0.25)',
        boxShadow: '0 20px 40px rgb(0 0 0 / 0.3)',
        transform: `rotate(${c.giro}deg)`,
      }}
    >
      <Elemento r={c.recorte} largura={w - PAD * 2 - 2} />
    </span>
  )
}

/** Celular 3D com espessura; os marcadores (`data-alvo`) ficam nos pontos de destino das linhas. */
function Celular({ cena }: { cena: CenaApp }) {
  const w = CEL_H * cena.proporcao
  const raio = 46
  const lateral = tom(cena.moldura, -0.3)
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        perspective: 1800,
        perspectiveOrigin: '50% 50%',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: (CAPA_W - w) / 2,
          top: CEL_TOPO,
          width: w,
          height: CEL_H,
          transform: GIRO_3D,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Lateral: camadas atrás da frente, 30% mais escuras. */}
        {Array.from({ length: ESPESSURA }, (_, k) => (
          <span
            key={k}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: raio,
              background: lateral,
              transform: `translateZ(${-(k + 1)}px)`,
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            borderRadius: raio,
            border: `${BORDA}px solid ${cena.moldura}`,
            background: cena.moldura,
            // Reflexo fino na quina.
            boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.25)',
          }}
        >
          <img
            src={`${cena.tela}.webp`}
            alt=""
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top',
              borderRadius: raio - BORDA,
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: '2.2%',
              left: '36%',
              width: '28%',
              height: '3.2%',
              borderRadius: 99,
              background: '#0b0c0e',
            }}
          />
          {cena.cartoes.map((c, i) => (
            <span
              key={i}
              data-alvo={i}
              style={{
                position: 'absolute',
                left: `${c.alvo[0] * 100}%`,
                top: `${c.alvo[1] * cena.proporcao * 100}%`,
                width: 1,
                height: 1,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

type Linha = { d: string; x: number; y: number }

/** Mede cartões e alvos (depois do 3D) e traça uma curva da borda de saída do cartão ao alvo. */
function useLinhas(cena: CenaApp) {
  const quadro = useRef<HTMLDivElement>(null)
  const [linhas, setLinhas] = useState<Linha[]>([])
  useLayoutEffect(() => {
    const q = quadro.current
    if (!q) return
    const b = q.getBoundingClientRect()
    const k = b.width / CAPA_W // a prévia do og reduz o quadro
    const local = (r: DOMRect) => ({
      l: (r.left - b.left) / k,
      t: (r.top - b.top) / k,
      r: (r.right - b.left) / k,
      b: (r.bottom - b.top) / k,
    })
    setLinhas(
      cena.cartoes.map((c, i) => {
        const cr = local(q.querySelector(`[data-cartao="${i}"]`)!.getBoundingClientRect())
        const ar = local(q.querySelector(`[data-alvo="${i}"]`)!.getBoundingClientRect())
        const ex = ar.l
        const ey = ar.t
        const meioX = (cr.l + cr.r) / 2
        const meioY = (cr.t + cr.b) / 2
        const [sx, sy, dx, dy] =
          c.saida === 'direita'
            ? [cr.r, meioY, 1, 0]
            : c.saida === 'esquerda'
              ? [cr.l, meioY, -1, 0]
              : c.saida === 'baixo'
                ? [meioX, cr.b, 0, 1]
                : [meioX, cr.t, 0, -1]
        const dist = Math.hypot(ex - sx, ey - sy)
        const c1x = sx + dx * dist * 0.45
        const c1y = sy + dy * dist * 0.45
        const c2x = ex + (sx - ex) * 0.2 * (dy ? 1 : 0)
        const c2y = ey + (sy - ey) * 0.2 * (dx ? 1 : 0)
        return { d: `M${sx} ${sy} C${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey}`, x: ex, y: ey }
      }),
    )
  }, [cena])
  return { quadro, linhas }
}

function CapaApp({ cena }: { cena: CenaApp }) {
  const { quadro, linhas } = useLinhas(cena)
  const celW = CEL_H * cena.proporcao
  return (
    <div ref={quadro} style={{ position: 'absolute', inset: 0 }}>
      {cena.fonte === 'quicksand' && <style>{QUICKSAND}</style>}
      <span style={{ position: 'absolute', inset: 0, background: cena.fundo }} />
      {/* Luz do mesmo tom atrás do celular e vinheta mais escura nas bordas. */}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 45% 55% at 50% 45%, ${cena.luz ?? tom(cena.fundo, 0.15)} 0%, transparent 100%)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, ${cena.vinheta ?? tom(cena.fundo, -0.25)} 100%)`,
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
      {/* Nome gigante: 110% da largura, centrado na vertical, atrás do celular. */}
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
      {/* Sombra projetada, longa para baixo à direita, no tom escuro. */}
      <span
        style={{
          position: 'absolute',
          left: (CAPA_W - celW) / 2 + 70,
          top: CEL_TOPO + 90,
          width: celW,
          height: CEL_H,
          borderRadius: 60,
          background: tom(cena.fundo, -0.55, 0.75),
          filter: 'blur(60px)',
          transform: 'skewX(-8deg)',
        }}
      />
      {cena.cartoes.map((c, i) => (
        <Cartao key={i} c={c} i={i} />
      ))}
      <Celular cena={cena} />
      <svg
        width={CAPA_W}
        height={CAPA_H}
        style={{ position: 'absolute', inset: 0, zIndex: 30, overflow: 'visible' }}
        aria-hidden
      >
        {linhas.map((l, i) => (
          // Branco com um contorno escuro fino: sem ele, linha e ponto somem sobre telas claras.
          <g
            key={i}
            style={{
              filter:
                'drop-shadow(0 0 1px rgb(0 0 0 / 0.6)) drop-shadow(0 1px 3px rgb(0 0 0 / 0.3))',
            }}
          >
            <path d={l.d} fill="none" stroke="rgb(255 255 255 / 0.5)" strokeWidth={1} />
            <circle cx={l.x} cy={l.y} r={8} fill="rgb(255 255 255 / 0.3)" />
            <circle cx={l.x} cy={l.y} r={4} fill="#fff" />
          </g>
        ))}
      </svg>
      <span style={{ ...RUIDO, opacity: 0.03, zIndex: 35 }} />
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
        p.cena && <CapaApp cena={p.cena} />
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
