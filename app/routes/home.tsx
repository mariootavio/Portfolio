import { seoTextos } from '~/content/copy'
import { GITHUB, LINKEDIN, SITE_URL } from '~/lib/config'
import { seo } from '~/lib/seo'
import { Experiencia } from '~/sections/Experiencia'
import { Faixa } from '~/sections/Faixa'
import { Fechamento } from '~/sections/Fechamento'
import { Hero } from '~/sections/Hero'
import { Preloader } from '~/sections/Preloader'
import { Processo } from '~/sections/Processo'
import { Projetos } from '~/sections/Projetos'
import { Servicos } from '~/sections/Servicos'
import { Sobre } from '~/sections/Sobre'

export const meta = () =>
  seo({
    ...seoTextos.home,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Mario Otavio',
      jobTitle: 'Desenvolvedor Full-stack & UX/UI Designer',
      url: SITE_URL,
      image: new URL('/og/og-home.png', SITE_URL).href,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'São José do Rio Preto',
        addressRegion: 'SP',
        addressCountry: 'BR',
      },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'UNIRP' },
      worksFor: { '@type': 'Organization', name: 'Prime2B' },
      sameAs: [LINKEDIN, GITHUB],
    },
  })

/** Home (rodada 4): boot, hero, sobre, serviços, projetos, como eu trabalho, faixa, trajetória e frases + banner CTA. O rodapé vem do Shell. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        <Hero />
        <Sobre />
        <Servicos />
        <Projetos />
        <Processo />
        <Faixa />
        <Experiencia />
        <Fechamento />
      </main>
    </>
  )
}
