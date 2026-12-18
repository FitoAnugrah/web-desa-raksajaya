/**
 * Utility functions for formatting numbers and dates in Indonesian format
 */

/**
 * Format number with Indonesian thousand separators
 * @param {number} num
 * @returns {string}
 */
export function formatNumber(num) {
  if (typeof num !== 'number') return num;
  
  return num.toLocaleString('id-ID');
}

/**
 * Format date to Indonesian format
 * @param {string} dateString - ISO date string
 * @returns {string}
 */
export function formatDate(dateString) {
  if (!dateString) return '-';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
}

/**
 * Format area with units
 * @param {number} value
 * @param {string} unit
 * @returns {string}
 */
export function formatArea(value, unit) {
  return `${formatNumber(value)} ${unit}`;
}

/**
 * Truncate text to specified length
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Check if data should be rendered
 * @param {any} data
 * @returns {boolean}
 */
export function shouldRenderSection(data) {
  if (data === null || data === undefined) return false;
  if (typeof data === 'string' && data.trim() === '') return false;
  if (Array.isArray(data) && data.length === 0) return false;
  if (typeof data === 'object' && Object.keys(data).length === 0) return false;
  return true;
}
