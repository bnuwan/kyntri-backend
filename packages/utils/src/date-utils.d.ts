/**
 * Date utility functions for EHS platform
 */
/**
 * Get ISO string for current timestamp
 */
export declare function getCurrentTimestamp(): string;
/**
 * Parse date string to Date object with validation
 */
export declare function parseDate(dateString: string): Date;
/**
 * Add days to a date
 */
export declare function addDays(date: Date, days: number): Date;
/**
 * Add hours to a date
 */
export declare function addHours(date: Date, hours: number): Date;
/**
 * Check if date is in the past
 */
export declare function isPast(date: Date): boolean;
/**
 * Check if date is in the future
 */
export declare function isFuture(date: Date): boolean;
/**
 * Check if date is today
 */
export declare function isToday(date: Date): boolean;
/**
 * Check if date is overdue (past due date)
 */
export declare function isOverdue(dueDate: Date): boolean;
/**
 * Calculate days until due date
 */
export declare function daysUntilDue(dueDate: Date): number;
/**
 * Calculate business days between two dates (excluding weekends)
 */
export declare function businessDaysBetween(startDate: Date, endDate: Date): number;
/**
 * Get next business day (excluding weekends)
 */
export declare function getNextBusinessDay(date: Date): Date;
/**
 * Calculate due date based on business days
 */
export declare function calculateDueDate(startDate: Date, businessDays: number): Date;
/**
 * Format date for display in different locales
 */
export declare function formatDate(date: Date, locale?: string, options?: Intl.DateTimeFormatOptions): string;
/**
 * Format datetime for display
 */
export declare function formatDateTime(date: Date, locale?: string): string;
/**
 * Get time ago string (e.g., "2 hours ago", "3 days ago")
 */
export declare function getTimeAgo(date: Date): string;
/**
 * Get timezone offset for a specific timezone
 */
export declare function getTimezoneOffset(timezone: string): number;
/**
 * Convert date to specific timezone
 */
export declare function convertToTimezone(date: Date, timezone: string): Date;
/**
 * Get start of day in specific timezone
 */
export declare function getStartOfDay(date: Date, timezone?: string): Date;
/**
 * Get end of day in specific timezone
 */
export declare function getEndOfDay(date: Date, timezone?: string): Date;
/**
 * Check if two dates overlap
 */
export declare function datesOverlap(start1: Date, end1: Date, start2: Date, end2: Date): boolean;
/**
 * Get duration between two dates in human readable format
 */
export declare function getDurationString(startDate: Date, endDate: Date): string;
//# sourceMappingURL=date-utils.d.ts.map