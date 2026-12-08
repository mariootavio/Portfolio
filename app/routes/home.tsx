import { seoTextos } from '~/content/copy'
import { seo } from '~/lib/seo'
import { CtaFinal } from '~/sections/CtaFinal'
import { Experiencia } from '~/sections/Experiencia'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Projetos } from '~/sections/Projetos'
import { Servicos } from '~/sections/Servicos'
import { Stack } from '~/sections/Stack'
import { Sobre } from '~/sections/Sobre'

export const meta = () => seo({ ...seoTextos.home, path: '/' })

/** Home completa: boot, hero, sobre, serviços, projetos, stack, experiência e CTA final (prompts 03 a 10). O rodapé vem do Shell. */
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
        <CtaFinal />
      </main>
    </>
  )
}
