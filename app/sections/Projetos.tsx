import clsx from 'clsx'
import { useRef } from 'react'
import { animarCards } from '~/components/projeto/animarCards'
import { CardProjeto } from '~/components/projeto/CardProjeto'
import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { projetosHome as t } from '~/content/copy'
import { destaques, projetos } from '~/content/projetos'
import { useGSAP } from '~/lib/gsap'
import { VIRADA } from '~/lib/viradas'

/**
 * Projetos selecionados `#projetos` (rodada 28, 15/12). Fundo preto liso (sem barras, brilho nem
 * pontos). Cabeçalho à esquerda: pílula, H2 e, na mesma linha à direita (abaixo do título no
 * mobile), "Ver todos os projetos (N)" com a contagem calculada de `projetos.ts`. Grade de 2
 * colunas com os 6 destaques (`destaque` 1–6), todos com o mesmo peso: gap 32px na horizontal e
 * 72px na vertical; 1 coluna e 48px abaixo de 768px. Card e movimento: `CardProjeto` e
 * `animarCards.ts`.
 */
export function Projetos({ virada }: { virada?: boolean }) {
  const raiz = useRef<HTMLElement>(null)

  useGSAP(() => animarCards(raiz.current!), { scope: raiz })

  return (
    <section
      ref={raiz}
      id="projetos"
      data-theme="escuro"
      data-tema="escuro"
      aria-labelledby="projetos-titulo"
      className={clsx(virada && VIRADA, 'relative overflow-clip bg-fundo text-texto')}
    >
      <div className="container-site py-[clamp(72px,8vw,128px)]">
        <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel rotulo={t.rotulo} />
            <h2 id="projetos-titulo" className="mt-4 h2-secao lg:mt-6">
              {t.h2}
            </h2>
          </div>
          <Button href="/projetos" variant="secondary" className="self-start md:self-auto">
            {t.verTodos(projetos.length)}
          </Button>
        </header>

        <ul className="mt-[clamp(48px,5vw,80px)] grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-8 md:gap-y-[72px]">
          {destaques.map((p) => (
            <li key={p.slug}>
              <CardProjeto projeto={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
