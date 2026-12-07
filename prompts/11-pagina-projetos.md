# Prompt 11 — Página `/projetos`

Leia o `PROGRESSO.md`, DESIGN §6.7 e COPY §3. Rotina de 5 passos. Referências: vsmacedodev.com (filtros com contagem) e a lista do Nasck.

- `Breadcrumb`, `SectionLabel`, **PROJETOS** em `display-xl` (é o `h1` desta página), intro.
- Filtros em chips com contagem calculada (`Todos 13`, `Landing pages 8`, `Institucionais 3`, `Apps 2` — conferir os números com `projetos.ts`). Estado do filtro na URL (`?tipo=apps`) para ser compartilhável; o HTML pré-renderizado mostra "Todos".
- Grade de `ProjectTile`: 3 colunas ≥ 1280, 2 em tablet, 1 no mobile. Mesmo tamanho para todos. Número `01 /` pela ordem da lista.
- Trocar de filtro: os que saem fazem fade 0.2s, a grade se reorganiza com Flip (`gsap/Flip`, gratuito) e os que entram fazem appear.
- No fim, o bloco de CTA reaproveitado da home.
- Meta e JSON-LD da página (COPY §6), `ItemList` com os cases.

**Pronto quando:** filtro funciona com teclado e leitor de tela (anuncia "8 projetos"), e a página tem um `h1` só. Commit, push, PROGRESSO.
