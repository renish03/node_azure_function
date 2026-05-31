/**
 * General Utility Functions
 * Common helpers used across the application
 */

/**
 * Extracts first 5 words from content string
 * @param {string} content - The input string
 * @returns {string} First 5 words or available words if less than 5
 */
function extractFirstFiveWords(content) {
  if (!content || typeof content !== 'string') {
    return '';
  }

  const words = content.trim().split(/\s+/);
  return words.slice(0, 5).join(' ');
}

/**
 * Sanitizes a string by removing potentially harmful characters
 * @param {string} input - The input string
 * @returns {string} Sanitized string
 */
function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input.replace(/[<>\"']/g, '');
}

module.exports = {
  extractFirstFiveWords,
  sanitizeInput
};
