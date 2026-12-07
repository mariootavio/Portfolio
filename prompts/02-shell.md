# Prompt 02 — Shell: header, command palette, cursor, transição

Leia o `PROGRESSO.md`, o DESIGN §6.1–6.3, §6.8, §6.9, §7 (Header pílula, Troca de página) e o COPY §1. Siga a rotina de 5 passos do CLAUDE.md. Referência: nasck.vercel.app (palette e header) e o header do Amparo (`src/sections/Header.tsx` em `../lp-amparo-ref`).

1. **Layout raiz:** `SkipLink`, `Grain` fixo, `Header`, `<main id="conteudo">`, `Footer` (placeholder até o prompt 10), `Cursor`, `CommandPalette`, `PageTransition`. Lenis iniciado aqui (não em movimento reduzido), recriado e com `ScrollTrigger.refresh()` a cada rota.
2. **Header:** estado topo e estado pílula (> 80px) como no DESIGN §6.2. Detecta o tema da seção sob ele (`data-theme` via ScrollTrigger ou `elementFromPoint`) e troca as cores com transição de 0.3s. `MO_` com cursor piscando. Links de âncora usam `scrollToHash`; em outra rota, navegam para `/#ancora`. Menu mobile em folha cheia, foco preso, Esc fecha.
3. **CommandPalette:** `<dialog>` com `role="combobox"` + `listbox`, atalhos `Ctrl K`, `⌘ K` e `/` (fora de inputs), grupos e ações do COPY §1.4, busca sem acento, ↑↓/Enter/Esc, toast `e-mail copiado ✓` com `aria-live`. Os projetos e tecnologias vêm de `projetos.ts`/`stack.ts`.
4. **Cursor:** DESIGN §6.9. `data-cursor="ver projeto"` troca para a etiqueta azul. Desligado em toque e em movimento reduzido.
5. **PageTransition:** cortina preta com a rota em mono (COPY §1.5), 0.4s sobe/desce; foco no `h1` da nova página; com movimento reduzido, troca seca.
6. **Console:** easter egg do COPY §1.6, uma vez por carregamento, só no cliente.

**Pronto quando:** dá para navegar e abrir a palette só com o teclado; o header troca de cor sobre seção clara (teste no `/kit`); nada quebra em 390 e 320. Commit, push, PROGRESSO.
