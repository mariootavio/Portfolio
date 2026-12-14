import type { ComponentType } from 'react'
import { faq, seoTextos } from '~/content/copy'
import { GITHUB, LINKEDIN, SITE_URL } from '~/lib/config'
import { seo } from '~/lib/seo'
import { temVirada, type HandleRota, type TemaSecao } from '~/lib/viradas'
import { Experiencia } from '~/sections/Experiencia'
import { Faixa } from '~/sections/Faixa'
import { Faq } from '~/sections/Faq'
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
      '@graph': [PESSOA, FAQ_LD],
    },
  })

const PESSOA = {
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
  knowsAbout: [
    'React',
    'TypeScript',
    'Node.js',
    'React Native',
    'Figma',
    'UX/UI Design',
    'SEO',
    'Agentes de IA',
  ],
  worksFor: { '@type': 'Organization', name: 'Prime2B' },
  sameAs: [LINKEDIN, GITHUB],
}

/** FAQPage (JSON-LD) só com as respostas confirmadas: as que têm trecho pendente ficam de fora. */
const FAQ_LD = {
  '@type': 'FAQPage',
  mainEntity: faq.itens
    .filter((i) => !i.confirmar && i.resposta)
    .map((i) => ({
      '@type': 'Question',
      name: i.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: i.resposta },
    })),
}

/** O footer sobe com virada se a página termina numa cor diferente (o CTA termina azul). */
export const handle: HandleRota = { temaFim: 'azul' }

/**
 * Seções da home na ordem, cada uma com o tema (rodada 8: único lugar onde ele é declarado). A
 * virada arredondada sai de `temVirada`: só onde a cor muda.
 */
const SECOES: { C: ComponentType<{ virada?: boolean }>; tema: TemaSecao }[] = [
  { C: Hero, tema: { entra: 'escuro' } },
  { C: Sobre, tema: { entra: 'escuro' } },
  { C: Servicos, tema: { entra: 'claro' } },
  { C: Projetos, tema: { entra: 'escuro' } },
  { C: Processo, tema: { entra: 'claro' } },
  { C: Faixa, tema: { entra: 'claro' } },
  { C: Experiencia, tema: { entra: 'branco' } },
  { C: Faq, tema: { entra: 'escuro' } },
  { C: Fechamento, tema: { entra: 'escuro', sai: 'azul' } },
]

/** Home (rodada 8): boot + as seções da lista. O rodapé vem do Shell. */
export default function Home() {
  return (
    <>
      <Preloader />
      <main id="conteudo">
        {SECOES.map(({ C, tema }, i) => (
          <C key={i} virada={temVirada(SECOES[i - 1]?.tema, tema)} />
        ))}
      </main>
    </>
  )
}
