const fs = require('fs');
const path = require('path');

const qs = require('./all_356_questions.json');
const seed = require('../frontend/src/data/seedData.json');

const prosub = fs.readFileSync('C:/Users/Daniel/.gemini/antigravity/brain/5c690dc0-61a1-4365-a169-fa0cb5d946bc/scratch/2027_ProSub.txt', 'utf8');
const master = fs.readFileSync('C:/Users/Daniel/.gemini/antigravity/brain/5c690dc0-61a1-4365-a169-fa0cb5d946bc/scratch/2027_Master.txt', 'utf8');

// 1. ProSub parser
const proSubExps = [];
const pRegex = /(\d+)\.\s*Answer:\s*([A-D])\.?\s*([^\n\r]*)\r?\n([^]+?)(?=(?:\r?\n\d+\.\s*Answer:|\r?\n--- Page|\r?\n[I|V|X]+\.|$))/g;
let m;
while ((m = pRegex.exec(prosub)) !== null) {
  proSubExps.push({
    num: parseInt(m[1]),
    ansLetter: m[2].trim().toUpperCase(),
    ansText: m[3].replace(/^[A-D]\.\s*/, '').trim(),
    exp: m[4].replace(/--- Page \d+ ---/g, '').replace(/CSC EXAMINATION REVIEWER \d+/g, '').replace(/\s+/g, ' ').trim()
  });
}

// 2. Inductive Reasoning parser from Master
const sIdx = master.indexOf('SOLUTIONS\r\nInductive Reasoning') !== -1 ? master.indexOf('SOLUTIONS\r\nInductive Reasoning') : master.indexOf('SOLUTIONS\nInductive Reasoning');
const eIdx = master.indexOf('SOLUTIONS\r\nAbstract Reasoning') !== -1 ? master.indexOf('SOLUTIONS\r\nAbstract Reasoning') : master.indexOf('SOLUTIONS\nAbstract Reasoning');
const indText = master.slice(sIdx, eIdx);
const indExps = {};
const iRegex = /(\d+)\.\s*([A-D])\s*[—–-]\s*([^\n\r]+)/g;
while ((m = iRegex.exec(indText)) !== null) {
  indExps[parseInt(m[1])] = {
    ansLetter: m[2].trim().toUpperCase(),
    exp: m[3].trim()
  };
}

console.log(`Loaded ${proSubExps.length} ProSub solutions and ${Object.keys(indExps).length} Inductive solutions.`);
