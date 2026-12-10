/* Shared newsroom chrome; app-owned headers and controls remain intact. */
(()=>{
"use strict";
const script=document.currentScript;
if(window.__verifierNewsroomShell||window.self!==window.top)return;
window.__verifierNewsroomShell=true;
const root="https://vervenveda.com/";
const title=script.dataset.newsroomTitle||document.title;
const nav=document.createElement("nav");nav.setAttribute("aria-label","Return navigation");nav.className="verifier-newsroom-return";
const back=document.createElement("a");back.href="../index.html#apps";back.textContent="← Newsroom Desks";nav.append(back);document.body.prepend(nav);
const style=document.createElement("style");style.textContent=".verifier-newsroom-return{box-sizing:border-box;width:100%;padding:10px 16px;text-align:left}.verifier-newsroom-return a{display:inline-flex;background:#292929;color:#fffefa;border:1px solid #fffefa;border-radius:7px;padding:7px 12px;font:400 16px/1.4 Nunito,Arial,sans-serif;text-decoration:none}#vnvHeaderAutoPopulate{background:#0c1d35!important;color:#fffefa!important}#vnvHeaderAutoPopulate .vnv-header-home{color:#fffefa!important}#vnvEnrichedMenuOverlay[data-open=true]{z-index:2147483000!important}@media print{.verifier-newsroom-return{display:none!important}}";document.head.append(style);
function load(path){return new Promise((ok,fail)=>{const u=new URL(path,root);const found=[...document.scripts].find(s=>s.src&&new URL(s.src).pathname===u.pathname);if(found){ok();return}const el=document.createElement("script");el.src=u.href;el.onload=ok;el.onerror=fail;document.head.append(el)})}
async function step(fn){try{await fn()}catch(e){console.warn("Newsroom shell asset unavailable",e)}}
async function mount(){
await step(async()=>{await load("assets/vnv-header-autopopulate.js");window.VNV_HEADER.mount({title,icon:"V",home:root,actions:[],replaceLegacy:false})});
await step(async()=>{await load("assets/vnv-ticker-autopopulate.js");window.VNV_TICKER.autoPopulate({label:title+" Quick Links",max:12,before:"#vnvHeaderAutoPopulate"})});
await step(()=>load("assets/vnv-333-ticker.js"));
for(const path of ["assets/khaemenes-campus-phrases.js","assets/khaemenes-interlingual-core.js","Khaemenes_Linguistics.github.io/assets/khaemenes-translator-loader.js?v=1.1.2","assets/vnv-language.js?v=20261203-universal-rc12"])await step(()=>load(path));
window.KhaemenesClassToolsConfigV1=Object.freeze({id:"verifier-newsroom",match:()=>true,toggleLabel:"Tools",ariaLabel:"Verve N Veda tools",tools:[{type:"link",label:"Search",sub:"Search ecosystem",href:root+"PLERASearch.github.io/"},{type:"ecosystem-list",label:"Learning",sub:"Education resources",filter:{category:"education",limit:12}},{type:"ecosystem-list",label:"Research",sub:"Research resources",filter:{category:"research",limit:12}},{type:"ecosystem-list",label:"Creative",sub:"Creative resources",filter:{category:"creative",limit:12}},{type:"link",label:"Calculator",sub:"Scientific calculator",href:"https://vervenveda.github.io/proresource_hub.github.io/Protools/Khaemenes_Scientific_Calculator/"},{type:"help",label:"Instructions",sub:"How to use these tools"}],help:{title:"Verve N Veda Tools",paragraphs:["Navigate approved public resources. These tools do not modify news records."]}});await step(()=>load("assets/vnv-class-tools-toolbar.js?v=1.6.3"));await step(()=>load("assets/vnv-support.js"));
}
void mount();
})();