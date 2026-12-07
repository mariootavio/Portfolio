import { Button } from '~/components/ui/Button'
import { SectionLabel } from '~/components/ui/SectionLabel'
import { ThemeSection } from '~/components/ui/ThemeSection'
import { hero, seoTextos } from '~/content/copy'
import { projetos } from '~/content/projetos'
import { MSG, wa } from '~/lib/config'
import { seo } from '~/lib/seo'
import { Preloader } from '~/sections/Preloader'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home provisória: só a estrutura do hero com o texto do COPY. O hero real é o prompt 04. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <ThemeSection tema="escuro" id="inicio" className="min-h-dvh" containerClassName="pt-32">
          <SectionLabel rotulo={hero.rotulo} indice={hero.status} />
          <p className="mt-6 code text-texto-2">{hero.terminal(projetos.length)}</p>
          <h1 className="mt-10 display-hero">{hero.h1}</h1>
          <div aria-label={hero.papeis.ariaLabel} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {hero.papeis.itens.map((p) => (
              <div key={p.titulo}>
                <p className="label text-texto-2 normal-case">{p.legenda}</p>
                <p className="mt-1 text-[clamp(22px,2.5vw,38px)] font-bold">{p.titulo}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button href={wa(MSG.padrao)} external>
              {hero.botoes.whatsapp}
            </Button>
            <Button href="/projetos" variant="secondary">
              {hero.botoes.projetos}
            </Button>
          </div>
        </ThemeSection>
      </main>
    </>
  )
}
