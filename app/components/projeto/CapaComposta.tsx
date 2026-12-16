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
 *   ampliado até sangrar pelos 4 lados; colunas pares 12% mais altas. Rodada 36: fundo de
 *   "estúdio" na cor da marca (`corCapa`, tirada do header das telas; antes, a tela desfocada):
 *   luz radial 18% mais clara no canto superior esquerdo, vinheta 35% mais escura, malha de pontos
 *   brancos a 7% e grão a 4%. Uma cor só; os celulares pousam com sombra no tom da vinheta.
 */

const RUIDO: CSSProperties = {
  position: 'absolute',
  inset: 0,
  opacity: 0.04,
  backgroundImage: "url('/images/ruido.png')",
  backgroundSize: '128px 128px',
  pointerEvents: 'none',
}

/** Mistura um hex com branco (`t` > 0) ou preto (`t` < 0): variações de luz da mesma cor. */
function tom(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const alvo = t > 0 ? 255 : 0
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (alvo - v) * Math.abs(t)))
  return `rgb(${c.join(' ')}`
}

/** Centro da luz (canto superior esquerdo, atrás do mosaico). */
const LUZ = '18% 14%'
/** Malha: no card (~640px de largura) o quadro de 1280 aparece pela metade, então 26px aqui são
 *  os 13px da grade de pontos do site. */
const MALHA = 26

/** Fundo de estúdio (rodada 36), todo na cor da marca. */
function Estudio({ cor }: { cor: string }) {
  return (
    <>
      <span style={{ position: 'absolute', inset: 0, background: cor }} />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at ${LUZ}, ${tom(cor, 0.18)}) 0%, transparent 62%)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 75% 75% at 50% 50%, transparent 45%, ${tom(cor, -0.35)}) 100%)`,
        }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle, rgb(255 255 255 / 0.07) 1.5px, transparent 2.1px)',
          backgroundSize: `${MALHA}px ${MALHA}px`,
          maskImage: `radial-gradient(circle at ${LUZ}, #000 0%, rgb(0 0 0 / 0.35) 75%)`,
        }}
      />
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
        boxShadow: '0 0 0 1px rgb(255 255 255 / 0.08), 0 40px 80px var(--sombra-capa)',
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
        // Sombra dos celulares no tom da vinheta a 60% (não preto puro).
        ['--sombra-capa' as string]: p.corCapa
          ? `${tom(p.corCapa, -0.35)} / 0.6)`
          : 'rgb(0 0 0 / 0.45)',
      }}
    >
      {p.tipo === 'App' ? (
        <>
          {p.corCapa && <Estudio cor={p.corCapa} />}
          <CapaApp telas={p.capaMosaico ?? []} />
        </>
      ) : (
        <CapaSite slug={p.slug} espelhar={espelhar} />
      )}
      {p.status === 'em-desenvolvimento' && <Selo />}
    </div>
  )
}
