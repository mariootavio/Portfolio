# Prompt 07 — Projetos na home `#projetos` (índice)

Leia o `PROGRESSO.md`, DESIGN §6.6.1 (`ProjectIndex`), §6.9 (Cursor), §7 (Appear, Scramble) e COPY §2.5. Rotina de 5 passos.

A roda do hero já mostra os 13 projetos girando. Aqui eles aparecem **parados e legíveis**, como a saída de um `ls -la`: é a seção para quem quer escolher e clicar. Sem carrossel, sem pin (decisão de 07/12: a roda substituiu o carrossel e a faixa de 2 linhas).

- Tema escuro, sobe 48px sobre a seção anterior com `rounded-t-section`.
- `SectionLabel` `[03] PROJETOS` · `13 itens · sem ordem de importância`. **PROJETOS** em `display-xl` por máscara de linha. Intro em `lead`.
- Linha de comando mono acima da lista: `~/mario-otavio $ ls -la projetos/`.
- Chips de filtro com contagem calculada de `projetos.ts` (`Todos 13`, `Landing pages`, `Institucionais`, `Apps`). Filtrar esconde as linhas que não batem (fade 0.2s + Flip na reorganização).
- **Lista** (`ProjectIndex`): uma linha por projeto, na ordem de `projetos.ts`, com colunas na grade de 12: `01` (mono, `nevoa`) · nome (`h3`) · `Tipo · Categoria` (mono) · stack principal (até 3 tags) · `→`. Divisória 1px `linha-escura` entre linhas, altura mínima 72px, linha inteira é um link para o case. App em andamento com o selo `EM DESENVOLVIMENTO`.
- **Hover/foco (desktop):** a linha acende (fundo `grafite`, número em `azul-claro`, seta anda 6px), o nome embaralha (ScrambleText 0.4s) e uma prévia `capa.webp` em `Bracketed` (320×220, raio 12) segue o cursor com `quickTo` e troca por crossfade entre linhas. Cursor "ver projeto ↗".
- **Mobile:** sem prévia flutuante; cada linha mostra a miniatura `roda.webp` pequena (56×74) à esquerda e as colunas viram 2 linhas de texto.
- Embaixo: `Ver todos os projetos` (`/projetos`).
- Movimento reduzido: sem scramble e sem prévia animada (a prévia aparece fixa ao lado da linha focada).

**Pronto quando:** a lista funciona só com teclado (Tab percorre as linhas, a prévia acompanha o foco), o filtro anuncia "8 projetos" (`aria-live`), e em 390 nada quebra. Commit, push, PROGRESSO.
