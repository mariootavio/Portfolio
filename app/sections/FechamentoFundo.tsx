import clsx from 'clsx'
import type { CSSProperties } from 'react'

/**
 * Camadas decorativas do CTA final (rodada 5, 08/12), atrás das frases. Tudo `aria-hidden`.
 * Fundo preto liso, sem nenhum destaque azul (rodada 21: saíram os 4 símbolos de pontos azuis e o
 * brilho radial, que já estava desligado). Ficam só as miniaturas dos projetos e as pílulas de
 * tecnologia, em 3 profundidades (`data-prof`), espalhadas fora da área do texto. A paralaxe (y)
 * fica no contêiner de profundidade e a flutuação no filho (`data-flutua`), as duas escritas pelo
 * loop único do Fechamento; cada item (`data-asset`) foge para fora da tela quando o azul começa
 * a subir (timeline).
 * Mobile: 4 miniaturas e 3 pílulas nas bordas de cima e de baixo.
 */

type Item = {
  tipo: 'capa' | 'pilula'
  /** slug (capa) ou nome da tecnologia (pílula) */
  id: string
  /** Posição no desktop (left/top em relação à tela; `calc(... - Npx)` sangra na borda). */
  x: string
  y: string
  /** Posição no mobile (só para os itens que aparecem lá). */
  mx?: string
  my?: string
  w?: number
  rot: number
  /** Escala leve (tamanhos um pouco diferentes entre as pílulas). */
  esc?: number
  prof: 0 | 1 | 2
}

const LOGO: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  Figma: 'figma',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  GSAP: 'gsap',
  'Tailwind CSS': 'tailwind-css',
  Vite: 'vite',
}

/** Opacidade por profundidade: longe (0) mais apagado e menor; perto (2) maior e mais rápido. */
const OPACIDADE = [0.45, 0.65, 0.8]

/**
 * Rodada 21: posições soltas e fixas, sem formar anel em volta do texto. O texto (as duas frases)
 * fica no meio; em volta dele há uma área livre (≥ 80px, contando a paralaxe até a fuga). Os itens
 * ficam na faixa de cima (abaixo do header e nos cantos fora da pílula do header) e na faixa de
 * baixo, que é a maior; nas laterais do texto não cabe nada inteiro em 1280–1500. Os de baixo usam
 * as profundidades 0–1 (sobem menos com a paralaxe). Conferido em 1280×800, 1440/1500×900 e
 * 1920×900/1080. Mobile: os 7 com `mx/my` (4 miniaturas e 3 pílulas), nas bordas de cima e de baixo;
 * em cima só profundidades 0–1 (a 2 subiria para baixo do header), em baixo as de profundidade 2.
 */
const ITENS: Item[] = [
  // Cantos de cima (fora da pílula do header)
  {
    tipo: 'capa',
    id: 'amparo-landing',
    x: 'calc(0% - 30px)',
    y: 'calc(0% + 22px)',
    mx: '-4%',
    my: '74%',
    w: 190,
    rot: -6,
    prof: 2,
  },
  {
    tipo: 'capa',
    id: 'boi-delivery',
    x: 'calc(100% - 166px)',
    y: 'calc(0% + 30px)',
    mx: 'calc(100% - 104px)',
    my: '80%',
    w: 196,
    rot: 6,
    prof: 2,
  },
  // Faixa de cima, abaixo do header
  {
    tipo: 'pilula',
    id: 'React',
    x: '27%',
    y: 'calc(0% + 118px)',
    mx: '36%',
    my: 'calc(0% + 120px)',
    rot: -3,
    esc: 1.05,
    prof: 0,
  },
  { tipo: 'pilula', id: 'TypeScript', x: '47%', y: 'calc(0% + 128px)', rot: 4, esc: 0.92, prof: 0 },
  {
    tipo: 'pilula',
    id: 'Figma',
    x: '66%',
    y: 'calc(0% + 120px)',
    mx: '36%',
    my: '69%',
    rot: 3,
    prof: 0,
  },
  // Faixa de baixo: linha de cima (profundidade 1 a partir de 75%, 0 a partir de 71%)…
  {
    tipo: 'capa',
    id: 'maestralle',
    x: '2%',
    y: '76%',
    mx: '-4%',
    my: 'calc(0% + 156px)',
    w: 210,
    rot: 4,
    prof: 1,
  },
  { tipo: 'capa', id: 'vision2b', x: '29%', y: '72%', w: 150, rot: 4, prof: 0 },
  { tipo: 'pilula', id: 'Vite', x: '47%', y: '78%', rot: -3, esc: 1.1, prof: 1 },
  { tipo: 'capa', id: 'polimetal', x: '58%', y: '72%', w: 136, rot: -5, prof: 0 },
  {
    tipo: 'capa',
    id: 'allentare',
    x: 'calc(100% - 190px)',
    y: '77%',
    mx: 'calc(100% - 110px)',
    my: 'calc(0% + 156px)',
    w: 160,
    rot: -6,
    prof: 1,
  },
  // …e linha de baixo, encostando na borda.
  {
    tipo: 'pilula',
    id: 'Node.js',
    x: '20%',
    y: '90%',
    mx: '34%',
    my: '90%',
    rot: -4,
    esc: 0.95,
    prof: 0,
  },
  { tipo: 'pilula', id: 'GSAP', x: '36%', y: '92%', rot: -6, esc: 1.08, prof: 0 },
  { tipo: 'pilula', id: 'Tailwind CSS', x: '52%', y: '93%', rot: 3, esc: 0.95, prof: 0 },
  { tipo: 'capa', id: 'cardio-dherma', x: '71%', y: '88%', w: 150, rot: -4, prof: 0 },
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
        loading="lazy"
        decoding="async"
        className="size-[18px]"
      />
      {nome}
    </span>
  )
}

export function FechamentoFundo() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      {([0, 1, 2] as const).map((prof) => (
        <div key={prof} data-prof={prof} className="absolute inset-0">
          <div data-flutua className="absolute inset-0">
            {ITENS.filter((it) => it.prof === prof).map((it) => (
              <div
                key={it.id}
                data-asset
                className={clsx('asset-pos absolute', !it.mx && 'max-md:hidden')}
                style={
                  {
                    '--xd': it.x,
                    '--yd': it.y,
                    '--xm': it.mx ?? it.x,
                    '--ym': it.my ?? it.y,
                    opacity: OPACIDADE[it.prof],
                    transform: `rotate(${it.rot}deg) scale(${it.esc ?? 1})`,
                  } as CSSProperties
                }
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
