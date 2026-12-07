# PROGRESSO: portfólio Mario Otavio

> Leia este arquivo antes de qualquer coisa. Atualize ao fim de **cada** prompt: status, decisões e próximo passo.

Última atualização: 07/12/2026 · Repositório: `mariootavio/portfolio` (conta pessoal: github.com/mariootavio) (branch `main`; criar no prompt 00) · Deploy: [PREENCHER] `*.netlify.app`

## Situação atual
Prompt 00 pronto: projeto React Router 8 com todas as rotas pré-renderizadas, tokens, fontes, libs, conteúdo tipado, componentes base e `/kit`. Build, typecheck e lint sem erro; grade conferida em 1920/1500/1440/1280.
**Falta só o push:** o repositório `mariootavio/portfolio` ainda não existe no GitHub (o commit está feito localmente e o remote já aponta para ele). Depois de criado: `git push -u origin main`.
Próximo passo: **prompt 01 (assets do Figma)**.

## Mapa
**Fase 1, para começar:** 00 → 04. Termina com o hero aprovado (`mockup/hero.html`) rodando no site. Só depois siga para a fase 2.

| # | Prompt | Entrega | Status |
|---|---|---|---|
| 00 | Setup e fundações | projeto, rotas, tokens, fontes, libs do Amparo, `/kit` | ✅ (push pendente) |
| 01 | Assets do Figma | capturas exportadas, fatiadas e otimizadas (`capa` + `roda`) | ⬜ |
| 02 | Shell | Header, CommandPalette, Cursor, PageTransition, Grain, GridLines | ⬜ |
| 03 | Preloader boot | abertura | ⬜ |
| 04 | **Hero com a roda** | `#inicio` (variação G) | ⬜ |

**Fase 2, o resto do site:**

| # | Prompt | Entrega | Status |
|---|---|---|---|
| 05 | Sobre / whoami | `#sobre` | ⬜ |
| 06 | O que eu faço | `#servicos` (claro) | ⬜ |
| 07 | Projetos (home) | `#projetos` índice `ls -la` | ⬜ |
| 08 | Stack aplicada | `#stack` | ⬜ |
| 09 | Experiência | `#experiencia` (claro) | ⬜ |
| 10 | CTA final + rodapé + DitherField | `#contato` | ⬜ |
| 11 | Página /projetos | lista + filtros | ⬜ |
| 12 | Case de site | `/projetos/:slug` + SiteViewer | ⬜ |
| 13 | Case de app | PhoneJourney + FlowGallery + Lightbox | ⬜ |
| 14 | 404, SEO, performance e deploy | auditoria final | ⬜ |

Legenda: ⬜ não começado · 🟨 em andamento · ✅ pronto · 👀 aguardando revisão do Mario

## Pendências do Mario
- [ ] **Criar o repositório vazio `mariootavio/portfolio` no GitHub** (sem README, sem .gitignore) e avisar; o push é só `git push -u origin main`
- [ ] Revisar as tecnologias por área em `app/content/stack.ts`
- [ ] Conferir as cores de marca extraídas no prompt 01
- [ ] Foto para o Sobre (depois)
- [ ] Textos dos cases (COPY §4.3), um por vez
- [ ] (Opcional) capturas mobile 390px e páginas internas dos institucionais
- [ ] Domínio

## Decisões aprovadas (valem sobre DESIGN.md e COPY.md)
- Identidade: tipografia Archivo (display condensada 62% / texto 100%) + IBM Plex Mono; monograma `MO_`; paleta azul/preto/branco com `nevoa` e `chumbo` no lugar de cinza-escuro/cinza-claro. *(aprovada pelo Mario em 07/12)*
- Título: "Desenvolvedor Full-stack & UX/UI Designer" (escolhido em 07/12).
- **Hero = variação G** (`mockup/hero.html`, escolhida pelo Mario em 07/12): fundo escuro com o campo de pontos, rótulos de terminal, `MARIO OTAVIO` com as letras rolando em 3D (sem bloco no meio), os papéis "Desenvolvedor Full-stack" e "UX/UI Designer" em destaque, e **só o arco de cima** de uma roda com os 13 projetos girando sem parar (sem clicar), cortada no meio, sem mostrar o centro. Faixa do projeto em destaque no pé, com botão de pausar.
- Hero **sem foto**. A única foto do site fica no Sobre e entra depois (07/12).
- **Saíram** (07/12): a faixa de 2 linhas abaixo do hero, o carrossel horizontal de projetos e as outras variações da home. Ficaram em `portfolio-arquivo/` no projeto, fora do kit.
- O status `disponível para projetos` aparece no topo do hero (veio com a variação G aprovada).
- Sem sidebar, sem hero em bento, sem hora local.
- Todos os clientes podem aparecer com nome e marca. Nos cases e cards **não** se cita a empresa (Prime2B/MW Online); empresas só na Experiência (07/12).
- Sites WordPress (inclui Polimetal, Originare e Maestralle): papel = desenvolvedor (07/12).
- CV em `assets/cv/mario-otavio-cv.pdf` → copiar para `public/cv/` no prompt 00.
- Todos os CTAs vão para o WhatsApp. Único link externo de projeto: landing do Amparo.
- Projetos sem ano e sem hierarquia de importância.

