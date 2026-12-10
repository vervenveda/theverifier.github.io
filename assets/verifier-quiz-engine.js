(function(root){
"use strict";
const clean=x=>typeof x==="string"?x.trim():"";
function shuffle(items,rng=Math.random){const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
const environmental=/\b(climate|environment(?:al)?|ecolog\w*|biodiversity|conservation|wildlife|deforestation|pollution|ecosystem\w*|renewable energy|greenhouse gas\w*|global warming|ocean\w*|water quality|clean energy|carbon emissions|wildfire\w*|habitat\w*|sustainab\w*|fossil fuel\w*|sea level|extreme weather|air quality|recycling|plastic waste|endangered species)\b/;
function matchesEco(row){return environmental.test([...row.topics,row.title,row.summary].join(" ").toLowerCase())}
function deskFor(row){
 if(row.desks.includes("EcoPulse"))return "EcoPulse";
 if(row.desks.includes("Science"))return "Science";
 if(row.desks.includes("Education"))return "Education";
 if(row.topics.some(t=>["Culture","Business","Economy","Technology","Research","Investigative","Investigative Journalism"].includes(t)))return "Editorial";
 return "General";
}
const quotas={General:3,Science:2,Education:2,EcoPulse:2,Editorial:1};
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
 return [...map.values()].map(row=>{if(matchesEco(row))row.desks.push("EcoPulse");row.primaryDesk=deskFor(row);return row});
}
function questions(rows,desk="All",count=10,rng=Math.random,used=[]){
 const pool=rows.filter(a=>desk==="All"||a.desks.includes(desk)||a.topics.includes(desk)||deskFor(a)===desk);
 const sourceNames=[...new Set(rows.map(a=>a.source))];
 const norm=x=>x.trim().replace(/\s+/g," ").toLowerCase();
 const distinct=values=>[...new Map(values.map(x=>[norm(x),x])).values()];
 const seenTitles=new Set(),seenSummaries=new Set(),out=[];
 const ordered=shuffle(pool,rng).sort((a,b)=>Number(used.includes(a.key))-Number(used.includes(b.key)));
 for(const a of ordered){
  if(desk!=="All"&&out.length>=count)break;
  if(seenTitles.has(norm(a.title))||seenSummaries.has(norm(a.summary)))continue;
  const matching=rows.filter(b=>norm(b.title)===norm(a.title));
  const otherSources=shuffle(distinct(sourceNames.filter(x=>norm(x)!==norm(a.source))),rng).slice(0,3);
  const alternativeTitles=shuffle(distinct(pool.filter(b=>b.key!==a.key&&norm(b.summary)!==norm(a.summary)&&norm(b.title)!==norm(a.title)).map(b=>b.title)),rng).slice(0,3);
  const alternateSummaries=shuffle(distinct(pool.filter(b=>b.key!==a.key&&norm(b.title)!==norm(a.title)&&norm(b.summary)!==norm(a.summary)).map(b=>b.summary)),rng).slice(0,3);
  const variants=[];
  if(otherSources.length===3&&new Set(matching.map(b=>norm(b.source))).size===1)variants.push({type:"source",prompt:"Which publisher supplied this headline in the edition?",excerpt:a.title,answer:a.source,wrong:otherSources,explanation:"The edition attributes this headline to "+a.source+"."});
  if(alternativeTitles.length===3&&new Set(rows.filter(b=>norm(b.summary)===norm(a.summary)).map(b=>norm(b.title))).size===1)variants.push({type:"summary",prompt:"Which headline matches this published summary?",excerpt:a.summary,answer:a.title,wrong:alternativeTitles,explanation:"The edition pairs this summary with the displayed headline."});
  if(alternateSummaries.length===3&&new Set(matching.map(b=>norm(b.summary))).size===1)variants.push({type:"reading",prompt:"Which summary accompanies this headline in the edition?",excerpt:a.title,answer:a.summary,wrong:alternateSummaries,explanation:"This is the summary attached to the headline in the publisher feed."});
  if(!variants.length)continue;
  const v=variants[out.length%variants.length];
  out.push({desk:deskFor(a),key:a.key,type:v.type,prompt:v.prompt,excerpt:v.excerpt,options:shuffle([v.answer,...v.wrong],rng),answer:v.answer,evidence:a,explanation:v.explanation});
  seenTitles.add(norm(a.title));seenSummaries.add(norm(a.summary));
 }
 if(desk!=="All")return out;
 const selected=[],publisherCounts=new Map();
 const take=target=>{
  const candidates=out.filter(q=>!selected.includes(q)&&(!target||q.desk===target));
  candidates.sort((a,b)=>Number(used.includes(a.key))-Number(used.includes(b.key))||(publisherCounts.get(a.evidence.source)||0)-(publisherCounts.get(b.evidence.source)||0));
  const q=candidates[0];if(!q)return false;
  selected.push(q);publisherCounts.set(q.evidence.source,(publisherCounts.get(q.evidence.source)||0)+1);return true;
 };
 for(const [target,n] of Object.entries(quotas))for(let i=0;i<Math.floor(n*count/10)&&selected.length<count;i++)if(!take(target))break;
 while(selected.length<count&&take(null)){}
 return shuffle(selected,rng);
}
function grade(q,selected){return !!q&&q.options.includes(selected)&&selected===q.answer}
const api={collect,questions,shuffle,grade};if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierQuiz=api;
})(typeof globalThis!=="undefined"?globalThis:this);