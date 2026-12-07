# Prompt 08 — Stack aplicada `#stack`

Leia o `PROGRESSO.md`, DESIGN §6.4 e COPY §2.6. Rotina de 5 passos. Referência: "Habilidades" do Nasck ("Aplicada em").

- Tema escuro. `SectionLabel` `[04] STACK` · `clique para ver onde foi usada`; H2 em `display-l`.
- Abas por área (`role="tablist"`, setas do teclado) com as 5 áreas. Em cada aba, chips `count` (`React 6`) com o número **calculado** de `projetos.ts`.
- Clicar num chip (`aria-pressed`) abre o painel à direita (col 8–12; no mobile, abaixo): `Aplicada em` + lista de projetos com miniatura 64px, tipo em mono e link, e as experiências (Prime2B, MW Online) quando o `stack.ts` disser. Tecnologia sem projeto mostra o texto do COPY.
- Troca de painel: o título embaralha (ScrambleText 0.4s) e a lista entra em stagger.
- Estado inicial: "React" selecionado, para o painel nunca estar vazio.
- A command palette e esta seção usam a mesma função `projetosQueUsam`.

**Pronto quando:** as contagens batem com `projetos.ts` (escreva um teste rápido ou um script de conferência) e tudo funciona só com teclado. Commit, push, PROGRESSO.
