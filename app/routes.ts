import { index, route, type RouteConfig } from '@react-router/dev/routes'

/** `/capa-preview/:slug` só existe no servidor que o `scripts/gerar-capas.mjs` abre (rodada 30). */
const CAPA_PREVIEW = process.env.CAPA_PREVIEW === '1'

export default [
  index('routes/home.tsx'),
  route('projetos', 'routes/projetos.tsx'),
  route('projetos/:slug', 'routes/projeto.tsx'),
  // Página de componentes: não indexada e fora do sitemap.
  route('kit', 'routes/kit.tsx'),
  ...(CAPA_PREVIEW ? [route('capa-preview/:slug', 'routes/capa-preview.tsx')] : []),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
