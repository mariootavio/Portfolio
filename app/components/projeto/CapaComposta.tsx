import { useState, type CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { CenaApp, Projeto, TelaCapa } from '~/content/projetos'
import { CelularesDestaque, CelularesFaixa, type JanelaTela } from './Celular3D'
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
 * - Apps (rodada 41; antes, o celular único da rodada 40, os cartões ligados por linhas, a vitrine
 *   em leque e o mosaico 3D), dados em `cena` e formato em `capaApp` no `projetos.ts`:
 *   - fundo em gradiente linear a 135° na família da marca (`gradiente`, com uma luz radial
 *     opcional), linhas diagonais finas (1px, branco a 5%, a cada 14px, 30°) com máscara radial e
 *     grão a 3%;
 *   - o nome do app gigante atrás de tudo, centrado na vertical, 110% da largura (cortado nas
 *     laterais), branco a 12% ou preto a 10%, na fonte da marca;
 *   - os celulares em three.js (`Celular3D`): "faixa" ou "destaque", em canvas transparentes.
 *   O quadro só fica pronto (`data-3d-pronto`) depois que todos os canvas desenharam as telas.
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

const janela = (t: TelaCapa): JanelaTela =>
  typeof t === 'string'
    ? { url: `${t}.webp`, de: 0, ate: 1 }
    : { url: `${t.tela}.webp`, de: t.de ?? 0, ate: t.ate ?? 1 }

/** Canvas por formato: o quadro fica pronto quando todos avisarem (o "destaque" tem o fundo à parte). */
const CANVAS_POR_FORMATO = { faixa: 1, destaque: 2 } as const

/** Na "faixa", a principal entra na 2ª coluna da linha do meio. */
const POSICAO_PRINCIPAL_FAIXA = 5

function CapaApp({ cena, formato }: { cena: CenaApp; formato: 'faixa' | 'destaque' }) {
  const [prontos, setProntos] = useState(0)
  const aoPronto = () => setProntos((n) => n + 1)
  const pronto = prontos >= CANVAS_POR_FORMATO[formato]
  const comum = {
    moldura: cena.moldura,
    brilho: cena.brilho,
    sombra: cena.gradiente[cena.gradiente.length - 1],
    aoPronto,
  }
  const faixa = [...cena.telas]
  faixa.splice(POSICAO_PRINCIPAL_FAIXA, 0, cena.principal)
  return (
    <div data-3d="" data-3d-pronto={pronto || undefined} style={{ position: 'absolute', inset: 0 }}>
      {cena.fonte === 'quicksand' && <style>{QUICKSAND}</style>}
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg, ${cena.gradiente.join(', ')})`,
        }}
      />
      {cena.luz && (
        <span
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse 45% 55% at 50% 45%, ${cena.luz}, transparent)`,
            opacity: 0.35,
          }}
        />
      )}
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
      {formato === 'faixa' ? (
        <CelularesFaixa {...comum} telas={faixa.slice(0, 12).map(janela)} />
      ) : (
        <CelularesDestaque
          {...comum}
          principal={janela(cena.principal)}
          telas={cena.telas.map(janela)}
        />
      )}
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
        p.cena && <CapaApp cena={p.cena} formato={p.capaApp ?? 'destaque'} />
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
