'use strict';
const { v4: uuidv4 } = require('uuid');

/**
 * Generate a UUID v4 guest identifier.
 * @returns {string}
 */
function generateGuestId() {
  return uuidv4();
}

/**
 * Fisher-Yates shuffle – returns a NEW shuffled array, does not mutate the original.
 * @param {Array} arr
 * @returns {Array}
 */
function shuffleArray(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Calculate score as a percentage (rounded to 2 decimal places).
 * @param {number} correct
 * @param {number} total
 * @returns {number}
 */
function calculateScore(correct, total) {
  if (!total || total === 0) return 0;
  return Math.round((correct / total) * 10000) / 100;
}

module.exports = { generateGuestId, shuffleArray, calculateScore };
