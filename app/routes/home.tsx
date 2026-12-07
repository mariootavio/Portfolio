import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Projetos } from '~/sections/Projetos'
import { Servicos } from '~/sections/Servicos'
import { Stack } from '~/sections/Stack'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home: boot, hero, sobre, serviços, projetos e stack (prompts 03 a 08). As outras entram nos prompts 09 e 10. */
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
      </main>
    </>
  )
}
