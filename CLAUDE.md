# CLAUDE.md: portfólio Mario Otavio

> **Leia o `PROGRESSO.md` antes de tudo.** Ele diz onde o trabalho parou e quais decisões valem sobre este arquivo.

Você vai construir o site portfólio do **Mario Otavio** (Desenvolvedor Full-stack & UX/UI Designer). Mesma stack e mesmo fluxo da landing do Amparo (`https://github.com/ccriascco/lp-amparo`), com identidade, tom e estrutura novos. Proposta: **tech, com pegada hacker, objetiva e sem cara de site feito por IA**.

## Fontes de verdade (nesta ordem de prioridade)
1. **`PROGRESSO.md` → "Decisões"**: ajustes aprovados pelo Mario. Valem sobre tudo.
2. **`DESIGN.md`** + **`mockup/hero.html`** (hero aprovado): identidade, tokens, componentes, movimento.
3. **`COPY.md`**: todos os textos e os dados dos projetos. Não invente texto, número, resultado, depoimento nem cliente.
4. **`CONTEXTO.md`**: o handoff completo (histórico e motivos). É anterior ao hero da roda: onde falar de marquee de 2 linhas, carrossel ou hero só com o nome, vale o DESIGN.md.
5. Skills: `frontend-design` > `web-design-guidelines` > `seo-audit` > `design-taste-frontend` (só acabamento).

Se algo não estiver definido, escolha a opção mais simples e coerente com o DESIGN.md e registre em `PROGRESSO.md` → "Decisões do Claude (revisar)".

## Stack
| Camada | Ferramenta |
|---|---|
| Build | Vite 8 + TypeScript 7, Node 22 |
| Rotas + pré-render | **React Router 8 em modo framework**, `ssr: false` + `prerender` com todas as rotas (`/`, `/projetos`, `/projetos/<cada slug>`, 404). Se a versão instalada exigir outra API, siga a doc oficial e registre a decisão |
| UI | React 19, Tailwind CSS 4 (`@tailwindcss/vite`, tokens em `@theme`), `clsx` |
| Animação | GSAP 3.15 + `@gsap/react`: ScrollTrigger, SplitText, ScrambleTextPlugin, DrawSVGPlugin. Lenis 1.3 no ticker do GSAP |
| 3D | three + @react-three/fiber, **um** componente (`DitherField`), `React.lazy` |
| Ícones | `lucide-react` (só setas, busca, menu, fechar, copiar, download) |
| Fontes | `@fontsource-variable/archivo` (wdth) + `@fontsource/ibm-plex-mono`. Nada de Google Fonts |
| Imagens | `sharp` (`npm run images`, `npm run slices`) |
| Qualidade | oxlint, Prettier + `prettier-plugin-tailwindcss`, `playwright-core` para scripts de checagem |
| Deploy | Netlify: `npm run build`, publish `build/client` (pasta do React Router; conferir), `NODE_VERSION=22`, cache imutável em `/assets/*`, 7 dias em `/images/*`, redirect 404 |

**Copiar do repositório do Amparo e adaptar** (não reescrever do zero): `src/lib/gsap.ts` (+ ScrambleText), `src/lib/appear.ts` (sem blur, ver DESIGN §7), `src/lib/intro.ts` (chave `mo:boot`), `src/lib/useReducedMotion.ts`, `scripts/process-images.mjs`, `scripts/check-grid.mjs` (container 1280/1440 com corte em 1500), `netlify.toml`, `.oxlintrc.json`, `.prettierrc.json`, `tsconfig*`, o padrão de `React.lazy` do `AiSphere`. Para ler: `git clone --depth 1 https://github.com/ccriascco/lp-amparo ../lp-amparo-ref`.

## Estrutura
```
app/                      (ou src/, conforme o React Router)
  root.tsx, routes.ts, index.css
  routes/      home.tsx, projetos.tsx, projeto.tsx, not-found.tsx
  content/     copy.ts, projetos.ts, stack.ts   ← espelham o COPY.md
  lib/         gsap.ts, appear.ts, intro.ts, useReducedMotion.ts, config.ts, seo.ts, contraste.ts
  components/
    shell/     Header, CommandPalette, Cursor, PageTransition, Footer, Grain, SkipLink
    ui/        Button, Chip, Bracketed, SectionLabel, GridLines, Monogram, StatusBadge, Toast, NomeRolante, Papeis
    projeto/   ProjectWheel, ProjectIndex, ProjectTile, SiteViewer, PhoneJourney, FlowGallery, Lightbox, AnchorTabs, NextProject
    three/     DitherField
  sections/    Preloader, Hero, Sobre, Servicos, Projetos, Stack, Experiencia, CtaFinal
public/        images/, og/, cv/, favicon.svg, robots.txt, llms.txt
scripts/       process-images.mjs, slice-captures.mjs, check-grid.mjs, check-a11y.mjs
assets/        brand/, fotos/, projetos/, referencias/ (originais; não vão para o build)
```

