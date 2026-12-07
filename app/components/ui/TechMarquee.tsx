import {
  siClaude,
  siCss,
  siFastapi,
  siFigma,
  siFramer,
  siGooglegemini,
  siGreensock,
  siHtml5,
  siJavascript,
  siJquery,
  siLaravel,
  siMysql,
  siN8n,
  siNestjs,
  siNetlify,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siScikitlearn,
  siSupabase,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
  siWordpress,
  type SimpleIcon,
} from 'simple-icons'
import { useEffect, useRef } from 'react'
import { palette } from '~/content/copy'
import { tecnologias } from '~/content/stack'
import { gsap, prefersReducedMotion, ScrollTrigger } from '~/lib/gsap'

/**
 * Logos da stack (Simple Icons, CC0), pelo nome usado em `stack.ts`. Tecnologias sem logo
 * (OpenAI saiu do pacote; "Design system", "DNS/SSL") e as que repetiriam o logo (React Native =
 * React) ficam de fora da faixa.
 */
const LOGOS: Record<string, SimpleIcon> = {
  React: siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  'Tailwind CSS': siTailwindcss,
  GSAP: siGreensock,
  'three.js': siThreedotjs,
  Vite: siVite,
  jQuery: siJquery,
  'Node.js': siNodedotjs,
  NestJS: siNestjs,
  Laravel: siLaravel,
  PHP: siPhp,
  Python: siPython,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  MySQL: siMysql,
  WordPress: siWordpress,
  Netlify: siNetlify,
  Figma: siFigma,
  Framer: siFramer,
  Claude: siClaude,
  Gemini: siGooglegemini,
  n8n: siN8n,
  'scikit-learn': siScikitlearn,
}

const ITENS = tecnologias
  .filter((t) => LOGOS[t.nome])
  .map((t) => ({ nome: t.nome, icone: LOGOS[t.nome] }))

function Faixa({ copia }: { copia?: boolean }) {
  return (
    <ul
      aria-hidden={copia || undefined}
      aria-label={copia ? undefined : palette.grupos.tecnologias}
      className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14"
    >
      {ITENS.map(({ nome, icone }) => (
        <li key={nome} className="flex shrink-0 items-center gap-2.5 text-texto-2">
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current text-texto">
            <path d={icone.path} />
          </svg>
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
