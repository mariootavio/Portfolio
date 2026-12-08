/**
 * Depois do `react-router build`:
 * - copia o 404 pré-renderizado para `build/client/404.html` (a Netlify serve com status 404);
 * - gera `sitemap.xml` com as rotas pré-renderizadas (sem `/kit` e `/404`);
 * - gera `llms.txt` (resumo do Mario + lista de cases) a partir de `projetos.ts`;
 * - acrescenta a linha `Sitemap:` ao `robots.txt`.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const RAIZ = path.resolve(import.meta.dirname, '..')
const CLIENT = path.join(RAIZ, 'build/client')

await fs.copyFile(path.join(CLIENT, '404/index.html'), path.join(CLIENT, '404.html'))
console.log('build/client/404.html')

const vite = await createServer({
  root: RAIZ,
  configFile: false,
  logLevel: 'silent',
  server: { middlewareMode: true },
  appType: 'custom',
})
const { projetos } = await vite.ssrLoadModule('/app/content/projetos.ts')
const { SITE_URL, EMAIL, LINKEDIN, GITHUB } = await vite.ssrLoadModule('/app/lib/config.ts')
const { sobre, fraseResumo } = await vite.ssrLoadModule('/app/content/copy.ts')
await vite.close()

// sitemap.xml: as pastas com index.html pré-renderizado.
const rotas = []
async function andar(dir, rota) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await andar(path.join(dir, e.name), `${rota}${e.name}/`)
    else if (e.name === 'index.html') rotas.push(rota === '/' ? '/' : rota.replace(/\/$/, ''))
  }
}
await andar(CLIENT, '/')
const publicas = rotas.filter((r) => !r.startsWith('/kit') && !r.startsWith('/404')).sort()
const hoje = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicas
  .map(
    (r) =>
      `  <url><loc>${new URL(r, SITE_URL).href}</loc><lastmod>${hoje}</lastmod><priority>${r === '/' ? '1.0' : r === '/projetos' ? '0.9' : '0.7'}</priority></url>`,
  )
  .join('\n')}
</urlset>
`
await fs.writeFile(path.join(CLIENT, 'sitemap.xml'), sitemap)
console.log(`build/client/sitemap.xml (${publicas.length} rotas)`)

// robots.txt com o sitemap.
const robots = await fs.readFile(path.join(CLIENT, 'robots.txt'), 'utf8')
if (!robots.includes('Sitemap:'))
  await fs.writeFile(
    path.join(CLIENT, 'robots.txt'),
    `${robots.trimEnd()}\n\nSitemap: ${new URL('/sitemap.xml', SITE_URL).href}\n`,
  )

// llms.txt
const llms = `# Mario Otavio

> Desenvolvedor Full-stack & UX/UI Designer em São José do Rio Preto, SP. ${fraseResumo}

${sobre.bio}

## Contato
- Site: ${SITE_URL}
- E-mail: ${EMAIL}
- LinkedIn: ${LINKEDIN}
- GitHub: ${GITHUB}

## Projetos
${projetos.map((p) => `- [${p.nome}](${new URL(`/projetos/${p.slug}`, SITE_URL).href}): ${p.tipo} · ${p.categoria}. ${p.resumo}`).join('\n')}
`
await fs.writeFile(path.join(CLIENT, 'llms.txt'), llms)
console.log('build/client/llms.txt')
