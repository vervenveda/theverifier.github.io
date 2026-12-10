(function(root){"use strict";
const Q=typeof module==="object"&&module.exports?require("./verifier-quiz-engine.js"):root.VerifierQuiz;
const L=typeof module==="object"&&module.exports?require("./verifier-literacy-engine.js"):root.VerifierLiteracy;
const labels=Object.freeze({news:"Daily News Challenge",literacy:"Critical Thinking",mixed:"Comprehensive Challenge"});
function build(rows,mode="news",desk="All",rng=Math.random,used=[],literacyUsed=[]){
 if(!Object.hasOwn(labels,mode))return [];
 const news=mode==="literacy"?[]:Q.questions(rows,desk,mode==="mixed"?7:10,rng,used).map(q=>({...q,kind:"published news"}));
 const literacy=mode==="news"?[]:L.questions(mode==="mixed"?3:10,rng,literacyUsed).map(q=>({...q,key:"literacy:"+q.id}));
 return mode==="mixed"?Q.shuffle([...news,...literacy],rng):[...news,...literacy];
}
const api={build,labels};if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierQuizModes=api;
})(typeof globalThis!=="undefined"?globalThis:this);
