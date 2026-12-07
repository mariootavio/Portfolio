# Prompt 01 — Assets dos projetos (Figma)

Leia o `PROGRESSO.md` e o DESIGN §8.

Arquivo do Figma: `https://www.figma.com/design/byk8ROGILfNjWthvYkU9LL/Projetos`. Cada projeto é uma **section** com um frame `1920w light` (a página inteira, 1920px de largura):
`LP Cardio Dherma (2:1178)`, `LP Allentare (2:2119)`, `LP Evento Vision2B (8:3396)`, `LP Franquia Boi Delivery (71:854)`, `Institucional Polimetal (72:817)`, `LP - DIH Studio (80:297)`, `LP Mportes (80:622)`, `LP Play Arte (80:840)`, `Institucional Originare (81:2109)`, `Institucional Maestralle (82:2112)`, `LP Amparo (85:4016)`.
Apps: Lava Jato Carlinhos `https://www.figma.com/design/LQ4b9oAoLUcHCUiNwg57Lg/Lava-Jato-Carlinhos` (página "Page 1") e app Amparo `https://www.figma.com/design/uq8ZErrErmrt2lCfLPq6j3/App` (página "Telas do App"; alguns frames têm várias telas lado a lado, de 402px cada: exporte uma tela por arquivo). Fluxos e jornada no COPY §4.2.1.

1. Se o MCP do Figma estiver disponível aqui, exporte cada frame `1920w light` em PNG 1x para `assets/projetos/<slug>/original/home.png`. Se não estiver, pare e me peça para exportar manualmente (diga exatamente quais frames e o formato).
2. Crie `scripts/slice-captures.mjs` (`npm run slices`): redimensiona cada original para **2880px** de largura (2x de 1440) e para 1440 (1x), corta em fatias de **2000px** de altura (1x) e grava WebP (qualidade 78) e AVIF em `public/images/projetos/<slug>/desktop/home-01.webp…`, mais um `manifest.json` por projeto com largura, altura e lista de fatias (o `SiteViewer` lê esse manifest).
3. Gere para cada site: `capa.webp` (1800×1200, recorte do topo da página; usada na prévia da lista `#projetos` e na página `/projetos`) e `roda.webp` (**retrato 3:4, 600×800 e 300×400**, recorte do topo da página pensado para caber num card em pé: é a imagem do card na roda do hero). Nos 2 apps, o `roda.webp` é a tela inicial do app dentro de uma moldura simples de celular feita no próprio recorte.
4. Apps: exporte as telas finalizadas agrupadas por fluxo (`telas/<fluxo>-01.webp`, 390 de largura, 2x) e um `manifest.json` com fluxos e legendas. Amparo: só fluxos finalizados.
5. Extraia a **cor principal** de cada marca a partir da captura (cor dominante dos botões/CTAs) e preencha `cor` em `projetos.ts`, marcando no PROGRESSO como "cor extraída, conferir".
6. Os originais em `assets/` ficam fora do build. Confira o peso total de `public/images` e registre.

**Pronto quando:** todos os 11 sites têm fatias, `capa` e `roda`, os 2 apps têm telas e `roda`; os manifests batem com os arquivos. Commit, push, PROGRESSO.
