# Prompt 00 — Setup e fundações

Leia o `PROGRESSO.md`, o `CLAUDE.md`, o `DESIGN.md` (§3–§5 e §7) e o `COPY.md` §1. Depois:

1. **Skills:** confira com `npx skills ls` e instale as que faltarem (CLAUDE.md → Instalação), um comando por vez.
2. **Referência técnica:** clone `https://github.com/ccriascco/lp-amparo` com `--depth 1` em `../lp-amparo-ref` (fora deste repositório) e leia `src/lib/*`, `scripts/process-images.mjs`, `scripts/check-grid.mjs`, `netlify.toml` e os `tsconfig*`.
3. **Projeto:** inspecione a pasta. Se estiver só com o kit, crie o app com **React Router 8 em modo framework** (template oficial com Vite e TypeScript) no próprio diretório, sem apagar o kit. Configure `ssr: false` e `prerender` lendo os slugs de `content/projetos.ts`. Confirme que Vite 8, React 19 e TS 7 são aceitos; se não, use as versões mais altas compatíveis e registre no PROGRESSO.
4. **Dependências:** `gsap @gsap/react lenis three @react-three/fiber lucide-react clsx @fontsource-variable/archivo @fontsource/ibm-plex-mono` e, dev, `tailwindcss @tailwindcss/vite @types/three oxlint prettier prettier-plugin-tailwindcss playwright-core sharp`.
5. **Tokens e fontes:** cole o bloco do DESIGN §3.6 em `index.css`; crie os utilitários de tipografia do §4 (`display-hero`, `display-xl`, `display-l`, `numero`, `h3`, `lead`, `body`, `small`, `label`, `tag`, `code`) com `@utility`; importe `@fontsource-variable/archivo/wdth.css` e Plex Mono 400/500; preload do woff2 latin da Archivo; `::selection` azul a 35% com texto branco; foco por tema (§3.2).
6. **Libs do Amparo (copiar e adaptar):** `gsap.ts` (+ `ScrambleTextPlugin`, `scrollToHash` com offset 96), `appear.ts` (sem blur: y 24, 0.8s, `expo.out`, stagger 0.06), `intro.ts` (chave `mo:boot`), `useReducedMotion.ts`. Crie `config.ts` (COPY §1.1), `contraste.ts` (`textoSobre(hex)` → `'branco' | 'preto'` por razão WCAG) e `seo.ts` (helper de `meta` por rota).
7. **Conteúdo:** `content/copy.ts` com o COPY §1–§2 tipado; `content/projetos.ts` com os 13 projetos da tabela COPY §4.2 (campos `[PREENCHER]` como `undefined`, nunca como texto); `content/stack.ts` com as áreas e tecnologias (COPY §2.6) e funções `projetosQueUsam(tec)` e `contarPorCategoria()`.
8. **Marca:** copie `assets/brand/*.svg` para `app/assets/brand/`; `favicon.svg` em `public/`; gere `apple-touch-icon.png` (180) e `icon-512.png` com sharp.
9. **Componentes base:** `Monogram`, `Button`, `Chip`, `Bracketed`, `SectionLabel`, `GridLines`, `Grain`, `ThemeSection` (aplica `data-theme`, fundo, `container-site` e `overflow: clip`).
10. **Página `/kit`** (não indexada, fora do sitemap): mostra cores, escala tipográfica, monograma nos 2 temas, botões, chips, `Bracketed`, `SectionLabel` e uma seção escura e uma clara com `GridLines`.
11. **Git:** inicialize o repositório e ligue ao `mariootavio/portfolio` (conta pessoal: github.com/mariootavio) (crie no GitHub se ainda não existir; peça para eu criar se você não tiver acesso).
12. **Qualidade e deploy:** `.oxlintrc.json`, `.prettierrc.json`, `netlify.toml` (publish da pasta do client do React Router, NODE 22, headers de cache, 404), `.env.example`, `.gitignore` (skills, `build/`, `.env`), `robots.txt`. Adapte `scripts/check-grid.mjs` para 1920/1500/1440/1280 e para o corte em 1500.
13. Copie `assets/cv/mario-otavio-cv.pdf` para `public/cv/`. `CONTEXTO.md` já vem no kit.

**Pronto quando:** `npm run build` gera HTML estático para `/`, `/projetos`, cada `/projetos/<slug>` e o 404; `/kit` mostra tudo certo em 1920, 1440, 1280 e 390; `npm run lint` sem erro. Commit "setup: fundações do portfólio", push e atualize o PROGRESSO (prompt 00 ✅, decisões tomadas, próximo passo).
