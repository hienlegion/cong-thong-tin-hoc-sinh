/**
 * Parses a date string, prioritizing the DD/MM/YYYY format common in Vietnam.
 * If the string doesn't match this format, it falls back to the default
 * JavaScript Date constructor. Uses UTC to avoid timezone issues.
 * @param dateString The date string to parse.
 * @returns A Date object. Can be an invalid date if parsing fails.
 */
export const parseDate = (dateString: string): Date => {
  if (!dateString || typeof dateString !== 'string') {
    return new Date(NaN); // Return an invalid date if input is invalid
  }
  
  // Try parsing DD/MM/YYYY
  const parts = dateString.trim().split('/');
  if (parts.length === 3) {
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed in JS Date
    const year = parseInt(parts[2], 10);
    
    // Basic validation for numbers
    if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
      const date = new Date(Date.UTC(year, month, day));
      // Check if the constructor created a valid date with the given components
      // This catches cases like month > 11 or day > 31
      if (date.getUTCFullYear() === year && date.getUTCMonth() === month && date.getUTCDate() === day) {
        return date;
      }
    }
  }
  
  // Fallback for other formats that new Date() can handle (e.g., YYYY-MM-DD, ISO 8601)
  const fallbackDate = new Date(dateString);
  return fallbackDate;
};
