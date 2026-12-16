import { useState, type CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { CenaApp, Projeto } from '~/content/projetos'
import { Celular3D } from './Celular3D'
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
 * - Apps (rodada 40; antes, os cartões ligados por linhas, a vitrine em leque e o mosaico 3D),
 *   dados em `cena` no `projetos.ts`. Só fundo, nome e celular, nada por cima:
 *   - fundo na cor de destaque do app, com luz radial 15% mais clara atrás do celular, vinheta
 *     25% mais escura, linhas diagonais finas (1px, branco a 5%, a cada 14px, 30°) com máscara
 *     radial e grão a 3%. Uma cor só;
 *   - o nome do app gigante atrás do celular, centrado na vertical, 110% da largura (cortado nas
 *     laterais), branco a 12% ou preto a 10%, na fonte da marca;
 *   - o celular em three.js (`Celular3D`), num canvas transparente por cima do fundo.
 *   O quadro só fica pronto (`data-3d-pronto`) depois que o celular desenhou a tela.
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

function CapaApp({ cena }: { cena: CenaApp }) {
  const [pronto, setPronto] = useState(false)
  return (
    <div data-3d="" data-3d-pronto={pronto || undefined} style={{ position: 'absolute', inset: 0 }}>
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
      <Celular3D
        moldura={cena.moldura}
        brilho={cena.brilho}
        sombra={cena.fundo}
        tela={`${cena.tela}.webp`}
        ateY={cena.ateY}
        aoCarregar={() => setPronto(true)}
      />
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
