import type { CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { CAPA_H, CAPA_W } from './capaTamanho'

/**
 * CapaComposta (rodada 31): o padrão único de capa do card da /projetos, montado em HTML/CSS num
 * quadro de 1280×960 e fotografado por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). A página só carrega a imagem pronta (`capa-card.webp`).
 * Nenhum texto, logo, nome ou pílula de tipo: só imagens do próprio projeto. Única exceção: o selo
 * "Em desenvolvimento" do Amparo app.
 * - Sites: fundo = a 1ª dobra do próprio site, ampliada, com blur de 40px, preto a 55% e grão a
 *   4%; navegador (74%, 4% à esquerda do centro, top 10%, sangrando pelo pé) com a captura longa;
 *   celular (21%, right 6%, top 30%) com a capa mobile; card de apoio (30%, left 4%, bottom 8%) com
 *   uma seção interna real (`recorte` em `projetos.ts`). Sem capa mobile, o card de apoio vai para
 *   o lugar do celular.
 * - Apps: fundo = a tela principal, com o mesmo tratamento; 5 celulares iguais (22%) em fila, o do
 *   meio reto e 6% mais alto, os outros descendo 4% por degrau, os das pontas cortados.
 */

const SOMBRA = '0 40px 80px rgb(0 0 0 / 0.55)'

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  opacity: 0.04,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Fundo desfocado: a imagem cobre o quadro (com sobra para o blur não clarear as bordas). */
function Fundo({ src }: { src: string }) {
  return (
    <>
      <img
        src={src}
        alt=""
        style={{
          position: 'absolute',
          top: -120,
          left: -120,
          width: CAPA_W + 240,
          height: CAPA_H + 240,
          objectFit: 'cover',
          objectPosition: 'top',
          filter: 'blur(40px)',
        }}
      />
      <span style={{ position: 'absolute', inset: 0, background: 'rgb(0 0 0 / 0.55)' }} />
      <span style={RUIDO} />
    </>
  )
}

/** Captura desktop longa a partir do topo: as duas primeiras fatias de 1440×2000. */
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

/** Navegador: barra de 28px #1A1D23 só com os 3 pontos, sem URL. */
function Navegador({ slug, style }: { slug: string; style: CSSProperties }) {
  return (
    <span
      style={{
        position: 'absolute',
        overflow: 'hidden',
        borderRadius: '14px 14px 0 0',
        background: '#1a1d23',
        boxShadow: SOMBRA,
        ...style,
      }}
    >
      <span
        style={{ display: 'flex', alignItems: 'center', gap: 8, height: 28, padding: '0 14px' }}
      >
        {[0, 1, 2].map((i) => (
          <i key={i} style={{ width: 9, height: 9, borderRadius: 99, background: '#3a3f48' }} />
        ))}
      </span>
      <CapturaLonga slug={slug} />
    </span>
  )
}

/** Celular com moldura CSS (raio 32, borda 7px #0B0C0E, ilha). */
function Celular({ src, style }: { src: string; style: CSSProperties }) {
  return (
    <span
      style={{
        position: 'absolute',
        aspectRatio: '390 / 844',
        overflow: 'hidden',
        border: '7px solid #0b0c0e',
        borderRadius: 32,
        background: '#0b0c0e',
        boxShadow: `0 0 0 1px rgb(255 255 255 / 0.1), ${SOMBRA}`,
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
          borderRadius: 25,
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

/** Card de apoio: a seção interna recortada da captura (`recortes/apoio.webp`), à frente. */
function Apoio({ slug, style }: { slug: string; style: CSSProperties }) {
  return (
    <img
      src={`/assets/projetos/${slug}/recortes/apoio.webp`}
      alt=""
      style={{
        position: 'absolute',
        display: 'block',
        height: 'auto',
        borderRadius: 12,
        boxShadow: `0 0 0 1px rgb(255 255 255 / 0.1), ${SOMBRA}`,
        zIndex: 3,
        ...style,
      }}
    />
  )
}

function Selo() {
  return (
    <span
      style={{
        position: 'absolute',
        top: 32,
        left: 32,
        zIndex: 5,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        height: 40,
        padding: '0 18px 0 14px',
        borderRadius: 999,
        background: 'rgb(10 11 13 / 0.6)',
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

function CapaSite({ p }: { p: Projeto }) {
  const mobile = p.capa?.mobile
  return (
    <>
      <Fundo src={`${p.capa!.desktop}.webp`} />
      <Navegador slug={p.slug} style={{ left: '9%', width: '74%', top: '10%', bottom: -40 }} />
      {mobile && (
        <Celular src={mobile} style={{ right: '6%', top: '30%', width: '21%', zIndex: 2 }} />
      )}
      {p.recorte && (
        <Apoio
          slug={p.slug}
          style={
            mobile
              ? { left: '4%', bottom: '8%', width: '30%' }
              : { right: '6%', top: '30%', width: '30%' }
          }
        />
      )}
    </>
  )
}

/** Topo de cada celular da fila (% do quadro): centro 6% acima dos vizinhos, depois degraus de 4%. */
const topoFila = (d: number) => (d === 0 ? 14 : 14 + 6 + (Math.abs(d) - 1) * 4)

function CapaApp({ p }: { p: Projeto }) {
  const telas = p.capaFila ?? []
  const meio = Math.floor(telas.length / 2)
  return (
    <>
      <Fundo src={`${telas[meio]}.webp`} />
      {telas.map((src, i) => {
        const d = i - meio
        return (
          <Celular
            key={src}
            src={src}
            style={{
              width: '22%',
              left: `${39 + d * 24}%`,
              top: `${topoFila(d)}%`,
              zIndex: 3 - Math.abs(d),
            }}
          />
        )
      })}
    </>
  )
}

export function CapaComposta({ projeto: p }: { projeto: Projeto }) {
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
      {p.tipo === 'App' ? <CapaApp p={p} /> : <CapaSite p={p} />}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
