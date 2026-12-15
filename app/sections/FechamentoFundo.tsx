import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { tecnologias } from '~/content/stack'

/**
 * Camadas decorativas do CTA final (rodada 5, 08/12), atrás das frases. Tudo `aria-hidden`.
 * Fundo preto liso, sem destaque azul (rodada 21). Rodada 24: todas as capturas dos projetos (os 11
 * sites e as 2 telas de app) e todas as tecnologias do `stack.ts` que têm logo, intercaladas, em 3
 * profundidades (`data-prof`). As posições não são fixas: `espalharAssets` (fechamentoLayout.ts)
 * as distribui pela seção inteira a cada refresh, com espaçamento parecido e fora da área das
 * frases; até lá (e o que não couber) fica escondido (`.asset-solto` sem `data-posto`). A ordem
 * (`data-ordem`) é a prioridade de entrada. A paralaxe (y) fica no contêiner de profundidade e a
 * flutuação no filho (`data-flutua`), as duas escritas pelo loop único do Fechamento; cada item
 * (`data-asset`) foge para fora da tela quando o azul começa a crescer (timeline).
 */

/** Logos em `public/images/stack/` (devicon). Sem logo (Design system, DNS/SSL): fora do fundo. */
const LOGO: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  HTML: 'html',
  CSS: 'css',
  'Tailwind CSS': 'tailwind-css',
  GSAP: 'gsap',
  'three.js': 'threejs',
  'React Native': 'react',
  Vite: 'vite',
  jQuery: 'jquery',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  Laravel: 'laravel',
  PHP: 'php',
  Python: 'python',
  FastAPI: 'fastapi',
  PostgreSQL: 'postgresql',
  Supabase: 'supabase',
  MySQL: 'mysql',
  WordPress: 'wordpress',
  Netlify: 'netlify',
  Figma: 'figma',
  Framer: 'framer',
  'scikit-learn': 'scikit-learn',
}

/** Capturas: os sites usam a miniatura `hero-220/440` (16:10); os apps, a tela `roda-300` (3:4). */
const CAPAS: { id: string; app?: boolean }[] = [
  { id: 'amparo-landing' },
  { id: 'boi-delivery' },
  { id: 'amparo-app', app: true },
  { id: 'vision2b' },
  { id: 'maestralle' },
  { id: 'polimetal' },
  { id: 'allentare' },
  { id: 'lava-jato-carlinhos', app: true },
  { id: 'originare' },
  { id: 'cardio-dherma' },
  { id: 'dih-studio' },
  { id: 'mportes' },
  { id: 'play-arte' },
]
const PILULAS = tecnologias.map((t) => t.nome).filter((n) => n in LOGO)

/** Larguras base das capturas (pequenas e médias; os apps são estreitos). O layout escala tudo
 *  pela largura da tela (`--ec`, ver `espalharAssets`). */
const LARGURAS = [190, 150, 104, 176, 140, 196, 160, 96, 184, 146, 170, 136, 180]
const GIROS = [-6, 4, -3, 6, -5, 3, -2, 5, -4, 2, -7, 4, -3, 6, -5, 2, -4, 5, -2]
const ESCALAS = [1, 0.92, 1.08, 0.96, 1.04, 0.9, 1.1]

type Item = {
  tipo: 'capa' | 'pilula'
  id: string
  app?: boolean
  w?: number
  rot: number
  esc: number
  prof: 0 | 1 | 2
  ordem: number
}

/** Capturas e pílulas intercaladas por igual (≈ 1 captura a cada 3 itens), na ordem de prioridade. */
const ITENS: Item[] = (() => {
  const total = CAPAS.length + PILULAS.length
  const out: Item[] = []
  let c = 0
  let p = 0
  for (let i = 0; i < total; i++) {
    const capa = c < CAPAS.length && (p >= PILULAS.length || c / (i + 1) <= CAPAS.length / total)
    const base = { rot: GIROS[i % GIROS.length], prof: (i % 3) as 0 | 1 | 2, ordem: i }
    if (capa) {
      const { id, app } = CAPAS[c]
      out.push({ ...base, tipo: 'capa', id, app, w: LARGURAS[c], esc: 1 })
      c++
    } else {
      out.push({ ...base, tipo: 'pilula', id: PILULAS[p], esc: ESCALAS[i % ESCALAS.length] })
      p++
    }
  }
  return out
})()

/** Opacidade por profundidade: longe (0) mais apagado e menor; perto (2) maior e mais rápido. */
const OPACIDADE = [0.45, 0.65, 0.8]

export function Pilula({ nome, className }: { nome: string; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap max-md:h-8 max-md:gap-1.5 max-md:px-3 max-md:text-xs',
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
        className="size-[18px] max-md:size-[14px]"
      />
      {nome}
    </span>
  )
}

function Captura({ id, app, w }: { id: string; app?: boolean; w: number }) {
  const largura = `calc(${w}px * var(--ec, 1))`
  const pasta = `/images/projetos/${id}`
  if (app)
    return (
      <picture>
        <source type="image/avif" srcSet={`${pasta}/roda-300.avif`} />
        <img
          src={`${pasta}/roda-300.webp`}
          alt=""
          width={300}
          height={400}
          loading="lazy"
          decoding="async"
          className="block aspect-3/4 rounded-[12px] object-cover"
          style={{ width: largura }}
        />
      </picture>
    )
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={`${pasta}/hero-220.avif 220w, ${pasta}/hero-440.avif 440w`}
        sizes={`${w}px`}
      />
      <img
        src={`${pasta}/hero-220.webp`}
        srcSet={`${pasta}/hero-220.webp 220w, ${pasta}/hero-440.webp 440w`}
        sizes={`${w}px`}
        alt=""
        width={220}
        height={138}
        loading="lazy"
        decoding="async"
        className="block aspect-16/10 rounded-[12px] object-cover object-top"
        style={{ width: largura }}
      />
    </picture>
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
                data-ordem={it.ordem}
                className="asset-solto absolute top-0 left-0"
                style={
                  {
                    opacity: OPACIDADE[it.prof],
                    transform: `rotate(${it.rot}deg) scale(${it.esc})`,
                  } as CSSProperties
                }
              >
                {it.tipo === 'capa' ? (
                  <Captura id={it.id} app={it.app} w={it.w!} />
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
