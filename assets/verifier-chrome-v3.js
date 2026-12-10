/* Verifier-only chrome reconciliation; canonical engines remain the owners. */
(()=>{
"use strict";
if(window.self!==window.top||window.__verifierChromeV3)return;
window.__verifierChromeV3=true;
if(!document.querySelector('link[data-verifier-chrome-first-paint]')){
const style=document.createElement("style");
style.id="verifier-chrome-v3";
style.textContent=
"#vnvHeaderAutoPopulate .vnv-header-inner{display:grid!important;grid-template-columns:minmax(33px,1fr) minmax(0,max-content) minmax(33px,1fr)!important;grid-template-rows:auto!important;align-items:center!important;gap:7px!important;min-height:43px!important;padding:5px 11px!important}"+
"#vnvHeaderAutoPopulate .vnv-header-home{grid-column:1!important;grid-row:1!important;justify-self:start!important;color:#fffefa!important}"+
"#vnvHeaderAutoPopulate :is(.vnv-header-copy,.vnv-header-title){color:#fffefa!important;-webkit-text-fill-color:#fffefa!important}"+
"#vnvHeaderAutoPopulate [data-vnv-language-slot]{grid-column:2!important;grid-row:1!important;justify-self:center!important;min-width:0!important;max-width:100%!important}"+
"#vnvHeaderAutoPopulate .vnv-header-menu-button{grid-column:3!important;grid-row:1!important;justify-self:end!important}"+
"#vnvHeaderAutoPopulate .vnv-header-actions:empty,#vnvHeaderAutoPopulate [data-verifier-header-support]{display:none!important}"+
"body:has(#vnvHeaderAutoPopulate .vnv-header-menu-button) #vnvEcosystemMenuButton{display:none!important}"+
"@media(max-width:1000px){#vnvHeaderAutoPopulate .vnv-header-inner{grid-template-columns:33px minmax(0,1fr) 33px!important;padding-inline:7px!important}#vnvHeaderAutoPopulate .vnv-header-copy{display:none!important}}";
document.head.append(style);
}
function isSupport(el){
 const label=(el.textContent||"").trim().replace(/\s+/g," ").toLowerCase();
 const href=el.getAttribute("href")||"";
 return label==="support free access"||href.startsWith("https://buy.stripe.com/");
}
let queued=false;
function reconcile(){
 queued=false;
 const header=document.getElementById("vnvHeaderAutoPopulate");
 const inner=header?.querySelector(".vnv-header-inner");
 if(!inner)return;
 for(const el of header.querySelectorAll("a,button")){
  if(isSupport(el)&&!el.closest("[data-vnv-language-slot]"))el.remove();
 }
 const menu=inner.querySelector(".vnv-header-menu-button");
 if(!menu)return;
 let slot=inner.querySelector("[data-vnv-language-slot]");
 let changed=false;
 if(!slot){slot=document.createElement("div");slot.className="vnv-header-language";slot.setAttribute("data-vnv-language-slot","");slot.setAttribute("data-i18n-ignore","");slot.setAttribute("role","group");slot.setAttribute("aria-label","Page translation tools");inner.insertBefore(slot,menu);changed=true}
 if(!slot.hasAttribute("data-vnv-compact-translation")){slot.setAttribute("data-vnv-compact-translation","");changed=true}
 const control=document.getElementById("vnv-language-switch");
 if(control&&control.parentElement!==slot){const old=control.parentElement;slot.append(control);if(old?.id==="vnv-language-rail"&&!old.children.length)old.remove();changed=true}
 if(changed)document.dispatchEvent(new Event("vnv:header-ready"));
}
const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(reconcile)}};
const observer=new MutationObserver(records=>{if(records.some(r=>r.target.closest?.("#vnvHeaderAutoPopulate")||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.("#vnvHeaderAutoPopulate,#vnv-language-switch")||n.querySelector?.("#vnvHeaderAutoPopulate,#vnv-language-switch")))))schedule()});
observer.observe(document.body,{childList:true,subtree:true});
reconcile();
window.addEventListener("pagehide",()=>observer.disconnect());
window.addEventListener("pageshow",event=>{if(event.persisted){observer.observe(document.body,{childList:true,subtree:true});reconcile()}});
})();
