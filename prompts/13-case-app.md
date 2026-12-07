# Prompt 13 — Case de app (Amparo app e Lava Jato Carlinhos)

Leia o `PROGRESSO.md`, DESIGN §6.12–6.13 e COPY §4 e a decisão do CONTEXTO §7 ("Projetos do tipo aplicativo"). Rotina de 5 passos. Referências: thaynarossoni.com (telas em fluxo) e o "sticky stage" do Amparo (Gardance).

Mesma página do prompt 12, trocando a **04 Visualização** por três blocos:
1. **Jornada** (`PhoneJourney`): celular sticky no centro, 5–7 etapas lidas do manifest (`Abrir o app → Cadastro → Home → Ação principal → Confirmação`), texto curto de cada etapa à esquerda, progresso vertical em mono à direita. Troca de tela com crossfade + y 24px no meio da etapa. Mobile: sem pin.
2. **Telas por fluxo** (`FlowGallery`): título mono do fluxo + grade de celulares; clique abre o `Lightbox` (`<dialog>`, setas, Esc, contador, swipe, foco preso e devolvido).
3. **Vídeo do protótipo** (opcional, só se existir `video.mp4`/`.webm`): dentro da moldura do celular, `muted loop playsinline`, com botão de pausa; não autoplay com movimento reduzido (mostra o poster).

- Amparo app: selo `EM DESENVOLVIMENTO · TCC 2026`, só fluxos finalizados, link para a landing ("Acessar site ↗" leva para `lp.amparo-sos.com.br`). Nenhum link para o app real nem para o Figma.
- A moldura do celular é própria (CSS, raio 44, borda 10px `grafite`), sem marca.

**Pronto quando:** a jornada funciona no scroll e no teclado (cada etapa é focável), a galeria abre e fecha sem perder o foco, e não há PDF como forma principal. Commit, push, PROGRESSO.
