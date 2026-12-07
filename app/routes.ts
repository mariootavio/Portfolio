import { index, route, type RouteConfig } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('projetos', 'routes/projetos.tsx'),
  route('projetos/:slug', 'routes/projeto.tsx'),
  // Página de componentes: não indexada e fora do sitemap.
  route('kit', 'routes/kit.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
