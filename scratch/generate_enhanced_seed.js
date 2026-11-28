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

// 2. Master Constitution parser
const constExps = [];
const cRegex = /(\d+)\.\s*([^\n\r]+)\r?\n\s*Correct Answer:\s*([A-D])\.?\s*([^\n\r]*)\r?\n([^]+?)(?=(?:\r?\n\d+\.|\r?\n--- Page|\r?\n[A-Z\s]{4,}|\r?\nANSWER KEY|$))/g;
while ((m = cRegex.exec(master)) !== null) {
  constExps.push({
    num: parseInt(m[1]),
    qText: m[2].trim(),
    ansLetter: m[3].trim().toUpperCase(),
    ansText: m[4].trim(),
    exp: m[5].replace(/--- Page \d+ ---/g, '').replace(/\s+/g, ' ').trim()
  });
}

// 3. Master Inductive parser
const indExps = {};
const iRegex = /(\d+)\.\s*([A-D])\s*[—–-]\s*([^\n\r]+)/g;
while ((m = iRegex.exec(master)) !== null) {
  indExps[parseInt(m[1])] = {
    ansLetter: m[2].trim().toUpperCase(),
    exp: m[3].trim()
  };
}

console.log(`Parsed ProSub: ${proSubExps.length}, Constitution: ${constExps.length}, Inductive: ${Object.keys(indExps).length}`);
