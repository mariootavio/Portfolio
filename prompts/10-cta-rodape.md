# Prompt 10 — CTA final, DitherField e rodapé

Leia o `PROGRESSO.md`, DESIGN §6.14, §7 (Marquee infinito) e COPY §2.8–2.9. Rotina de 5 passos. Referências: o CTA gigante repetido do Nasck e o padrão de "lazy 3D" do `AiSphere` do Amparo (`../lp-amparo-ref/src/components/three/AiSphere.tsx`).

**DitherField**: já foi criado no prompt 04 (hero). Reaproveite com parâmetros próprios (opacidade 1, pontos maiores) e confira que só uma instância roda por vez. Se ainda não existir, crie assim (`components/three/DitherField.tsx`, lazy):
- Plano em tela cheia com ShaderMaterial: ruído simplex 2D lento (tempo × 0.05) → limiar com matriz Bayer 4×4 em células de 6px → pontos `azul`/`azul-claro` sobre transparente. Raio de 180px em volta do mouse acende os pontos (maiores e brancos), com suavização.
- `dpr [1, 1.5]`, roda só visível (`onToggle` → `invalidate` no ticker do GSAP), pausa em aba oculta. Fallback estático em PNG do mesmo padrão (gere com um script ou capture do próprio componente). Desligado em movimento reduzido e em mobile fraco (`hardwareConcurrency <= 4`).

**CTA `#contato`** (escuro, `min-height: 90svh`):
- DitherField ao fundo, máscara radial para a borda sumir no preto.
- `SectionLabel` `[06] CONTATO`; **VAMOS CONSTRUIR ALGO?** em `display-xl` por máscara de linha; texto em `lead`; botão primário grande (56px) magnético no desktop (máx. 8px); links secundários em mono (e-mail copia ao clicar com toast).

**Rodapé** (escuro, continua o CTA sem corte):
- 3 colunas de links (COPY §2.9) + `MO_` à esquerda; linha mono de © e "feito com…"; dica `aperte / para buscar`.
- Marquee infinito de **MARIO OTAVIO —** em `display-xl` com contorno 1px `linha-escura` (texto vazado), 30s linear, pausa fora da tela; sem animação em movimento reduzido.

**Pronto quando:** o CTA roda a 60fps no desktop e cai para o PNG sem salto quando o 3D está desligado; o bundle do three só carrega quando a seção se aproxima (confira no Network). Commit, push, PROGRESSO.
