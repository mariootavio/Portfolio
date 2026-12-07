import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Projetos } from '~/sections/Projetos'
import { Servicos } from '~/sections/Servicos'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot, hero, sobre, serviços e projetos (prompts 03 a 07). As outras entram nos prompts 08 a 10. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Servicos />
        <Projetos />
      </main>
    </>
  )
}
