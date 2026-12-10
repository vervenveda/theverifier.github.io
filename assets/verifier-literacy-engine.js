(function(root){
"use strict";
const bank=[
  {
    "id": "claim",
    "excerpt": "A report quotes a mayor saying a new program has reduced traffic by 20%. The report provides no traffic measurements.",
    "prompt": "What does this excerpt establish?",
    "answer": "The mayor made the reported claim.",
    "options": [
      "The mayor made the reported claim.",
      "Traffic definitely fell by 20%.",
      "The program caused the reduction.",
      "An independent study confirmed the result."
    ],
    "explanation": "The excerpt attributes a claim to a speaker; it does not supply measurements or establish causation.",
    "kind": "instructional scenario"
  },
  {
    "id": "primary",
    "excerpt": "A journalist describes a published experiment and links to the researchers’ paper.",
    "prompt": "Which source is the primary record of the experiment?",
    "answer": "The researchers’ original paper.",
    "options": [
      "The researchers’ original paper.",
      "The journalist’s summary.",
      "A reader’s comment about the summary.",
      "A repost of the journalist’s summary."
    ],
    "explanation": "The original paper describes the researchers’ methods and results; the other items report or discuss it.",
    "kind": "instructional scenario"
  },
  {
    "id": "dates",
    "excerpt": "An article published on December 10 describes a meeting held on December 7.",
    "prompt": "When did the meeting take place?",
    "answer": "December 7.",
    "options": [
      "December 7.",
      "December 10.",
      "December 17.",
      "The date cannot be determined."
    ],
    "explanation": "The excerpt explicitly distinguishes the meeting date from the publication date.",
    "kind": "instructional scenario"
  },
  {
    "id": "independence",
    "excerpt": "Three websites reproduce the same wire-service report without conducting additional reporting.",
    "prompt": "How many independently gathered reports are established by this description?",
    "answer": "One.",
    "options": [
      "One.",
      "Two.",
      "Three.",
      "Four."
    ],
    "explanation": "Three copies of one report do not constitute three independent investigations.",
    "kind": "instructional scenario"
  },
  {
    "id": "opinion",
    "excerpt": "An editorial says, ‘The new library is the best public investment our town has ever made.’",
    "prompt": "Which part is an evaluative opinion?",
    "answer": "Calling it the best public investment.",
    "options": [
      "Calling it the best public investment.",
      "Identifying the building as a library.",
      "Identifying the author’s statement as an editorial.",
      "Identifying the town as the subject."
    ],
    "explanation": "The word best expresses an evaluative judgment; the excerpt supplies no criterion or comparison establishing it.",
    "kind": "instructional scenario"
  },
  {
    "id": "science",
    "excerpt": "A small observational study reports that two behaviors occur together. It does not test an intervention.",
    "prompt": "Which conclusion is supported by this description?",
    "answer": "The study reports an association.",
    "options": [
      "The study reports an association.",
      "One behavior necessarily causes the other.",
      "Changing one behavior will certainly change the other.",
      "The finding applies to every population."
    ],
    "explanation": "An observational association alone does not establish causation or universal applicability.",
    "kind": "instructional scenario"
  },
  {
    "id": "evidence",
    "excerpt": "A headline claims a town’s water use declined. The article links to monthly water-meter records.",
    "prompt": "Which material would best help check the numerical claim?",
    "answer": "The monthly water-meter records.",
    "options": [
      "The monthly water-meter records.",
      "The headline’s font size.",
      "The number of comments on the story.",
      "The article’s decorative photograph."
    ],
    "explanation": "The measurements are relevant evidence for comparing water use.",
    "kind": "instructional scenario"
  },
  {
    "id": "correction",
    "excerpt": "A publisher corrects an article’s figure from 50 to 15 and explains the original transcription error.",
    "prompt": "What is the best way to cite the figure now?",
    "answer": "Use 15 and acknowledge the correction if relevant.",
    "options": [
      "Use 15 and acknowledge the correction if relevant.",
      "Use 50 because it appeared first.",
      "Average the two figures.",
      "Treat both figures as equally current."
    ],
    "explanation": "The correction explicitly replaces the original figure.",
    "kind": "instructional scenario"
  },
  {
    "id": "uncertainty",
    "excerpt": "A report says an investigation is ongoing and no cause has been determined.",
    "prompt": "Which summary accurately preserves the uncertainty?",
    "answer": "The cause has not yet been determined.",
    "options": [
      "The cause has not yet been determined.",
      "Investigators have ruled out every cause.",
      "The most popular explanation is confirmed.",
      "The investigation has proved there was no cause."
    ],
    "explanation": "The report explicitly says the cause remains undetermined.",
    "kind": "instructional scenario"
  },
  {
    "id": "preprint",
    "excerpt": "A research manuscript is described as a preprint that has not undergone peer review.",
    "prompt": "What is established about its review status?",
    "answer": "It has not undergone peer review.",
    "options": [
      "It has not undergone peer review.",
      "Its findings have been independently replicated.",
      "Its findings have been disproved.",
      "It has completed journal peer review."
    ],
    "explanation": "A preprint may contain valuable research, but the stated review status does not establish replication or correctness.",
    "kind": "instructional scenario"
  },
  {
    "id": "context",
    "excerpt": "A chart shows 100 cases in a town of 10,000 and 200 cases in a city of 100,000 over the same period.",
    "prompt": "Which comparison accounts for population size?",
    "answer": "Compare cases per person.",
    "options": [
      "Compare cases per person.",
      "Compare only the raw counts.",
      "Compare only the city names.",
      "Compare the number of bars in the chart."
    ],
    "explanation": "A population-adjusted rate accounts for the different population sizes.",
    "kind": "instructional scenario"
  },
  {
    "id": "corroboration",
    "excerpt": "Two reporters independently obtain the same public meeting minutes. Neither observes the event directly.",
    "prompt": "What has been independently checked?",
    "answer": "Both obtained the same documentary record.",
    "options": [
      "Both obtained the same documentary record.",
      "Both directly witnessed the event.",
      "Every claim in the minutes is true.",
      "Two separate original records exist."
    ],
    "explanation": "Independent retrieval can corroborate what a record says, not automatically prove every claim in it.",
    "kind": "instructional scenario"
  }
];
function questions(count=10,rng=Math.random,used=[]){
 const shuffle=xs=>{const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const n=Number.isFinite(count)?Math.max(0,Math.min(bank.length,Math.floor(count))):0;
 return shuffle(bank).sort((a,b)=>Number(used.includes(a.id))-Number(used.includes(b.id))).slice(0,n).map(q=>({...q,options:shuffle(q.options)}));
}
const api={questions};if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierLiteracy=api;
})(typeof globalThis!=="undefined"?globalThis:this);
