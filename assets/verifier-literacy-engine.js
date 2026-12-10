(function(root){"use strict";
const bank=[
  {
    "id": "claim",
    "excerpt": "A report quotes a mayor saying a program reduced traffic by 20%. It provides no traffic measurements.",
    "prompt": "What does this excerpt establish?",
    "answer": "The mayor made the reported claim.",
    "options": [
      "The mayor made the reported claim.",
      "Traffic definitely fell by 20%.",
      "The program caused the reduction.",
      "An independent study confirmed the result."
    ],
    "explanation": "Attribution does not establish the accuracy or cause of a reported numerical claim.",
    "kind": "instructional scenario"
  },
  {
    "id": "primary",
    "excerpt": "A journalist describes an experiment and links to the researchers’ paper.",
    "prompt": "Which is the primary record of the experiment?",
    "answer": "The original paper.",
    "options": [
      "The original paper.",
      "The journalist’s summary.",
      "A reader’s comment.",
      "A repost of the summary."
    ],
    "explanation": "The paper records the researchers’ methods and results.",
    "kind": "instructional scenario"
  },
  {
    "id": "dates",
    "excerpt": "An article published December 10 describes a meeting held December 7.",
    "prompt": "When was the meeting held?",
    "answer": "December 7.",
    "options": [
      "December 7.",
      "December 10.",
      "December 17.",
      "The date is unknown."
    ],
    "explanation": "The event date differs from the publication date.",
    "kind": "instructional scenario"
  },
  {
    "id": "independence",
    "excerpt": "Three websites reproduce one wire-service report with no additional reporting.",
    "prompt": "How many independent reports are established?",
    "answer": "One.",
    "options": [
      "One.",
      "Two.",
      "Three.",
      "Four."
    ],
    "explanation": "Three copies of a single report do not constitute three independent investigations.",
    "kind": "instructional scenario"
  },
  {
    "id": "opinion",
    "excerpt": "An editorial calls a new library the best investment the town has ever made.",
    "prompt": "Which phrase expresses an evaluative opinion?",
    "answer": "The best investment.",
    "options": [
      "The best investment.",
      "A new library.",
      "The town.",
      "An editorial."
    ],
    "explanation": "Best expresses a judgment rather than a measured comparison in this excerpt.",
    "kind": "instructional scenario"
  },
  {
    "id": "science",
    "excerpt": "An observational study finds two behaviors occur together without testing an intervention.",
    "prompt": "Which conclusion follows?",
    "answer": "The study reports an association.",
    "options": [
      "The study reports an association.",
      "One behavior necessarily causes the other.",
      "Changing either guarantees a change in the other.",
      "The finding applies to everyone."
    ],
    "explanation": "Association alone does not establish causation or universal applicability.",
    "kind": "instructional scenario"
  },
  {
    "id": "evidence",
    "excerpt": "A headline claims a town’s water use declined. The article links to monthly meter records.",
    "prompt": "What best helps check the numerical claim?",
    "answer": "The monthly meter records.",
    "options": [
      "The monthly meter records.",
      "The headline font.",
      "The comment count.",
      "The decorative photograph."
    ],
    "explanation": "Measurements allow comparison of water use.",
    "kind": "instructional scenario"
  },
  {
    "id": "correction",
    "excerpt": "A publisher corrects a figure from 50 to 15, explaining a transcription error.",
    "prompt": "How should the current figure be cited?",
    "answer": "Use 15 and acknowledge the correction if relevant.",
    "options": [
      "Use 15 and acknowledge the correction if relevant.",
      "Use 50 because it appeared first.",
      "Average the figures.",
      "Treat both as current."
    ],
    "explanation": "The correction explicitly replaces the original figure.",
    "kind": "instructional scenario"
  },
  {
    "id": "uncertainty",
    "excerpt": "A report says an investigation is ongoing and no cause has been determined.",
    "prompt": "Which summary preserves uncertainty?",
    "answer": "The cause is not yet determined.",
    "options": [
      "The cause is not yet determined.",
      "All causes have been ruled out.",
      "The most popular explanation is confirmed.",
      "There was no cause."
    ],
    "explanation": "The report explicitly leaves the cause undetermined.",
    "kind": "instructional scenario"
  },
  {
    "id": "preprint",
    "excerpt": "A manuscript is identified as a preprint that has not undergone peer review.",
    "prompt": "What is established about review status?",
    "answer": "It has not undergone peer review.",
    "options": [
      "It has not undergone peer review.",
      "It has been independently replicated.",
      "It has been disproved.",
      "It completed journal peer review."
    ],
    "explanation": "The stated review status establishes neither replication nor correctness.",
    "kind": "instructional scenario"
  },
  {
    "id": "context",
    "excerpt": "A town of 10,000 reports 100 cases and a city of 100,000 reports 200 in the same period.",
    "prompt": "Which comparison accounts for population size?",
    "answer": "Cases per person.",
    "options": [
      "Cases per person.",
      "Raw counts only.",
      "City names.",
      "Number of chart bars."
    ],
    "explanation": "Rates account for different population sizes.",
    "kind": "instructional scenario"
  },
  {
    "id": "corroboration",
    "excerpt": "Two reporters independently obtain the same meeting minutes. Neither witnessed the event.",
    "prompt": "What has been independently checked?",
    "answer": "Both obtained the same documentary record.",
    "options": [
      "Both obtained the same documentary record.",
      "Both witnessed the event.",
      "Every claim in the minutes is true.",
      "Two separate original records exist."
    ],
    "explanation": "Independent retrieval corroborates access to a record, not every claim in it.",
    "kind": "instructional scenario"
  }
];
function questions(count=10,rng=Math.random,used=[]){const shuffle=xs=>{const a=xs.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};const n=Number.isFinite(count)?Math.max(0,Math.min(bank.length,Math.floor(count))):0;return shuffle(bank).sort((a,b)=>Number(used.includes(a.id))-Number(used.includes(b.id))).slice(0,n).map(q=>({...q,options:shuffle(q.options)}))}const api={questions};if(typeof module==="object"&&module.exports)module.exports=api;else root.VerifierLiteracy=api;
})(typeof globalThis!=="undefined"?globalThis:this);
