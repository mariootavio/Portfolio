import type { CSSProperties, ReactNode } from 'react'
import { cardProjeto } from '~/content/copy'
import { ROTULO_TIPO, type Projeto } from '~/content/projetos'
import { corComContraste } from '~/lib/contraste'
import { CAPA_H, CAPA_W } from './capaTamanho'

/**
 * CapaComposta (rodada 30): a capa do card da /projetos montada em HTML/CSS num quadro de 960×1280
 * e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento `/capa-preview/:slug`).
 * A página só carrega a imagem pronta (`capa-card.webp`). Três formatos (`capaFormato`):
 * - `navegador`: fundo #0E1014, brilho da cor do projeto atrás de um navegador grande com a
 *   captura longa a partir do topo; celular à direita só quando houver capa mobile.
 * - `mosaico`: bento de recortes reais da captura longa (apps: 3 colunas de celulares girada −12°).
 * - `titulo`: fundo cheio na cor da marca (escurecida até 4.5:1 com o branco), nome e tipo no alto
 *   e a tela sangrando pela direita e pelo pé (apps: 3 celulares em leque).
 * Só telas reais (capturas do Figma e do app); nada inventado.
 */

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  opacity: 0.04,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Captura desktop longa: as duas primeiras fatias de 1440×2000 empilhadas. */
function CapturaLonga({ slug }: { slug: string }) {
  const base = `/images/projetos/${slug}/desktop`
  return (
    <span style={{ display: 'block', background: '#0a0b0d' }}>
      {['home-01', 'home-02'].map((f) => (
        <img
          key={f}
          src={`${base}/${f}.webp`}
          alt=""
          width={1440}
          height={2000}
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
      ))}
    </span>
  )
}

function Navegador({ slug, style }: { slug: string; style: CSSProperties }) {
  return (
    <span
      style={{
        position: 'absolute',
        overflow: 'hidden',
        borderRadius: '14px 14px 0 0',
        background: '#1a1d23',
        boxShadow: '0 40px 80px rgb(0 0 0 / 0.5)',
        ...style,
      }}
    >
      <span
        style={{ display: 'flex', alignItems: 'center', gap: 8, height: 30, padding: '0 14px' }}
      >
        {[0, 1, 2].map((i) => (
          <i key={i} style={{ width: 9, height: 9, borderRadius: 99, background: '#3a3f48' }} />
        ))}
      </span>
      <CapturaLonga slug={slug} />
    </span>
  )
}

/** Celular com moldura CSS (raio 34, borda 7px #0B0C0E, ilha), sombra forte. */
function Celular({ src, style }: { src: string; style: CSSProperties }) {
  return (
    <span
      style={{
        position: 'absolute',
        aspectRatio: '390 / 844',
        overflow: 'hidden',
        border: '7px solid #0b0c0e',
        borderRadius: 34,
        background: '#0b0c0e',
        boxShadow: '0 0 0 1px rgb(255 255 255 / 0.1), 0 40px 80px rgb(0 0 0 / 0.6)',
        ...style,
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
          borderRadius: 27,
        }}
      />
      <span
        style={{
          position: 'absolute',
          top: '2.6%',
          left: '37%',
          width: '26%',
          height: '3.2%',
          borderRadius: 99,
          background: '#0b0c0e',
        }}
      />
    </span>
  )
}

function Selo() {
  return (
    <span
      style={{
        position: 'absolute',
        top: 40,
        left: 40,
        zIndex: 5,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        height: 48,
        padding: '0 22px 0 18px',
        borderRadius: 999,
        background: 'rgb(10 11 13 / 0.55)',
        border: '1px solid rgb(255 255 255 / 0.16)',
        color: '#fff',
        fontSize: 20,
        fontWeight: 600,
      }}
    >
      <span style={{ width: 10, height: 10, borderRadius: 99, background: '#2b59ff' }} />
      {cardProjeto.selo}
    </span>
  )
}

function Quadro({ fundo, children }: { fundo: string; children: ReactNode }) {
  return (
    <div
      style={{
        position: 'relative',
        width: CAPA_W,
        height: CAPA_H,
        overflow: 'hidden',
        background: fundo,
        fontFamily: 'var(--font-display)',
        color: '#fff',
      }}
    >
      {children}
      <span style={RUIDO} />
    </div>
  )
}

function FormatoNavegador({ p }: { p: Projeto }) {
  const celular = p.capa?.mobile
  return (
    <Quadro fundo="#0e1014">
      <span
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.22,
          background: `radial-gradient(70% 55% at 50% 42%, ${p.cor}, transparent 72%)`,
        }}
      />
      <Navegador slug={p.slug} style={{ left: '6%', width: '88%', top: '7%', bottom: -40 }} />
      {celular && <Celular src={celular} style={{ right: '6%', top: '30%', width: '30%' }} />}
    </Quadro>
  )
}