## Rotina obrigatória por seção (5 passos)
1. **Planejar** com `frontend-design`: escreva no `PROGRESSO.md` → "Plano da seção" 5 linhas: referência usada, composição na grade de 12 colunas, o detalhe que torna a seção memorável, o que **não** vai ter. Se parecer template (cards iguais, tudo centralizado, ícone + título + texto), refaça o plano.
2. **Construir** estático e responsivo primeiro, com o acabamento da `design-taste-frontend` (bordas no container, 44px de toque, nada estourando em 320px, microinterações). Textos só do `copy.ts`.
3. **Animar** comparando lado a lado com a referência da seção (DESIGN §2 e §7): tempo, curva, ordem.
4. **Revisar no navegador** em **1920, 1500, 1440, 1280 e 390**: grade, quebras de texto, animação, movimento reduzido e teclado. Não precisa salvar screenshots.
5. **Checar** com `web-design-guidelines` (só os arquivos da seção) e `seo-audit` (quando a seção tiver heading/conteúdo indexável) → `npm run build` e `npm run lint` sem erro → commit → atualizar `PROGRESSO.md`.

Nenhuma seção está pronta sem os 5 passos.

### Como usar as skills
- `frontend-design`: planejamento e crítica. Cores e fontes já estão decididas: não proponha outras.
- `design-taste-frontend`: **não rode** `start.mjs deal`, `start.mjs css`, `deal.mjs`, `moments.mjs pick` nem `gate.mjs --start` (sorteiam paleta/fonte e armam o gate). Ignore as regras dela contra marquee, pin, scrub e parallax: o DESIGN.md pede esses efeitos. Use os checks de layout/perf dela na revisão final.
- `web-design-guidelines`: audita acessibilidade e UX. Corrija tudo que não conflite com o DESIGN.md; o que conflitar vai para o PROGRESSO.md com o motivo.
- `seo-audit`: metadados, headings, JSON-LD, sitemap, performance. Rodar por seção e numa auditoria final.

Instalação (Fase 0, um comando por vez):
```bash
npx skills add https://github.com/anthropics/skills --skill frontend-design
npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines
npx skills add https://github.com/coreyhaines31/marketingskills --skill seo-audit
npx skills add https://github.com/leonxlnx/taste-skill --skill design-taste-frontend
```
São as mesmas fontes do `skills-lock.json` da lp-amparo (a `seo-audit` é a única nova). O prompt 00 manda conferir com `npx skills ls` e instalar o que faltar.
As pastas das skills ficam fora do git; o `skills-lock.json` é versionado.

## Regras técnicas
- `useGSAP({ scope })` em toda seção; `gsap.matchMedia()` com `MQ.desktop`, `MQ.mobile`, `MQ.reduce`.
- Lenis: `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`. Sem Lenis em movimento reduzido. Recriar/`resize` o Lenis e `ScrollTrigger.refresh()` a cada troca de rota.
- Código que toca `window`, `document`, GSAP ou three só roda no cliente (`useEffect`/`useGSAP`); o pré-render tem que gerar HTML com **todo o texto visível**.
- `overflow: clip` nos shells (não `hidden`).
- Animar só `transform`, `opacity`, `clip-path`, `strokeDashoffset`. Loops só quando visíveis.
- Imagens: `<picture>` WebP/AVIF, `width`/`height`, `loading="lazy"` fora da 1ª dobra, o H1 do hero é o LCP (sem imagem acima da dobra).
- Todo CTA de contato usa `wa(MSG.x)` do `config.ts`, `target="_blank" rel="noopener"`.
- Contagens (projetos por tecnologia, por categoria, total) sempre **calculadas** de `projetos.ts`.

## Não negociáveis
- Cores e fontes só do DESIGN.md. Azul é sinal (≤ 10% da tela). Nada de azul→roxo.
- Container 1440 (≥ 1500px) / 1280 / fluido 20px, igual em todas as seções.
- Nenhum depoimento, métrica, logo de cliente ou resultado inventado. Nenhum link externo para sites de clientes. Nenhum selo de "no ar".
- Único link externo de projeto: `lp.amparo-sos.com.br` ("Acessar site ↗").
- Funciona em 320px, com teclado, com leitor de tela e com `prefers-reduced-motion`.
- Lighthouse ≥ 90 nas 4 categorias antes do deploy.

## Fluxo entre PCs
Commit e push ao fim de cada seção → no outro PC: `git pull`, `npm install`, criar `.env` a partir do `.env.example` → abrir o Claude Code e dizer "leia o PROGRESSO.md".

## Comandos
```bash
npm run dev       # desenvolvimento
npm run build     # typecheck + build + prerender
npm run preview   # testar o build
npm run lint      # oxlint
npm run images    # gera WebP/AVIF e tamanhos
npm run slices    # corta capturas longas em fatias de 2000px
```
