(function(root){
"use strict";
const rules=[
["space","Astronomy & Space",/\b(astronom\w*|galax\w*|planet\w*|black holes?|telescope\w*|asteroid\w*|spacecraft|cosmic|solar system|milky way|lunar|exoplanet\w*|orbit\w*)\b/i],
["physics","Physics & Mathematics",/\b(quantum|physic\w*|particle\w*|fusion|superconduct\w*|mathematics|gravit\w*|neutrino\w*)\b/i],
["biology","Biology & Life Sciences",/\b(biolog\w*|genet\w*|DNA|species|evolution\w*|cellular|wildlife|dinosaurs?|mitochondri\w*|ecolog\w*|microb\w*)\b/i],
["chemistry","Chemistry & Materials",/\b(chemistr\w*|chemical\w*|molecul\w*|polymer\w*|catalys\w*|nanomaterial\w*|materials science)\b/i],
["medicine","Medicine & Health",/\b(medic\w*|clinical|cancer|disease\w*|health|surgery|vaccine\w*|drug\w*|brain|sleep|nutrient\w*|vitamin\w*|alzheimer\w*)\b/i],
["earth","Earth & Environment",/\b(climate|ocean\w*|earthquake\w*|volcan\w*|geolog\w*|atmospher\w*|global warming|weather|el niño|pollution|conservation)\b/i],
["ai","AI & Computing",/\b(artificial intelligence|machine learning|deep learning|neural network\w*|large language model\w*|AI|LLM\w*|GPT)\b/i],
["tech","Engineering & Technology",/\b(engineer\w*|robot\w*|semiconductor\w*|manufactur\w*|comput\w*|sensor\w*|battery|batteries|technolog\w*|aircraft)\b/i]
];
const labels=Object.freeze(Object.fromEntries([...rules.map(([id,label])=>[id,label]),["science","General Science"],["context","Science Context"]]));
function classify(title,description){
 title=String(title||"");description=String(description||"");
 if(/\b(author correction|publisher correction|retraction|editorial|quiz|opinion|invites media|awards?\s+.{0,60}contract|education|digital learning|kindergarten|reopen|tax rebates?|call off talks|training program|career)\b/i.test(title))return "context";
 for(const [id,,re] of rules)if(re.test(title))return id;
 for(const [id,,re] of rules)if(re.test(description))return id;
 return /\b(scientists?|scientific|research|discovery|experiment|study|studies)\b/i.test(title)?"science":"context";
}
const api=Object.freeze({classify,labels});
if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierScienceTopics=api;
})(typeof globalThis!=="undefined"?globalThis:this);