/** Linhas do bento: 1ª o hero (largura toda), depois pares e linhas cheias alternando. */
const LINHAS_BENTO = [1, 2, 1, 2, 1, 2]
/** O bento sangra 56px de cada lado; a altura de cada linha sai da proporção dos recortes (média
 *  no par), para o texto não ser cortado em cima nem embaixo. */
const BENTO_W = CAPA_W + 112
const ORIGINAL_W = 1920

function FormatoMosaico({ p }: { p: Projeto }) {
  if (p.mosaicoTelas) return <MosaicoTelas p={p} />
  const recortes = p.mosaico ?? []
  // Linhas do bento: cada uma com os índices dos seus recortes e a altura proporcional.
  const linhas: { ids: number[]; h: number }[] = []
  for (
    let l = 0, i = 0;
    l < LINHAS_BENTO.length && i < recortes.length;
    i += LINHAS_BENTO[l], l++
  ) {
    const ids = recortes.slice(i, i + LINHAS_BENTO[l]).map((_, k) => i + k)
    const largura = (BENTO_W - 8 * (ids.length - 1)) / ids.length
    const media = ids.reduce((t, id) => t + recortes[id].h, 0) / ids.length
    linhas.push({ ids, h: Math.round((largura * media) / ORIGINAL_W) })
  }
  return (
    <Quadro fundo="#0b0c0e">
      <div
        style={{
          position: 'absolute',
          left: -56,
          width: BENTO_W,
          top: 8,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {linhas.map(({ ids, h }) => (
          <div key={ids[0]} style={{ display: 'flex', gap: 8, height: h }}>
            {ids.map((id) => (
              <img
                key={id}
                src={`/assets/projetos/${p.slug}/recortes/${id}.webp`}
                alt=""
                style={{
                  flex: 1,
                  minWidth: 0,
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: `${(recortes[id].foco ?? 0.5) * 100}% 50%`,
                  borderRadius: 10,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </Quadro>
  )
}

/** Apps: 3 colunas de celulares, a grade girada −12° e ampliada para sangrar pelos 4 lados. */
function MosaicoTelas({ p }: { p: Projeto }) {
  const telas = p.mosaicoTelas ?? []
  const colunas = [0, 1, 2].map((c) => telas.filter((_, i) => i % 3 === c))
  return (
    <Quadro fundo="#0b0c0e">
      <span
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.2,
          background: `radial-gradient(60% 50% at 50% 50%, ${p.cor}, transparent 75%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          display: 'flex',
          gap: 36,
          transform: 'translate(-50%, -50%) rotate(-12deg) scale(1.18)',
        }}
      >
        {colunas.map((col, c) => (
          <div
            key={c}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
              transform: `translateY(${c === 1 ? -8 : 4}%)`,
            }}
          >
            {col.map((t) => (
              <Celular key={t} src={t} style={{ position: 'relative', width: 300 }} />
            ))}
          </div>
        ))}
      </div>
    </Quadro>
  )
}

function FormatoTitulo({ p }: { p: Projeto }) {
  const app = p.tipo === 'App'
  const linha = [ROTULO_TIPO[p.tipo], p.status === 'em-desenvolvimento' ? cardProjeto.selo : null]
    .filter(Boolean)
    .join(' · ')
  return (
    <Quadro fundo={corComContraste(p.cor ?? '#2b59ff')}>
      <div
        style={{
          position: 'absolute',
          insetInline: 64,
          top: 112,
          textAlign: 'center',
        }}
      >
        {p.logo ? (
          <img src={p.logo} alt="" style={{ height: 56, margin: '0 auto' }} />
        ) : (
          <p
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {p.nomeCapa ?? p.nome}
          </p>
        )}
        <p style={{ marginTop: 14, fontSize: 20, fontWeight: 500, opacity: 0.8 }}>{linha}</p>
      </div>
      {app && p.capaTelas ? (
        <>
          <Celular
            src={p.capaTelas[0]}
            style={{
              left: '50%',
              width: '31%',
              top: '40%',
              transform: 'translateX(-128%) rotate(-9deg)',
            }}
          />
          <Celular
            src={p.capaTelas[2]}
            style={{
              left: '50%',
              width: '31%',
              top: '40%',
              transform: 'translateX(28%) rotate(9deg)',
            }}
          />
          <Celular
            src={p.capaTelas[1]}
            style={{
              left: '50%',
              width: '36%',
              top: '33%',
              transform: 'translateX(-50%)',
              zIndex: 2,
            }}
          />
        </>
      ) : (
        <Navegador slug={p.slug} style={{ left: '8%', width: '105%', top: '30%', bottom: -40 }} />
      )}
    </Quadro>
  )
}

export function CapaComposta({ projeto: p }: { projeto: Projeto }) {
  const formato =
    p.capaFormato === 'navegador' ? (
      <FormatoNavegador p={p} />
    ) : p.capaFormato === 'mosaico' ? (
      <FormatoMosaico p={p} />
    ) : (
      <FormatoTitulo p={p} />
    )
  return (
    <div style={{ position: 'relative', width: CAPA_W, height: CAPA_H }}>
      {formato}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
