// Fast-path string manipulation utility for formatting dates
// Avoids the significant performance overhead of new Date() and toLocaleDateString() inside render loops

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LONG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/**
 * Formats a date string (YYYY-MM-DD) into 'DD MMM' or 'DD MMMM'
 * e.g., '2023-10-15' -> '15 Oct' (short) or '15 October' (long)
 */
export function formatLocalDateString(dateStr: string, monthStyle: 'short' | 'long' = 'short'): string {
  // Extract parts from YYYY-MM-DD
  const parts = dateStr.split('T')[0].split('-');
  if (parts.length !== 3) return dateStr;

  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  if (isNaN(monthIdx) || isNaN(day) || monthIdx < 0 || monthIdx > 11) {
    return dateStr;
  }

  const monthName = monthStyle === 'short' ? SHORT_MONTHS[monthIdx] : LONG_MONTHS[monthIdx];
  return `${day} ${monthName}`;
}
