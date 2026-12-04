'use strict';

/**
 * Implement countOccurrences function:
 *
 * It takes a phrase and a letter and calculates the number of times
 * the letter appears in the phrase. The function is case insensitive.
 *
 * countOccurrences('letter', 't') === 2
 * countOccurrences('abc', 'a') === 1
 * countOccurrences('abc', 'd') === 0
 * countOccurrences('ABC', 'a') === 1
 *
 * @param {string} phrase
 * @param {string} letter
 *
 * @return {number}
 *
 */
function countOccurrences(phrase, letter) {
  var amountOfLett = 0;

  for (var i = 0; i < phrase.length; i++) {
    if (letter === phrase[i] || letter === phrase[i].toLowerCase()) {
      amountOfLett++;
    }
  }
  return amountOfLett;
}

module.exports = countOccurrences;
