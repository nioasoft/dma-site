/** Formats a YYYY-MM-DD date for display in Hebrew, independent of the server timezone. */
export function formatHebrewDate(date: string): string {
    return new Intl.DateTimeFormat('he-IL', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}
