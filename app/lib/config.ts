/** Contatos e links globais (COPY.md §1.1). Todo CTA de WhatsApp abre em nova aba. */
export const WHATSAPP = '5517988160500'
export const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
export const MSG = {
  padrao: 'Olá, Mario! Vi seu portfólio e quero conversar sobre um projeto.',
  case: (nome: string) =>
    `Olá, Mario! Vi o projeto ${nome} no seu portfólio e quero conversar sobre algo parecido.`,
  cta: 'Olá, Mario! Quero tirar uma ideia do papel. Podemos conversar?',
  /** CTA azul no fim da /projetos (rodada 28). */
  projetos: 'Olá, Mario! Vi seus projetos no portfólio e quero conversar sobre um projeto.',
  palette: 'Olá, Mario! Vim pelo seu portfólio.',
}
export const EMAIL = 'mariootaviova@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/mario-otavio'
export const GITHUB = 'https://github.com/mariootavio'
export const CV = '/cv/mario-otavio-cv-2026.pdf'
export const SITE_URL = 'https://mariootavio.netlify.app' // [CONFIRMAR] trocar pelo domínio quando comprar
