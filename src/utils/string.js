/**
 * Reverses a string
 * @param {string} str - The string to reverse
 * @returns {string} - The reversed string
 */
function reverse(str) {
  if (!str || typeof str !== 'string') {
    return '';
  }
  return str.split('').reverse().join('');
}

module.exports = { reverse };
