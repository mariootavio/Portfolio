# Prompt 12 — Página do case de site `/projetos/:slug`

Leia o `PROGRESSO.md`, DESIGN §6.11, §6.15 e COPY §4. Rotina de 5 passos. Referências: digitaldynamus.com.br (breadcrumb, seções numeradas), mourabuild.dev (01–04, próximo projeto), moura-portfolio (visualização full width) e Nasck (abas + progresso).

Estrutura (tema escuro, com o hero na cor do projeto):
1. `Breadcrumb`.
2. **Hero do case:** "Tipo · Categoria" em mono, **nome** em `display-xl` (h1), resumo em `lead`; grade de metadados mono `TIPO · CATEGORIA · PAPEL · STACK`; botões "Ver projeto completo" (âncora) e "Acessar site ↗" (só Amparo landing); capa grande em `Bracketed` sobre um bloco na `projeto.cor`.
3. `AnchorTabs` sticky abaixo do header, com o indicador azul deslizando e a barra de progresso de leitura no header.
4. Seções **01 Visão geral · 02 O desafio · 03 O que eu fiz** (texto na col 1–7, número da seção em `numero` na col 10–12). Campo vazio = seção não renderiza e a aba some.
5. **04 Visualização:** `SiteViewer` lendo o `manifest.json` do projeto: fatias empilhadas na largura do container dentro do chrome mínimo, lazy por fatia, toggle Desktop/Mobile só se houver mobile, abas por página só se houver mais de uma, "Tela cheia" (Esc sai).
6. **05 Ferramentas:** lista com nome em `tag` e uma linha de uso.
7. **06 Resultado** (só se existir).
8. **Não** mostrar em qual empresa o projeto foi feito (decisão de 07/12).
9. `NextProject` (próximo na ordem de `projetos.ts`, circular) + "Voltar para todos os projetos" + CTA WhatsApp com `MSG.case(nome)`.

SEO: `title`, description, canonical, OG (gere `og-<slug>.png` 1200×630 com a capa + nome em Archivo), JSON-LD `CreativeWork`. `alt` conforme COPY §4.4.

**Pronto quando:** os 11 sites abrem com a visualização completa, sem CLS, sem nenhum link externo (exceto Amparo), e a página do maior projeto (Amparo, ~17.000px) rola sem travar. Commit, push, PROGRESSO.
