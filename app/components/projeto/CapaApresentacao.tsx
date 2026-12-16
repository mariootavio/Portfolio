import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { cardProjeto as t } from '~/content/copy'
import { ROTULO_TIPO, type Projeto } from '~/content/projetos'

export type VarianteCapa = 'card' | 'grande'
/** `alta`: eager + fetchpriority high (1º card da /projetos); `eager`: só eager (2º card). */
export type PrioridadeCapa = 'alta' | 'eager'

type Props = {
  projeto: Projeto
  variante?: VarianteCapa
  prioridade?: PrioridadeCapa
  className?: string
}

/** `sizes` da imagem do navegador: 2 colunas (card) ou largura do container (grande). */
const SIZES_NAV: Record<VarianteCapa, string> = {
  card: '(min-width: 1500px) 610px, (min-width: 768px) 38vw, 84vw',
  grande: '(min-width: 1500px) 870px, (min-width: 768px) 58vw, 84vw',
}
const SIZES_CEL: Record<VarianteCapa, string> = {
  card: '(min-width: 1500px) 220px, (min-width: 768px) 14vw, 40vw',
  grande: '(min-width: 1500px) 300px, (min-width: 768px) 20vw, 40vw',
}

/**
 * CapaApresentacao (rodada 28): o projeto montado em dispositivos sobre um palco. Um componente só
 * para o card da home, o card da /projetos, o "Próximo projeto" dos cases e o og:image.
 * - Palco 4:3 (4:5 abaixo de 768px; `grande`: 2:1), #111318, brilho radial único na cor do projeto
 *   saindo do pé, granulado e malha de pontos estáticos. Geometria toda em `index.css` (`.palco`),
 *   em % do palco, para não medir nada.
 * - Sites: navegador sangrando pelo pé + celular à direita (só o navegador, maior, sem capa mobile).
 * - Apps: três celulares em leque (`capaTelas`).
 * Os dispositivos têm duas camadas: `[data-disp]` (posição e a entrada, que sobe 40px) e
 * `[data-mov]` (o hover). Os dois são animados pelo GSAP em `animarCards.ts`.
 */
export function CapaApresentacao({ projeto: p, variante = 'card', prioridade, className }: Props) {
  const app = p.tipo === 'App'
  const celular = !app && Boolean(p.capa?.mobile)
  const carregar = prioridade ? 'eager' : 'lazy'
  const prioridadeImg = prioridade === 'alta' ? 'high' : undefined
  const emDesenvolvimento = p.status === 'em-desenvolvimento'

  return (
    <div
      data-capa={p.slug}
      className={clsx('palco', `palco--${variante}`, className)}
      style={{ '--cor': p.cor } as CSSProperties}
    >
      <span aria-hidden data-brilho className="palco-brilho" />
      <span aria-hidden className="palco-grao" />
      <span aria-hidden className="palco-pontos" />

      <span aria-hidden className="palco-marca">
        {p.logo ? <img src={p.logo} alt="" className="h-[22px] w-auto" /> : p.nome}
      </span>
      <span aria-hidden className="palco-tipo">
        {emDesenvolvimento && <span className="rotulo-ponto" />}
        {emDesenvolvimento ? t.selo : ROTULO_TIPO[p.tipo]}
      </span>

      {app && p.capaTelas ? (
        <span className="palco-cena palco-cena--app">
          {(['esq', 'centro', 'dir'] as const).map((lado, i) => (
            <span key={lado} data-disp data-lado={lado} className={`disp-cel disp-cel--${lado}`}>
              <span data-mov className="disp-cel-corpo">
                <Celular
                  src={p.capaTelas![i]}
                  alt={lado === 'centro' ? t.altApp(p.nome) : ''}
                  sizes={SIZES_CEL[variante]}
                  carregar={carregar}
                  prioridade={lado === 'centro' ? prioridadeImg : undefined}
                />
              </span>
            </span>
          ))}
        </span>
      ) : p.capa ? (
        <span className={clsx('palco-cena', !celular && 'palco-cena--solo')}>
          <span data-disp data-lado="nav" className="disp-nav">
            <span data-mov className="disp-nav-corpo">
              <span aria-hidden className="disp-nav-barra">
                <i />
                <i />
                <i />
              </span>
              <img
                src={`${p.capa.desktop}-720.webp`}
                srcSet={`${p.capa.desktop}-720.webp 720w, ${p.capa.desktop}.webp 1440w`}
                sizes={SIZES_NAV[variante]}
                alt={t.altSite(p.nome, ROTULO_TIPO[p.tipo], celular)}
                width={720}
                height={800}
                loading={carregar}
                fetchPriority={prioridadeImg}
                decoding="async"
                className="disp-nav-img"
              />
            </span>
          </span>
          {celular && (
            <span data-disp data-lado="cel" className="disp-cel disp-cel--site">
              <span data-mov className="disp-cel-corpo">
                <Celular
                  src={p.capa.mobile!}
                  alt=""
                  sizes={SIZES_CEL[variante]}
                  carregar={carregar}
                />
              </span>
            </span>
          )}
        </span>
      ) : null}
    </div>
  )
}

/** Moldura de celular em CSS: borda de 6px, ilha dinâmica e reflexo de 1px. */
function Celular({
  src,
  alt,
  sizes,
  carregar,
  prioridade,
}: {
  src: string
  alt: string
  sizes: string
  carregar: 'eager' | 'lazy'
  prioridade?: 'high'
}) {
  // Telas novas (rodada 34) terminam em `-900` e têm a `-450`; as antigas, `.webp` (780) e `-390`.
  const nova = src.endsWith('-900')
  const meia = nova ? `${src.slice(0, -4)}-450` : `${src}-390`
  return (
    <>
      <img
        src={`${meia}.webp`}
        srcSet={`${meia}.webp ${nova ? 450 : 390}w, ${src}.webp ${nova ? 900 : 780}w`}
        sizes={sizes}
        alt={alt}
        width={390}
        height={844}
        loading={carregar}
        fetchPriority={prioridade}
        decoding="async"
        className="disp-cel-img"
      />
      <span aria-hidden className="disp-cel-ilha" />
    </>
  )
}
