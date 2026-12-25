import { z } from 'zod';

const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, ' ').trim();

/** Shared by the contact form and the API route. Messages are shown to users. */
export const contactSchema = z.object({
    name: z.string('נא למלא שם').transform(singleLine).pipe(
        z.string().min(2, 'נא למלא שם').max(100, 'השם ארוך מדי')
    ),
    email: z.string('נא למלא אימייל').trim().max(254, 'כתובת האימייל ארוכה מדי').pipe(
        z.email('כתובת אימייל לא תקינה')
    ),
    phone: z.string('נא למלא טלפון').trim().regex(/^[+*]?[\d\s()-]{4,20}$/, 'מספר טלפון לא תקין'),
    message: z.string('נא לכתוב הודעה').trim().min(1, 'נא לכתוב הודעה').max(5000, 'ההודעה ארוכה מדי'),
    /** Honeypot. Hidden from people, so any value means a bot filled it. */
    website: z.string().max(500).optional().default(''),
});

export type ContactInput = z.output<typeof contactSchema>;
