# Prompt 04 — Hero `#inicio` (roda de projetos)

Leia o `PROGRESSO.md`, DESIGN §5, §6.6 (`ProjectWheel`), §6.14 (DitherField), §6.16 (`NomeRolante` e `Papeis`), §7 (linhas Nome rolante, Roda contínua, Scramble) e COPY §2.1. Rotina de 5 passos.

**Referência aprovada:** abra `mockup/hero.html` no navegador (variação G, escolhida pelo Mario em 07/12). Ela é a composição e o movimento que valem. O mockup é HTML/CSS/JS puro com placeholders listrados: refaça em React + GSAP com as capturas reais (`roda.webp`) e os dados de `projetos.ts`, não copie o código.

Composição (tema escuro, altura `max(720px, 100svh)`, sem foto):
- **Fundo:** `DitherField` (DESIGN §6.14) no hero inteiro, opacidade 0.55, sumindo de cima para baixo (máscara linear até ~90% da altura). Crie o componente aqui (lazy, depois do `introStart`); o prompt 10 reaproveita. `GridLines` visível.
- **Topo:** à esquerda, `[00] INÍCIO` (SectionLabel) e embaixo a linha de terminal `~/mario-otavio $ ls projetos/ → 13 itens` (o 13 vem de `projetos.length`). À direita, ponto verde + `disponível para projetos`. No mobile somem o `→ 13 itens` e o texto do status (fica o ponto).
- **H1 `MARIO OTAVIO`** em `display-hero`, **uma linha em todas as larguras**, ocupando a largura do container (ajuste o tamanho pela largura medida depois de `document.fonts.ready`, como no mockup). Sem bloco, sem gradiente. As letras rolam em 3D (DESIGN §6.16 `NomeRolante`).
- **Papéis em destaque** (DESIGN §6.16 `Papeis`): `Desenvolvedor Full-stack` + `UX/UI Designer`, lado a lado no desktop e empilhados no mobile, cada um com ícone, legenda mono e sublinhado azul que se desenha. À direita, os botões `Chamar no WhatsApp` (primário) e `Ver projetos` (#projetos). Sem "Baixar CV" no hero (fica no header/palette e no Sobre).
- **Roda** (`ProjectWheel`, DESIGN §6.6): os 13 projetos em cards retrato num círculo cujo centro fica **abaixo** da área visível. Só aparece o arco de cima, cortado no meio, sem disco nem centro. Ocupa o espaço que sobra até a faixa de baixo.
- **Faixa do projeto em destaque**, fixa no pé do hero (borda de cima `linha-escura`, fundo `preto` a 92% + blur): à esquerda `$ open projetos/<slug>`, `02 / 13 · Tipo · Categoria` e o nome (estilo `h3`, embaralha ao trocar); à direita `rotação 9.0°/s · mouse desacelera · arraste gira` (só desktop) e o botão **pausar/continuar** (sempre visível, também no mobile).

Movimento (começa em `introStart`):
- Nome entra por máscara de linha; depois as letras passam a rolar (DESIGN §7 Nome rolante). Rótulos com scramble. Campo de pontos faz fade de 0 → 0.55 em 1.2s e acende em volta do mouse (desktop).
- Roda: giro contínuo e sem clique (DESIGN §7 Roda contínua). O card que passa pelo topo vira o destaque e atualiza a faixa.
- Movimento reduzido: nome parado (só a face cheia), roda parada com o 1º projeto no topo e arrastável, campo em PNG estático.
- Pausa fora da tela (ScrollTrigger `onToggle`): roda, campo e rolagem das letras.

A11y:
- `h1` com o nome real em `aria-label`; as faces 3D ficam `aria-hidden`.
- Roda com `aria-roledescription="carrossel"` e `aria-label="Projetos"`. Cada card é um link para o case (`aria-label="03 de 13: Vision2B, Landing page"`), alcançável por Tab: ao receber foco, a roda pausa e gira até aquele card.
- O botão de pausa atende o WCAG 2.2.2 (movimento automático > 5s). A faixa **não** é `aria-live` (trocaria a cada 3s); anuncie só quando o usuário gira (foco ou arraste).
- Arrastar não pode disparar o clique do card (limite de 6px).

**Pronto quando:** o nome fica numa linha só e nunca estoura em 1920/1500/1440/1280/390/320; o arco nunca mostra o centro da roda; papéis e botões cabem sem quebra feia em 1280 e 390; o LCP é o H1 (three.js e imagens da roda fora do caminho crítico; só o card do topo e os 2 vizinhos carregam antes, o resto em lazy); CLS 0; Tab percorre os 13 cards. Commit, push, PROGRESSO.
