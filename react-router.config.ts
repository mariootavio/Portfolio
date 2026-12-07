import type { Config } from '@react-router/dev/config'
import { projetos } from './app/content/projetos'

/**
 * Site 100% estático (Netlify): sem servidor em tempo de execução, todas as rotas
 * pré-renderizadas no build. Os slugs vêm de `content/projetos.ts`.
 * `/404` vira `build/client/404.html` (scripts/postbuild.mjs), que a Netlify serve com status 404.
 */
export default {
  ssr: false,
  prerender: ['/', '/projetos', ...projetos.map((p) => `/projetos/${p.slug}`), '/kit', '/404'],
} satisfies Config
