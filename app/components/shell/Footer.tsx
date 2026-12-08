import { useRef } from 'react'
import { LinkScramble } from '~/components/ui/LinkScramble'
import { Monogram } from '~/components/ui/Monogram'
import { contato, rodape } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { CV, EMAIL, GITHUB, LINKEDIN, MSG, wa } from '~/lib/config'
import { gsap, ScrollTrigger, useGSAP } from '~/lib/gsap'
import { mostrarToast } from '~/lib/navegacao'

const linkCls =
  'inline-flex min-h-9 items-center text-texto-2 transition-colors duration-300 hover:text-texto'

function Coluna({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <nav aria-label={titulo}>
      <p className="label text-rotulo">{titulo}</p>
      <ul className="mt-4 flex flex-col small">{children}</ul>
    </nav>
  )
}

/**
 * Rodapé (prompt 10; COPY §2.9): continua o CTA no mesmo preto, sem corte. `MO_` + 3 colunas,
 * linha de crédito, dica do atalho e o marquee vazado `MARIO OTAVIO —` (30s, para fora da tela,
 * parado com movimento reduzido).
 */
export function Footer() {
  const raiz = useRef<HTMLElement>(null)
  const trilho = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const t = gsap.to(trilho.current, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })
        const st = ScrollTrigger.create({
          trigger: trilho.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? t.play() : t.pause()),
        })
        return () => {
          st.kill()
          t.kill()
        }
      })
      return () => mm.revert()
    },
    { scope: raiz },
  )

  const copiarEmail = () => {
    void navigator.clipboard?.writeText(EMAIL).then(
      () => mostrarToast(contato.copiado),
      () => {},
    )
  }

  const faixa = Array.from({ length: 4 }, () => rodape.marquee).join('')

  return (
    <footer ref={raiz} data-theme="escuro" className="relative overflow-clip bg-fundo text-texto">
      <div className="container-site grid grid-cols-12 gap-x-4 gap-y-12 pt-8 pb-16 md:gap-x-6">
        <div className="col-span-12 md:col-span-3">
          <Monogram link blink />
        </div>
        <div className="col-span-6 md:col-span-3">
          <Coluna titulo={rodape.colunas.navegacao}>
            {rodape.navegacao.map((l) => (
              <li key={l.href}>
                <LinkScramble to={l.href} className={linkCls}>
                  {l.rotulo}
                </LinkScramble>
              </li>
            ))}
          </Coluna>
        </div>
        <div className="col-span-6 md:col-span-3">
          <Coluna titulo={rodape.colunas.projetos}>
            {projetos.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <LinkScramble to={`/projetos/${p.slug}`} className={linkCls}>
                  {p.nome}
                </LinkScramble>
              </li>
            ))}
            <li>
              <LinkScramble to="/projetos" className={linkCls}>
                {rodape.projetosTodos}
              </LinkScramble>
            </li>
          </Coluna>
        </div>
        <div className="col-span-12 md:col-span-3">
          <Coluna titulo={rodape.colunas.contato}>
            <li>
              <a href={wa(MSG.padrao)} target="_blank" rel="noopener" className={linkCls}>
                {rodape.contato.whatsapp}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <button type="button" onClick={copiarEmail} className={linkCls}>
                {rodape.contato.email}
              </button>
            </li>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener" className={linkCls}>
                {rodape.contato.linkedin}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={GITHUB} target="_blank" rel="noopener" className={linkCls}>
                {rodape.contato.github}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={CV} download="mario-otavio-cv.pdf" className={linkCls}>
                {rodape.contato.cv}
              </a>
            </li>
          </Coluna>
        </div>
      </div>

      {/* Marquee vazado (decorativo). */}
      <div aria-hidden className="overflow-clip border-t border-linha py-6 select-none">
        <div ref={trilho} className="flex w-max">
          {[0, 1].map((k) => (
            <span
              key={k}
              className="shrink-0 pr-[0.3em] display-xl whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--color-linha-escura)]"
            >
              {faixa}
            </span>
          ))}
        </div>
      </div>

      <div className="container-site flex flex-col gap-2 border-t border-linha py-6 label text-texto-2 normal-case md:flex-row md:justify-between">
        <p>{rodape.linha}</p>
        <p aria-hidden className="max-lg:hidden">
          {rodape.atalho}
        </p>
      </div>
    </footer>
  )
}
