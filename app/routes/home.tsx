import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Experiencia } from '~/sections/Experiencia'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Projetos } from '~/sections/Projetos'
import { Servicos } from '~/sections/Servicos'
import { Stack } from '~/sections/Stack'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot, hero, sobre, serviços, projetos, stack e experiência (prompts 03 a 09). O CTA final e o rodapé entram no prompt 10. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Servicos />
        <Projetos />
        <Stack />
        <Experiencia />
      </main>
    </>
  )
}
