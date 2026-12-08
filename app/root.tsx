import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './index.css'

import archivoLatin from '@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url'
import { Suspense, type ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { Route } from './+types/root'
import { Grain } from './components/shell/Grain'
import { NaoEncontrada } from './components/shell/NaoEncontrada'
import { Shell } from './components/shell/Shell'
import { bootScript } from './lib/intro'

export const links: Route.LinksFunction = () => [
  { rel: 'preload', href: archivoLatin, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'manifest', href: '/manifest.webmanifest' },
]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="escuro" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0b0d" />
        {/* Decide o boot antes da primeira pintura (prompt 03). */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {/* Fronteira de hidratação: se o HTML estático for de outra rota (404.html servido em
            /projetos/slug-inexistente), o React refaz só o que está aqui dentro. Sem ela, o React 19
            preserva os nós antigos do <body> e o conteúdo aparece duplicado. */}
        <Suspense>{children}</Suspense>
        <Grain />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <Shell>
      <Outlet />
    </Shell>
  )
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  if (isRouteErrorResponse(error) && error.status === 404)
    return (
      <Shell>
        <NaoEncontrada />
      </Shell>
    )

  const detalhe = import.meta.env.DEV && error instanceof Error ? error.stack : undefined
  return (
    <main id="conteudo" className="container-site py-28 code">
      <h1 className="display-l">Erro</h1>
      {detalhe && <pre className="mt-8 overflow-x-auto text-texto-2">{detalhe}</pre>}
    </main>
  )
}
