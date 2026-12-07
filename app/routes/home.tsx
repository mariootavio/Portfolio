import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot, hero e sobre (prompts 03 a 05). As outras seções entram nos prompts 06 a 10. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
        <Sobre />
      </main>
    </>
  )
}
