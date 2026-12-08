import clsx from 'clsx'
import { useEffect, useState, type CSSProperties } from 'react'
import { simboloDataURL } from '~/components/ui/formasPontos'

/**
 * Camadas decorativas do CTA final (rodada 5, 08/12), atrás das frases. Tudo `aria-hidden`.
 * a) grade de bolinhas em CSS (#1b1f27);
 * b) brilho azul radial (azul 18%, ~60vw) pulsando devagar (CSS, 1 ↔ 1.08, 5s); o contêiner cresce
 *    junto com o retângulo azul (timeline do Fechamento);
 * c) os 4 símbolos de pontos de "O que eu faço" como imagens estáticas (`simboloDataURL`, gerados
 *    uma vez no ocioso), azul e azul-claro a 35%, um em cada canto, com paralaxe leve;
 * d) 6 miniaturas de capas e 6 pílulas de stack em 3 profundidades (`data-prof`), com a área
 *    central livre. A paralaxe (y) fica no contêiner de profundidade e a flutuação no filho
 *    (`data-flutua`), escritas pelo Fechamento (timeline e loop único).
 * Mobile: só 4 assets (2 capas, 2 pílulas) e 2 símbolos.
 */

type Item = {
  tipo: 'capa' | 'pilula'
  /** slug (capa) ou nome da tecnologia (pílula) */
  id: string
  x: string
  y: string
  w?: number
  rot: number
  op: number
  prof: 0 | 1 | 2
  mobile?: boolean
}

const LOGO: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  Figma: 'figma',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  GSAP: 'gsap',
}

const ITENS: Item[] = [
  { tipo: 'capa', id: 'amparo-landing', x: '4%', y: '10%', w: 200, rot: -6, op: 0.7, prof: 2 },
  { tipo: 'capa', id: 'vision2b', x: '77%', y: '7%', w: 180, rot: 5, op: 0.6, prof: 1 },
  {
    tipo: 'capa',
    id: 'boi-delivery',
    x: '6%',
    y: '64%',
    w: 220,
    rot: 4,
    op: 0.8,
    prof: 2,
    mobile: true,
  },
  {
    tipo: 'capa',
    id: 'polimetal',
    x: '76%',
    y: '60%',
    w: 200,
    rot: -7,
    op: 0.7,
    prof: 2,
    mobile: true,
  },
  { tipo: 'capa', id: 'originare', x: '15%', y: '38%', w: 140, rot: 8, op: 0.5, prof: 0 },
  { tipo: 'capa', id: 'cardio-dherma', x: '73%', y: '35%', w: 150, rot: -4, op: 0.55, prof: 0 },
  { tipo: 'pilula', id: 'React', x: '22%', y: '20%', rot: -3, op: 0.8, prof: 1 },
  { tipo: 'pilula', id: 'TypeScript', x: '68%', y: '24%', rot: 4, op: 0.7, prof: 0 },
  { tipo: 'pilula', id: 'Figma', x: '12%', y: '86%', rot: 3, op: 0.8, prof: 1, mobile: true },
  { tipo: 'pilula', id: 'Node.js', x: '72%', y: '88%', rot: -4, op: 0.8, prof: 1, mobile: true },
  { tipo: 'pilula', id: 'NestJS', x: '3%', y: '46%', rot: 5, op: 0.6, prof: 0 },
  { tipo: 'pilula', id: 'GSAP', x: '88%', y: '47%', rot: -6, op: 0.7, prof: 2 },
]

const SIMBOLOS = [
  { forma: 0, cor: '#2b59ff', lado: 240, pos: 'top-[-3%] left-[-2%]', mobile: true },
  { forma: 1, cor: '#8fb0ff', lado: 200, pos: 'top-[-2%] right-[-1%]' },
  { forma: 2, cor: '#8fb0ff', lado: 170, pos: 'bottom-[-3%] left-[1%]' },
  { forma: 3, cor: '#2b59ff', lado: 260, pos: 'bottom-[-4%] right-[-2%]', mobile: true },
]

export function Pilula({ nome, className }: { nome: string; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap',
        className,
      )}
    >
      <img
        src={`/images/stack/${LOGO[nome]}.svg`}
        alt=""
        width={18}
        height={18}
        className="size-[18px]"
      />
      {nome}
    </span>
  )
}

export function FechamentoFundo() {
  const [simbolos, setSimbolos] = useState<string[]>([])

  // Os 4 símbolos viram imagens uma vez, no ocioso (nada no caminho da primeira pintura).
  useEffect(() => {
    const ocioso = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
    const cancelar = window.cancelIdleCallback ?? window.clearTimeout
    const id = ocioso(() => setSimbolos(SIMBOLOS.map((s) => simboloDataURL(s.forma, s.cor, 256))))
    return () => cancelar(id)
  }, [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      <div
        className="fundo-pontos absolute inset-0"
        style={{ '--ponto': '#1b1f27' } as CSSProperties}
      />
      <div
        data-brilho
        className="absolute top-1/2 left-1/2 size-[60vw] -translate-x-1/2 -translate-y-1/2 max-md:size-[110vw]"
      >
        <div className="brilho-pulsa size-full rounded-full bg-[radial-gradient(circle,rgb(43_89_255/0.18),transparent_65%)]" />
      </div>

      {simbolos.map((src, i) => {
        const s = SIMBOLOS[i]
        return (
          <img
            key={i}
            data-simbolo={i}
            src={src}
            alt=""
            width={s.lado}
            height={s.lado}
            className={clsx('absolute opacity-35', s.pos, !s.mobile && 'max-md:hidden')}
            style={{
              width: `clamp(${Math.round(s.lado * 0.55)}px, ${s.lado / 14.4}vw, ${s.lado}px)`,
            }}
          />
        )
      })}

      {([0, 1, 2] as const).map((prof) => (
        <div key={prof} data-prof={prof} className="absolute inset-0">
          <div data-flutua className="absolute inset-0">
            {ITENS.filter((it) => it.prof === prof).map((it) => (
              <div
                key={it.id}
                className={clsx('absolute', !it.mobile && 'max-md:hidden')}
                style={{
                  left: it.x,
                  top: it.y,
                  opacity: it.op,
                  transform: `rotate(${it.rot}deg)`,
                }}
              >
                {it.tipo === 'capa' ? (
                  <picture>
                    <source
                      type="image/avif"
                      srcSet={`/images/projetos/${it.id}/hero-220.avif 220w, /images/projetos/${it.id}/hero-440.avif 440w`}
                      sizes={`${it.w}px`}
                    />
                    <img
                      src={`/images/projetos/${it.id}/hero-220.webp`}
                      srcSet={`/images/projetos/${it.id}/hero-220.webp 220w, /images/projetos/${it.id}/hero-440.webp 440w`}
                      sizes={`${it.w}px`}
                      alt=""
                      width={220}
                      height={138}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-16/10 rounded-[12px] object-cover object-top max-md:!w-[120px]"
                      style={{ width: it.w }}
                    />
                  </picture>
                ) : (
                  <Pilula nome={it.id} className="border-linha-escura bg-grafite text-texto" />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
