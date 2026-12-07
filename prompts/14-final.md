# Prompt 14 — 404, SEO, performance e deploy

Leia o `PROGRESSO.md`, DESIGN §9–§10 e COPY §5–§6.

1. **404** em estilo terminal (COPY §5): o comando mostra a rota digitada, `404` em `display-hero` com o cursor azul, botões. `noindex`. Netlify devolve status 404 de verdade.
2. **SEO:** meta por rota, canonical, OG/Twitter com as imagens geradas, `lang="pt-BR"`, JSON-LD (`Person`, `CreativeWork`, `ItemList`), `sitemap.xml` gerado no build (sem `/kit`), `robots.txt`, `manifest.webmanifest`, `llms.txt` com um resumo do Mario e a lista de cases. Rode a `seo-audit` no site todo e corrija.
3. **Acessibilidade:** `web-design-guidelines` em `components/**`, `sections/**` e `routes/**`. Teclado ponta a ponta, leitor de tela (headings, landmarks, nomes dos links), movimento reduzido em todas as páginas.
4. **Performance:** Lighthouse mobile e desktop ≥ 90 nas 4 categorias em `/`, `/projetos` e um case. LCP < 2,5s, CLS < 0,05. Confira o tamanho dos chunks (three separado), as fontes com preload e `font-display: swap`, imagens com `srcset`.
5. **Checks:** `check-grid.mjs` em 1920/1500/1440/1280; checks de layout e perf da `design-taste-frontend` (só os scripts de verificação). Ignore achados contra marquee, loop contínuo e scrub e registre.
6. **Revisão de texto:** compare o site com o `COPY.md` palavra por palavra; liste no PROGRESSO todo `[PREENCHER]`/`[CONFIRMAR]` que ainda existir.
7. **Deploy:** conecte o repositório na Netlify (eu faço o login; me diga o passo), confirme o build, teste o `*.netlify.app` em celular real. Domínio: deixe anotado no PROGRESSO como apontar quando eu comprar.

**Pronto quando:** tudo acima passa e o PROGRESSO tem a lista final de pendências. Commit "release: v1", push.
