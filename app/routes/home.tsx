import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot + hero (prompts 03 e 04). As outras seções entram nos prompts 05 a 10. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
      </main>
    </>
  )
}
