import { useEffect, useRef } from 'react'
import { palette } from '~/content/copy'
import { tecnologias } from '~/content/stack'
import { gsap, prefersReducedMotion, ScrollTrigger } from '~/lib/gsap'

/**
 * Logos coloridos das principais tecnologias (07/12, escolha do Mario), na ordem de `stack.ts`.
 * Arquivos em `public/images/stack/`: versões "original" do Devicon (MIT); GSAP, Framer, Gemini,
 * three.js e WordPress vêm do Simple Icons (CC0) na cor da marca, com three.js e Framer em branco
 * (o preto oficial some no fundo escuro).
 */
const LOGOS: Record<string, string> = {
  React: 'react',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  HTML: 'html',
  CSS: 'css',
  'Tailwind CSS': 'tailwind-css',
  GSAP: 'gsap',
  'three.js': 'threejs',
  Vite: 'vite',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  Python: 'python',
  WordPress: 'wordpress',
  Figma: 'figma',
  Framer: 'framer',
  Claude: 'claude',
  Gemini: 'gemini',
  n8n: 'n8n',
}

const ITENS = tecnologias
  .filter((t) => LOGOS[t.nome])
  .map((t) => ({ nome: t.nome, arquivo: `/images/stack/${LOGOS[t.nome]}.svg` }))

function Faixa({ copia }: { copia?: boolean }) {
  return (
    <ul
      aria-hidden={copia || undefined}
      aria-label={copia ? undefined : palette.grupos.tecnologias}
      className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
    >
      {ITENS.map(({ nome, arquivo }) => (
        <li key={nome} className="flex shrink-0 items-center gap-2.5 text-texto-2">
          <img
            src={arquivo}
            alt=""
            width={22}
            height={22}

            decoding="async"
            className="size-[22px]"
          />
          <span className="font-mono text-xs whitespace-nowrap">{nome}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Carrossel infinito com os logos das tecnologias (pé do hero). Duas cópias, `xPercent 0 → -50`,
 * linear; para fora da tela, com o botão de pausa do hero e com movimento reduzido.
 */
export function TechMarquee({ pausado }: { pausado: boolean }) {
  const trilho = useRef<HTMLDivElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const pausa = useRef(pausado)

  useEffect(() => {
    const el = trilho.current
    if (!el || prefersReducedMotion()) return
    const t = gsap.to(el, { xPercent: -50, duration: 45, ease: 'none', repeat: -1 })
    tween.current = t
    if (pausa.current) t.pause()
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive && !pausa.current) t.play()
        else t.pause()
      },
    })
    return () => {
      st.kill()
      t.kill()
      tween.current = null
    }
  }, [])

  useEffect(() => {
    pausa.current = pausado
    if (pausado) tween.current?.pause()
    else tween.current?.play()
  }, [pausado])

  return (
    <div className="min-w-0 flex-1 overflow-clip [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div ref={trilho} className="flex w-max">
        <Faixa />
        <Faixa copia />
      </div>
    </div>
  )
}
