/* Canonical editorial shell integration. No article or evidence mutations. */
(()=>{
"use strict";
if(document.body.classList.contains("verifier-editorial-page"))return;
document.body.classList.add("verifier-editorial-page");
const css=document.createElement("link");css.rel="stylesheet";css.href="../assets/verifier-editorial-shell.css?v=1";document.head.append(css);
const nav=document.createElement("nav");nav.className="editorial-return";nav.setAttribute("aria-label","Return navigation");
const back=document.createElement("a");back.href="../index.html#columns";back.textContent="← Editorial Columns";nav.append(back);
const h=document.querySelector("body > h1");if(h)h.before(nav);else document.body.prepend(nav);
const root="https://vervenveda.com/";
function load(path){return new Promise((resolve,reject)=>{const src=new URL(path,root);const existing=[...document.scripts].find(el=>el.src&&new URL(el.src).pathname===src.pathname);if(existing){resolve();return}const el=document.createElement("script");el.src=src.href;el.onload=resolve;el.onerror=()=>reject(new Error("Unavailable shared asset: "+path));document.head.append(el)})}
async function step(fn){try{await fn()}catch(e){console.warn("Editorial shell:",e)}}
async function mount(){
await step(async()=>{await load("assets/vnv-header-autopopulate.js");window.VNV_HEADER.mount({title:h?.textContent.trim()||"The Verifier",icon:"V",home:root,actions:[]})});
await step(()=>load("assets/vnv-333-ticker.js"));
await step(async()=>{await load("assets/vnv-ticker-autopopulate.js");window.VNV_TICKER.autoPopulate({label:"Verifier Editorial Links",max:12})});
for(const path of ["assets/khaemenes-campus-phrases.js","assets/khaemenes-interlingual-core.js","Khaemenes_Linguistics.github.io/assets/khaemenes-translator-loader.js?v=1.1.2","assets/vnv-language.js?v=20261203-universal-rc12"])await step(()=>load(path));
window.KhaemenesClassToolsConfigV1=Object.freeze({id:"verifier-editorial",match:()=>true,toggleLabel:"Tools",ariaLabel:"Verve N Veda tools",tools:[{type:"link",label:"Search",sub:"Search ecosystem",href:root+"PLERASearch.github.io/"},{type:"ecosystem-list",label:"Learning",sub:"Education resources",filter:{category:"education",limit:12}},{type:"ecosystem-list",label:"Research",sub:"Research resources",filter:{category:"research",limit:12}},{type:"ecosystem-list",label:"Creative",sub:"Creative resources",filter:{category:"creative",limit:12}},{type:"link",label:"Calculator",sub:"Scientific calculator",href:"https://vervenveda.github.io/proresource_hub.github.io/Protools/Khaemenes_Scientific_Calculator/"},{type:"help",label:"Instructions",sub:"How to use these tools"}],help:{title:"Verve N Veda Tools",paragraphs:["Navigate approved public resources. These tools do not modify editorial content."]}});
await step(()=>load("assets/vnv-class-tools-toolbar.js?v=1.6.3"));
await step(()=>load("assets/vnv-support.js"));
}
void mount();
})();
