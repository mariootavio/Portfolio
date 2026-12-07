# Prompt 06 — O que eu faço `#servicos` (seção clara)

Leia o `PROGRESSO.md`, DESIGN §3.2 (tema claro), §5 (topo de 48px) e COPY §2.4. Rotina de 5 passos. Referência: os Services do 3D Jack (seção branca com topo arredondado, lista 01–05 com números gigantes).

- Tema claro (`gelo`), sobe 48px sobre a seção anterior com `rounded-t-section`. O header tem que virar claro aqui.
- `SectionLabel` `[02] O QUE EU FAÇO` · `4 frentes`; H2 em `display-l`.
- Lista de 4 itens com divisória 1px `linha-clara` entre eles. Cada linha na grade: número `01` em `numero` (col 1–2, `chumbo`), título em `h3` caixa normal (col 3–6), descrição em `body` `chumbo` (col 7–10), tags em `tag` (col 11–12, empilhadas).
- Hover (desktop): a linha ganha fundo `branco`, o número vira `azul` e um `→` entra no fim; 0.3s.
- Entrada: divisórias desenham da esquerda (scaleX 0 → 1), números contam de 00, textos em appear com stagger.
- Mobile: número + título em uma linha, descrição e tags embaixo.

**Pronto quando:** não parece "4 cards iguais" (é lista editorial), o header troca para o tema claro e o contraste de tudo passa AA. Commit, push, PROGRESSO.
