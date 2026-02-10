import { DateTime } from 'luxon'

/**
 * Checks if the date string includes a timezone.
 * @param date - The date string to check.
 * @returns {boolean} - True if the date includes a timezone.
 */
const dateHasTimezone = (date: string): boolean => {
    return date.includes('T') && (date.includes('+') || date.includes('-') || date.includes('Z'))
}

/**
 * Checks if the date string includes a time component.
 * @param date - The date string to check.
 * @returns {boolean} - True if the date includes time.
 */
const dateHasTime = (date: string): boolean => {
    return date.includes('T')
}

/**
 * Parses a date string with an optional timezone using Luxon.
 *
 * @param date - A date string in formats like yyyy-MM-dd or yyyy-MM-ddTHH:MM:SS±HH:MM.
 * @param timezone - The IANA timezone (e.g., 'Asia/Karachi'). Defaults to UTC.
 * @returns {Date | null} - The parsed Date object or null if parsing fails.
 */
export const safeParseDateWithTimezone = (date: string, timezone?: string | null): Date | null => {
    try {
        if (!date) {
            return null
        }

        const tz = timezone || 'UTC' // Default to UTC if no timezone is provided

        // If date has timezone and time, parse directly
        if (dateHasTimezone(date) && dateHasTime(date)) {
            return DateTime.fromISO(date).toJSDate()
        }

        // If date has timezone but no time, parse as midnight in that timezone
        if (dateHasTimezone(date) && !dateHasTime(date)) {
            return DateTime.fromISO(date).toJSDate()
        }

        // If date has no timezone but includes time, parse in the given timezone
        if (!dateHasTimezone(date) && dateHasTime(date)) {
            return DateTime.fromISO(date, { zone: tz }).toUTC().toJSDate()
        }

        // If date has no timezone and no time, assume midnight in the given timezone
        if (!dateHasTimezone(date) && !dateHasTime(date)) {
            return DateTime.fromFormat(date, 'yyyy-MM-dd', { zone: tz }).toUTC().toJSDate()
        }

        return null
    } catch (error) {
        console.error('Error in safeParseDateWithTimezone:', error)
        return null
    }
}
