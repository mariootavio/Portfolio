import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Servicos } from '~/sections/Servicos'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot, hero, sobre e serviços (prompts 03 a 06). As outras seções entram nos prompts 07 a 10. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Servicos />
      </main>
    </>
  )
}