## Decisões do Claude (revisar)
- Seção `#projetos` da home virou um **índice `ls -la`** com prévia no hover (prompt 07), para não repetir a roda do hero com outro carrossel.
- Botão de **pausar** a roda no hero (exigência de acessibilidade para movimento automático > 5s); não estava no primeiro mockup da G.
- "Baixar CV" saiu do hero (fica no header/palette e no Sobre).
- React Router 8 (modo framework, `ssr: false` + `prerender`) no lugar do `vite-react-ssg`, que ainda depende do react-router-dom 6.
- Capturas do Figma são de 1920px: exportar a 1440 de largura (2x = 2880).
- Appear sem blur (corte seco), diferente do Amparo.

### Prompt 00 (07/12)
- **Versões:** Vite 8.4, React 19.3, TypeScript 7.0, React Router 8.5 (modo framework), Tailwind 4.3, GSAP 3.15, Lenis 1.3, three 0.187. Todas as versões-alvo foram aceitas, sem rebaixar nada.
- **App em `app/`** (padrão do React Router), alias `~/` → `app/`. Template oficial `create-react-router` gerado fora e copiado para o kit, sem o Dockerfile, o servidor Node e o Google Fonts do template.
- **Pré-render:** `ssr: false` + `prerender` com `/`, `/projetos`, os 13 `/projetos/<slug>` (lidos de `content/projetos.ts`), `/kit` e `/404`. `scripts/postbuild.mjs` copia `404/index.html` → `build/client/404.html`, que a Netlify serve com status 404 real (sem redirect de SPA). Publish: `build/client`.
- **`<Suspense>` em volta do conteúdo no `root.tsx`:** quando a Netlify serve o `404.html` em `/projetos/slug-inexistente`, o client casa outra rota e a hidratação falha; sem essa fronteira o React 19 mantinha os nós antigos e a página aparecia duplicada. Com ela, o React refaz só o conteúdo (testado com um servidor que imita a Netlify).
- **`display-hero`:** em vez de `clamp(4.5rem, 17.5vw, 20rem)`, o tamanho sai da largura útil do container (`min(100vw - 2·gutter, --container) / 5.2`). O original estourava o container em 1920 e passava da tela em 390/320. Agora ocupa ~98% do container em todas as larguras, sempre numa linha.
- **Tema por seção** com cores semânticas do Tailwind (`bg-fundo`, `text-texto`, `text-texto-2`, `border-linha`, `text-rotulo`, `text-destaque`, `bg-superficie`) que leem `--t-*` do `data-theme` mais próximo. Foco = anel 2px `--t-foco`.
- **GridLines no mobile:** só as linhas das colunas 1, 4, 7 e 10 (as 12 linhas em 320px viravam ruído). Do `md` para cima, as 12.
- **Grain:** fixo no body com 3% (escuro). Os 4% em seção clara ficam para o Header (prompt 02) trocar `--grao-opacidade`, já que ele sabe o tema da seção embaixo.
- **`stack.ts`:** áreas e tecnologias montadas só com o que o COPY cita (serviços, experiência e stack dos projetos), com aliases (`React 19` → React, `Supabase (PostgreSQL)` → PostgreSQL e Supabase, `Netlify Functions` → Node.js e Netlify, `Expo` → React Native, `React Three Fiber` → three.js). Experiências por tecnologia tiradas do texto de cada empresa no COPY §2.7. **Revisar** se a lista de cada área está como você quer.
- **`copy.ts`** também traz o §3–§6 (página de projetos, rótulos do case, 404 e SEO), porque as rotas provisórias já usam esses textos.
- **Páginas provisórias** (home, /projetos, case) só com o texto do COPY, para o pré-render gerar HTML indexável. O visual real vem nos prompts 04, 11 e 12.
- **Ícones:** `scripts/build-icons.mjs` (`npm run icons`) gera `apple-touch-icon.png` (180), `icon-512.png` e `favicon-32.png` a partir do `favicon.svg`.
- **`process-images.mjs`** adaptado: mantém o encode AVIF/WebP com limite de 300 KB do Amparo; a lista de slots fica vazia até o prompt 01.
- **`check-grid.mjs`** (`npm run check:grid -- <url>`): confere o `--container` (1440 a partir de 1500, 1280 abaixo) e o conteúdo fora dele em 1920/1500/1440/1280.
- `00-ANALISE.md` fora do git (o LEIA-ME diz que não precisa ir para o repositório).
- Lint: oxlint com o plugin `jsx-a11y` a mais que o Amparo.

## Plano da seção atual
(o Claude Code escreve aqui no passo 1 da rotina)

## Ajustes pendentes
(o Mario escreve aqui o que quer mudar)

## Como retomar em outro computador
```bash
git pull
npm install
cp .env.example .env
```
Abrir o Claude Code e dizer: "leia o PROGRESSO.md e continue".
