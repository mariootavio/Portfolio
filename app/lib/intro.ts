/**
 * Coordena a abertura: o preloader (boot, DESIGN §7) avisa quando começa a sair e o hero começa
 * nesse momento. Sem preloader (visita repetida ou movimento reduzido), o hero começa direto.
 */
let started = false
let resolveStart: () => void = () => {}
export const introStart = new Promise<void>((r) => (resolveStart = r))

export function startIntro() {
  if (started) return
  started = true
  resolveStart()
}

export const introStarted = () => started

/** O boot rodou neste carregamento (o hero faz a entrada completa por baixo dele). */
let bootRodou = false
export const marcarBootRodou = () => {
  bootRodou = true
}
export const bootRodouNesteCarregamento = () => bootRodou

export const BOOT_KEY = 'mo:boot'

/** Preloader só na primeira visita da sessão e nunca com movimento reduzido. */
export function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (new URLSearchParams(location.search).has('intro')) return true // forçar (testes)
  try {
    return !sessionStorage.getItem(BOOT_KEY)
  } catch {
    return true
  }
}

export function markPreloaderSeen() {
  try {
    sessionStorage.setItem(BOOT_KEY, '1')
  } catch {
    // sem storage (aba privada): o preloader pode aparecer de novo, sem problema
  }
}

/** Atributo no `<html>`: `1` = o boot vai aparecer; `run` = o Preloader assumiu. */
export const BOOT_ATTR = 'data-boot'

/**
 * Script inline do `<head>` (roda antes da primeira pintura): decide se o boot aparece, com a mesma
 * regra de `shouldShowPreloader`, só na home. Se o JS do site não assumir em 4s, desiste e libera a
 * página (o boot nunca prende ninguém).
 */
export const bootScript = `(function(){try{
var d=document.documentElement,f=new URLSearchParams(location.search).has('intro');
if(location.pathname!=='/')return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var v=null;try{v=sessionStorage.getItem('${BOOT_KEY}')}catch(e){}
if(v&&!f)return;
d.setAttribute('${BOOT_ATTR}','1');
setTimeout(function(){if(d.getAttribute('${BOOT_ATTR}')==='1')d.removeAttribute('${BOOT_ATTR}')},4000);
}catch(e){}})()`
