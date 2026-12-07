# Prompt 05 — Sobre / whoami `#sobre`

Leia o `PROGRESSO.md`, DESIGN §7 (Letra por letra, Contagem, Scramble) e COPY §2.3. Rotina de 5 passos. Referência: o About do 3D Jack (texto revelado no scroll) e a "ficha" do Nasck.

Composição (escuro):
- `SectionLabel` `[01] SOBRE` · `whoami`.
- H2 em `display-l` nas colunas 1–9.
- Abaixo, duas colunas: **bio** (col 1–7) em `lead` grande (1.5–2rem no desktop), revelada **letra por letra** no scroll (opacidade 0.15 → 1); **ficha técnica** (col 9–12) num bloco `grafite` com borda `linha-escura`, raio 16, linhas `chave: valor` em `code` com as chaves em `nevoa` e os valores em branco, prompt `$ whoami` no topo.
- Parágrafo do Embaixador Google abaixo da bio, com "Grupo de Embaixadores Estudantis Google" em `azul-claro`.
- Faixa de 4 números (`numero` + legenda em `label`) separados por divisórias verticais da grade; contam ao entrar. O "13" vem de `projetos.length`.
- **Foto (entra depois):** deixe o slot pronto. Se `sobre.webp` existir, ela entra (col 9–12, acima da ficha) em `Bracketed` com legenda `FIG.01 — MARIO`.

**Pronto quando:** a bio continua legível sem JS e em movimento reduzido (tudo opaco), e a ficha não quebra em 320. Commit, push, PROGRESSO.
