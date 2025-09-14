
/**
 * Formats a 24-hour time string (HH:MM) to a 12-hour format (hh:mm AM/PM)
 */
export function format12Hour(time24: string): string {
  if (!time24 || !time24.includes(':')) return '';
  
  const [hourStr, minute] = time24.split(':');
  const hour = parseInt(hourStr, 10);
  
  if (isNaN(hour) || hour < 0 || hour > 23) return '';
  
  const period = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12; // Convert 0 to 12 for 12 AM
  
  return `${hour12}:${minute} ${period}`;
}

/**
 * Converts a 12-hour time string (hh:mm AM/PM) to a 24-hour format (HH:MM)
 */
export function format24Hour(time12: string): string {
  if (!time12) return '';
  
  const [timePart, period] = time12.split(' ');
  if (!timePart || !period) return '';
  
  const [hourStr, minute] = timePart.split(':');
  if (!hourStr || !minute) return '';
  
  let hour = parseInt(hourStr, 10);
  
  if (isNaN(hour) || hour < 1 || hour > 12) return '';
  
  if (period.toUpperCase() === 'PM' && hour < 12) {
    hour += 12;
  } else if (period.toUpperCase() === 'AM' && hour === 12) {
    hour = 0;
  }
  
  return `${hour.toString().padStart(2, '0')}:${minute}`;
}

/**
 * Format a date string to a more readable format
 */
export function formatDate(dateString: string): string {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';
  
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
