"use strict";
/**
 * Date utility functions for EHS platform
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDurationString = exports.datesOverlap = exports.getEndOfDay = exports.getStartOfDay = exports.convertToTimezone = exports.getTimezoneOffset = exports.getTimeAgo = exports.formatDateTime = exports.formatDate = exports.calculateDueDate = exports.getNextBusinessDay = exports.businessDaysBetween = exports.daysUntilDue = exports.isOverdue = exports.isToday = exports.isFuture = exports.isPast = exports.addHours = exports.addDays = exports.parseDate = exports.getCurrentTimestamp = void 0;
/**
 * Get ISO string for current timestamp
 */
function getCurrentTimestamp() {
    return new Date().toISOString();
}
exports.getCurrentTimestamp = getCurrentTimestamp;
/**
 * Parse date string to Date object with validation
 */
function parseDate(dateString) {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
        throw new Error(`Invalid date string: ${dateString}`);
    }
    return date;
}
exports.parseDate = parseDate;
/**
 * Add days to a date
 */
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}
exports.addDays = addDays;
/**
 * Add hours to a date
 */
function addHours(date, hours) {
    const result = new Date(date);
    result.setTime(result.getTime() + hours * 60 * 60 * 1000);
    return result;
}
exports.addHours = addHours;
/**
 * Check if date is in the past
 */
function isPast(date) {
    return date < new Date();
}
exports.isPast = isPast;
/**
 * Check if date is in the future
 */
function isFuture(date) {
    return date > new Date();
}
exports.isFuture = isFuture;
/**
 * Check if date is today
 */
function isToday(date) {
    const today = new Date();
    return (date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear());
}
exports.isToday = isToday;
/**
 * Check if date is overdue (past due date)
 */
function isOverdue(dueDate) {
    return isPast(dueDate) && !isToday(dueDate);
}
exports.isOverdue = isOverdue;
/**
 * Calculate days until due date
 */
function daysUntilDue(dueDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
exports.daysUntilDue = daysUntilDue;
/**
 * Calculate business days between two dates (excluding weekends)
 */
function businessDaysBetween(startDate, endDate) {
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
exports.businessDaysBetween = businessDaysBetween;
/**
 * Get next business day (excluding weekends)
 */
function getNextBusinessDay(date) {
    const nextDay = addDays(date, 1);
    const dayOfWeek = nextDay.getDay();
    if (dayOfWeek === 0) { // Sunday
        return addDays(nextDay, 1);
    }
    else if (dayOfWeek === 6) { // Saturday
        return addDays(nextDay, 2);
    }
    return nextDay;
}
exports.getNextBusinessDay = getNextBusinessDay;
/**
 * Calculate due date based on business days
 */
function calculateDueDate(startDate, businessDays) {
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
exports.calculateDueDate = calculateDueDate;
/**
 * Format date for display in different locales
 */
function formatDate(date, locale = 'en-US', options) {
    const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    };
    return date.toLocaleDateString(locale, { ...defaultOptions, ...options });
}
exports.formatDate = formatDate;
/**
 * Format datetime for display
 */
function formatDateTime(date, locale = 'en-US') {
    return date.toLocaleString(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
    });
}
exports.formatDateTime = formatDateTime;
/**
 * Get time ago string (e.g., "2 hours ago", "3 days ago")
 */
function getTimeAgo(date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffMinutes < 1) {
        return 'Just now';
    }
    else if (diffMinutes < 60) {
        return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
    }
    else if (diffHours < 24) {
        return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
    }
    else if (diffDays < 30) {
        return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
    }
    else {
        return formatDate(date);
    }
}
exports.getTimeAgo = getTimeAgo;
/**
 * Get timezone offset for a specific timezone
 */
function getTimezoneOffset(timezone) {
    const date = new Date();
    const utcTime = date.getTime() + date.getTimezoneOffset() * 60000;
    const targetTime = new Date(utcTime + getTimezoneOffsetMs(timezone));
    return targetTime.getTimezoneOffset();
}
exports.getTimezoneOffset = getTimezoneOffset;
/**
 * Convert date to specific timezone
 */
function convertToTimezone(date, timezone) {
    return new Date(date.toLocaleString('en-US', { timeZone: timezone }));
}
exports.convertToTimezone = convertToTimezone;
/**
 * Get start of day in specific timezone
 */
function getStartOfDay(date, timezone) {
    const targetDate = timezone ? convertToTimezone(date, timezone) : new Date(date);
    targetDate.setHours(0, 0, 0, 0);
    return targetDate;
}
exports.getStartOfDay = getStartOfDay;
/**
 * Get end of day in specific timezone
 */
function getEndOfDay(date, timezone) {
    const targetDate = timezone ? convertToTimezone(date, timezone) : new Date(date);
    targetDate.setHours(23, 59, 59, 999);
    return targetDate;
}
exports.getEndOfDay = getEndOfDay;
/**
 * Check if two dates overlap
 */
function datesOverlap(start1, end1, start2, end2) {
    return start1 <= end2 && start2 <= end1;
}
exports.datesOverlap = datesOverlap;
/**
 * Get duration between two dates in human readable format
 */
function getDurationString(startDate, endDate) {
    const diffMs = endDate.getTime() - startDate.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    if (diffHours === 0) {
        return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'}`;
    }
    else if (diffMinutes === 0) {
        return `${diffHours} hour${diffHours === 1 ? '' : 's'}`;
    }
    else {
        return `${diffHours} hour${diffHours === 1 ? '' : 's'} ${diffMinutes} minute${diffMinutes === 1 ? '' : 's'}`;
    }
}
exports.getDurationString = getDurationString;
// Helper function for timezone offset calculation
function getTimezoneOffsetMs(timezone) {
    const now = new Date();
    const utcTime = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
    const targetTime = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
    return targetTime.getTime() - utcTime.getTime();
}
//# sourceMappingURL=date-utils.js.map