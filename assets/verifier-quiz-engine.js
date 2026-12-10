(function(root){
"use strict";
const clean=x=>typeof x==="string"?x.trim():"";
function shuffle(items,rng=Math.random){const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function collect(editions,now=Date.now()){
 const map=new Map();
 for(const [desk,edition] of Object.entries(editions)){
  if(edition?.schemaVersion!==1||!Array.isArray(edition.stories))continue;
  for(const row of edition.stories){
   if(!row||!clean(row.title)||!clean(row.source)||!clean(row.description))continue;
   let url;try{url=new URL(row.link);if(url.protocol!=="https:"||url.username||url.password)continue}catch{continue}
   const date=Date.parse(row.pubDate);if(!Number.isFinite(date)||date>now||now-date>30*86400000)continue;
   if(/\/events\/|\/webinar\//i.test(url.pathname))continue;
   const key=url.href.split("#")[0];const current=map.get(key);
   if(current){if(!current.desks.includes(desk))current.desks.push(desk);continue}
   map.set(key,{key,title:clean(row.title),summary:clean(row.description),source:clean(row.source),date:new Date(date).toISOString(),link:key,desks:[desk],topics:Array.isArray(row.topics)?row.topics.filter(x=>typeof x==="string"):[]});
  }
 }
 return [...map.values()];
}
function questions(rows,desk="All",count=10,rng=Math.random,used=[]){
 const pool=rows.filter(a=>desk==="All"||a.desks.includes(desk)||a.topics.includes(desk));
 const sourceNames=[...new Set(rows.map(a=>a.source))];
 const seenTitles=new Set(),seenSummaries=new Set(),out=[];
 const ordered=shuffle(pool,rng).sort((a,b)=>Number(used.includes(a.key))-Number(used.includes(b.key)));
 for(const a of ordered){
  if(out.length>=count)break;
  if(seenTitles.has(a.title)||seenSummaries.has(a.summary))continue;
  const otherSources=shuffle(sourceNames.filter(x=>x!==a.source),rng).slice(0,3);
  const alternativeTitles=shuffle([...new Set(pool.filter(b=>b.key!==a.key&&b.summary!==a.summary&&b.title!==a.title).map(b=>b.title))],rng).slice(0,3);
  const types=[];if(otherSources.length===3)types.push("source");if(alternativeTitles.length===3)types.push("summary");
  if(!types.length)continue;
  const type=types[out.length%types.length],answer=type==="source"?a.source:a.title;
  out.push({key:a.key,type,prompt:type==="source"?"Which publisher supplied this headline?":"Which headline matches this published summary?",excerpt:type==="source"?a.title:a.summary,options:shuffle([answer,...(type==="source"?otherSources:alternativeTitles)],rng),answer,evidence:a});
  seenTitles.add(a.title);seenSummaries.add(a.summary);
 }
 return out;
}
function grade(q,selected){return !!q&&q.options.includes(selected)&&selected===q.answer}
const api={collect,questions,shuffle,grade};if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierQuiz=api;
})(typeof globalThis!=="undefined"?globalThis:this);