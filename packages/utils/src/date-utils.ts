/**
 * Date utility functions for EHS platform
 */

/**
 * Get ISO string for current timestamp
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}

/**
 * Parse date string to Date object with validation
 */
export function parseDate(dateString: string): Date {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date string: ${dateString}`);
  }
  return date;
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Add hours to a date
 */
export function addHours(date: Date, hours: number): Date {
  const result = new Date(date);
  result.setTime(result.getTime() + hours * 60 * 60 * 1000);
  return result;
}

/**
 * Check if date is in the past
 */
export function isPast(date: Date): boolean {
  return date < new Date();
}

/**
 * Check if date is in the future
 */
export function isFuture(date: Date): boolean {
  return date > new Date();
}

/**
 * Check if date is today
 */
export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if date is overdue (past due date)
 */
export function isOverdue(dueDate: Date): boolean {
  return isPast(dueDate) && !isToday(dueDate);
}

/**
 * Calculate days until due date
 */
export function daysUntilDue(dueDate: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  
  const diffTime = due.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Calculate business days between two dates (excluding weekends)
 */
export function businessDaysBetween(startDate: Date, endDate: Date): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  let count = 0;
  const current = new Date(start);
  
  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not Sunday (0) or Saturday (6)
      count++;
    }
    current.setDate(current.getDate() + 1);
  }
  
  return count;
}

/**
 * Get next business day (excluding weekends)
 */
export function getNextBusinessDay(date: Date): Date {
  const nextDay = addDays(date, 1);
  const dayOfWeek = nextDay.getDay();
  
  if (dayOfWeek === 0) { // Sunday
    return addDays(nextDay, 1);
  } else if (dayOfWeek === 6) { // Saturday
    return addDays(nextDay, 2);
  }
  
  return nextDay;
}

/**
 * Calculate due date based on business days
 */
export function calculateDueDate(startDate: Date, businessDays: number): Date {
  let current = new Date(startDate);
  let remainingDays = businessDays;
  
  while (remainingDays > 0) {
    current = addDays(current, 1);
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) { // Not weekend
      remainingDays--;
    }
  }
  
  return current;
}

/**
 * Format date for display in different locales
 */
export function formatDate(date: Date, locale: string = 'en-US', options?: Intl.DateTimeFormatOptions): string {
  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  
  return date.toLocaleDateString(locale, { ...defaultOptions, ...options });
}

/**
 * Format datetime for display
 */
export function formatDateTime(date: Date, locale: string = 'en-US'): string {
  return date.toLocaleString(locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
}

/**
 * Get time ago string (e.g., "2 hours ago", "3 days ago")
 */
export function getTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) {
    return 'Just now';
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  } else if (diffDays < 30) {
    return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  } else {
    return formatDate(date);
  }
}

/**
 * Get timezone offset for a specific timezone
 */
export function getTimezoneOffset(timezone: string): number {
  const date = new Date();
  const utcTime = date.getTime() + date.getTimezoneOffset() * 60000;
  const targetTime = new Date(utcTime + getTimezoneOffsetMs(timezone));
  return targetTime.getTimezoneOffset();
}

/**
 * Convert date to specific timezone
 */
export function convertToTimezone(date: Date, timezone: string): Date {
  return new Date(date.toLocaleString('en-US', { timeZone: timezone }));
}

/**
 * Get start of day in specific timezone
 */
export function getStartOfDay(date: Date, timezone?: string): Date {
  const targetDate = timezone ? convertToTimezone(date, timezone) : new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  return targetDate;
}

/**
 * Get end of day in specific timezone
 */
export function getEndOfDay(date: Date, timezone?: string): Date {
  const targetDate = timezone ? convertToTimezone(date, timezone) : new Date(date);
  targetDate.setHours(23, 59, 59, 999);
  return targetDate;
}

/**
 * Check if two dates overlap
 */
export function datesOverlap(
  start1: Date,
  end1: Date,
  start2: Date,
  end2: Date
): boolean {
  return start1 <= end2 && start2 <= end1;
}

/**
 * Get duration between two dates in human readable format
 */
export function getDurationString(startDate: Date, endDate: Date): string {
  const diffMs = endDate.getTime() - startDate.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  if (diffHours === 0) {
    return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'}`;
  } else if (diffMinutes === 0) {
    return `${diffHours} hour${diffHours === 1 ? '' : 's'}`;
  } else {
    return `${diffHours} hour${diffHours === 1 ? '' : 's'} ${diffMinutes} minute${diffMinutes === 1 ? '' : 's'}`;
  }
}

// Helper function for timezone offset calculation
function getTimezoneOffsetMs(timezone: string): number {
  const now = new Date();
  const utcTime = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
  const targetTime = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
  return targetTime.getTime() - utcTime.getTime();
}