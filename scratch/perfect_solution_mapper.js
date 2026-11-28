const fs = require('fs');
const path = require('path');

const seed = require('../frontend/src/data/seedData.json');
const prosub = fs.readFileSync('C:/Users/Daniel/.gemini/antigravity/brain/5c690dc0-61a1-4365-a169-fa0cb5d946bc/scratch/2027_ProSub.txt', 'utf8');
const master = fs.readFileSync('C:/Users/Daniel/.gemini/antigravity/brain/5c690dc0-61a1-4365-a169-fa0cb5d946bc/scratch/2027_Master.txt', 'utf8');

function cleanStr(s) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

// 1. ProSub parser
const qText = prosub.slice(864, 31942);
const aText = prosub.slice(31942);
const secNames = [
  'I. VERBAL ABILITY',
  'II. NUMERICAL ABILITY',
  'III. GENERAL INFORMATION',
  'IV. ANALYTICAL ABILITY — PROFESSIONAL LEVEL',
  'V. CLERICAL ABILITY — SUBPROFESSIONAL LEVEL'
];
function splitSections(text) {
  const result = [];
  for (let i = 0; i < secNames.length; i++) {
    const sName = secNames[i];
    const nextName = secNames[i+1];
    const sIdx = text.indexOf(sName);
    const eIdx = nextName ? text.indexOf(nextName) : text.length;
    if (sIdx !== -1) {
      result.push({ name: sName, content: text.slice(sIdx + sName.length, eIdx !== -1 ? eIdx : text.length) });
    }
  }
  return result;
}
const qSections = splitSections(qText);
const aSections = splitSections(aText);
const proSubPairs = [];
for (let s = 0; s < qSections.length; s++) {
  const qSec = qSections[s];
  const aSec = aSections[s];
  const qList = [];
  const qLines = qSec.content.split('\n');
  let currentQ = null;
  for (const line of qLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('--- Page') || trimmed.match(/^CSC EXAMINATION/) || trimmed.match(/^\d+$/)) continue;
    const qm = trimmed.match(/^(\d+)\.\s*(.*)/);
    const optm = trimmed.match(/^([A-D])\.\s*(.*)/);
    if (qm && !trimmed.startsWith('Answer:')) {
      if (currentQ) qList.push(currentQ);
      currentQ = { num: parseInt(qm[1]), text: qm[2].trim(), choices: [] };
    } else if (optm && currentQ) {
      currentQ.choices.push({ letter: optm[1], text: optm[2].trim() });
    } else if (currentQ && currentQ.choices.length === 0) {
      currentQ.text += ' ' + trimmed;
    } else if (currentQ && currentQ.choices.length > 0) {
      currentQ.choices[currentQ.choices.length - 1].text += ' ' + trimmed;
    }
  }
  if (currentQ) qList.push(currentQ);
  const aMap = {};
  const aRegex = /(\d+)\.\s*Answer:\s*([A-D])\.?\s*([^\n\r]*)\r?\n([^]+?)(?=(?:\r?\n\d+\.\s*Answer:|\r?\n--- Page|\r?\n[I|V|X]+\.|$))/g;
  let am;
  while ((am = aRegex.exec(aSec.content)) !== null) {
    const num = parseInt(am[1]);
    aMap[num] = {
      letter: am[2],
      text: am[3].trim(),
      exp: am[4].replace(/--- Page \d+ ---/g, '').replace(/CSC EXAMINATION REVIEWER \d+/g, '').replace(/\s+/g, ' ').trim()
    };
  }
  qList.forEach(q => {
    const a = aMap[q.num];
    if (a) {
      proSubPairs.push({
        section: qSec.name,
        num: q.num,
        question: q.text,
        cleanQ: cleanStr(q.text),
        choices: q.choices,
        correctLetter: a.letter,
        correctText: a.text,
        explanation: a.exp
      });
    }
  });
}

// 2. Constitution parser
const constPairs = [];
const cRegex = /(\d+)\.\s*([^\n\r]+)\r?\n\s*Correct Answer:\s*([A-D])\.?\s*([^\n\r]*)\r?\n([^]+?)(?=(?:\r?\n\d+\.|\r?\n--- Page|\r?\n[A-Z\s]{4,}|\r?\nANSWER KEY|$))/g;
let cm;
while ((cm = cRegex.exec(master)) !== null) {
  const qT = cm[2].trim();
  constExp = cm[5].replace(/--- Page \d+ ---/g, '').replace(/\s+/g, ' ').trim();
  constPairs.push({
    question: qT,
    cleanQ: cleanStr(qT),
    correctLetter: cm[3].trim().toUpperCase(),
    correctText: cm[4].trim(),
    explanation: constExp
  });
}

// 3. Inductive parser
const sIdx = master.indexOf('SOLUTIONS\r\nInductive Reasoning') !== -1 ? master.indexOf('SOLUTIONS\r\nInductive Reasoning') : master.indexOf('SOLUTIONS\nInductive Reasoning');
const eIdx = master.indexOf('SOLUTIONS\r\nAbstract Reasoning') !== -1 ? master.indexOf('SOLUTIONS\r\nAbstract Reasoning') : master.indexOf('SOLUTIONS\nAbstract Reasoning');
const indText = master.slice(sIdx, eIdx);
const indPairs = [];
const iRegex = /(\d+)\.\s*([A-D])\s*[—–-]\s*([^\n\r]+)/g;
let im;
while ((im = iRegex.exec(indText)) !== null) {
  indPairs.push({
    num: parseInt(im[1]),
    letter: im[2].trim().toUpperCase(),
    exp: im[3].trim()
  });
}

console.log(`ProSub pairs: ${proSubPairs.length}, Constitution: ${constPairs.length}, Inductive: ${indPairs.length}`);
