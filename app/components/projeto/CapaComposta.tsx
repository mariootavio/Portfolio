import type { CSSProperties } from 'react'
import { cardProjeto } from '~/content/copy'
import type { Projeto } from '~/content/projetos'
import { CAPA_H, CAPA_W, CELULAS, caixaCelula } from './capaTamanho'

/**
 * CapaComposta (rodada 32): a capa do card da /projetos, montada em HTML/CSS num quadro de
 * 1280×960 e fotografada por `scripts/gerar-capas.mjs` (rota só de desenvolvimento
 * `/capa-preview/:slug`). A página só carrega a imagem pronta (`capa-card.webp`).
 * Nenhum texto adicionado; única exceção, o selo "Em desenvolvimento" do Amparo app.
 * - Sites: o quadro inteiro é o site. Bento 12×12 sem padding, gap de 6px em #0B0C0E (as linhas
 *   do gap são o único desenho), 5 células com trechos reais (`bento` em `projetos.ts`, recortados
 *   pelo script em `assets/projetos/<slug>/bento/<A–E>.webp`). Sem moldura, blur ou sombra.
 *   Espelhado na horizontal nos cards de posição par.
 * - Apps: mosaico de 12 celulares (4 colunas × 3, `capaMosaico`) deitado em perspectiva 3D e
 *   ampliado até sangrar pelos 4 lados; colunas pares 12% mais altas. Fundo com a cor do próprio
 *   app (rodada 33): a tela principal (`capaTelas[0]`) cobrindo o quadro, blur 40px, preto a 45%
 *   e grão a 4%.
 */

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  opacity: 0.04,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Fundo desfocado: a tela cobre o quadro, com sobra para o blur não clarear as bordas. */
function Fundo({ src }: { src: string }) {
  return (
    <>
      <img
        src={`${src}.webp`}
        alt=""
        style={{
          position: 'absolute',
          top: -120,
          left: -120,
          width: CAPA_W + 240,
          height: CAPA_H + 240,
          objectFit: 'cover',
          filter: 'blur(40px)',
        }}
      />
      <span style={{ position: 'absolute', inset: 0, background: 'rgb(0 0 0 / 0.45)' }} />
      <span style={RUIDO} />
    </>
  )
}

/** Celular com moldura CSS (raio 32, borda 7px #0B0C0E, ilha) e sombra suave. */
function Celular({ src }: { src: string }) {
  return (
    <span
      style={{
        position: 'relative',
        display: 'block',
        width: CELULAR_W,
        aspectRatio: '390 / 844',
        overflow: 'hidden',
        border: '7px solid #0b0c0e',
        borderRadius: 32,
        background: '#0b0c0e',
        boxShadow: '0 0 0 1px rgb(255 255 255 / 0.08), 0 30px 60px rgb(0 0 0 / 0.45)',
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

const CELULAR_W = 230
const GAP_MOSAICO = 28
const COLUNAS = 4

const MOSAICO: CSSProperties = {
  position: 'absolute',
  left: '50%',
  top: '50%',
  display: 'flex',
  gap: GAP_MOSAICO,
  transform:
    'translate(-50%, -50%) perspective(2400px) rotateX(24deg) rotateY(-6deg) rotateZ(-16deg) scale(1.1)',
  transformStyle: 'preserve-3d',
}

function CapaApp({ telas }: { telas: string[] }) {
  const porColuna = Math.ceil(telas.length / COLUNAS)
  const colunas = Array.from({ length: COLUNAS }, (_, i) =>
    telas.slice(i * porColuna, (i + 1) * porColuna),
  )
  return (
    <div style={MOSAICO}>
      {colunas.map((col, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: GAP_MOSAICO,
            // Colunas pares (2ª e 4ª) 12% mais altas.
            transform: `translateY(${i % 2 ? -6 : 6}%)`,
          }}
        >
          {col.map((src) => (
            <Celular key={src} src={src} />
          ))}
        </div>
      ))}
    </div>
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
        <>
          {p.capaTelas && <Fundo src={p.capaTelas[0]} />}
          <CapaApp telas={p.capaMosaico ?? []} />
        </>
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
