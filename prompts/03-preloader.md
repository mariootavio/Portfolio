# Prompt 03 — Preloader "boot"

Leia o `PROGRESSO.md`, o DESIGN §7 (linha Boot) e o COPY §2.0. Rotina de 5 passos. Referência de tempo: o preloader do Amparo (`src/sections/Preloader.tsx` em `../lp-amparo-ref`) e gaianutri.app.

- Tela preta, `GridLines` ao fundo, as 4 linhas de log em `code` aparecem a cada 0.18s, alinhadas à coluna 1; os pontos de preenchimento se completam e o `ok` entra em `azul-claro`.
- Contador `000 → 100` em `numero` no canto inferior direito, `tabular-nums`.
- A última linha vira **MARIO OTAVIO** em `display-xl` por ScrambleText (0.5s), com o cursor azul no fim.
- Saída: o painel sobe com `clip-path: inset(0 0 100% 0)` em 0.6s `power3.inOut` e chama `startIntro()` no início da saída, para o hero começar junto.
- **Total < 1,5s.** Só na primeira visita da sessão (`sessionStorage` `mo:boot`), nunca com movimento reduzido, `?intro` força. Trava o scroll do Lenis enquanto está na tela.
- Acessível: `aria-hidden` no visual + região `aria-live` com "Carregando".

**Pronto quando:** a abertura emenda no hero sem salto e o LCP não piora (o H1 do hero está no HTML pré-renderizado por baixo). Commit, push, PROGRESSO.
