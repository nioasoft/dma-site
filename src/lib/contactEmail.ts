import type { ContactInput } from '@/schemas/contact';

const HTML_ENTITIES: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
};

export function escapeHtml(value: string): string {
    return value.replace(/[&<>"']/g, (char) => HTML_ENTITIES[char]);
}

function row(label: string, valueHtml: string): string {
    return `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid #eee; font-weight: bold; width: 100px;">${label}:</td>
            <td style="padding: 10px; border-bottom: 1px solid #eee;">${valueHtml}</td>
        </tr>`;
}

export function buildContactEmail(input: ContactInput): { subject: string; html: string } {
    const name = escapeHtml(input.name);
    const email = escapeHtml(input.email);
    const phone = escapeHtml(input.phone);
    const message = escapeHtml(input.message);

    return {
        subject: `פנייה חדשה מ-${input.name}`,
        html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #cc9933; border-bottom: 2px solid #cc9933; padding-bottom: 10px;">פנייה חדשה מאתר DMA</h2>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    ${row('שם', name)}
                    ${row('אימייל', `<a href="mailto:${email}">${email}</a>`)}
                    ${row('טלפון', `<a href="tel:${phone}" dir="ltr">${phone}</a>`)}
                </table>
                <div style="margin-top: 20px; padding: 15px; background-color: #f5f5f5; border-radius: 5px;">
                    <h3 style="margin-top: 0; color: #333;">הודעה:</h3>
                    <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
                </div>
                <p style="margin-top: 30px; color: #888; font-size: 12px; text-align: center;">הודעה זו נשלחה מטופס יצירת הקשר באתר dma247.net</p>
            </div>`,
    };
}
