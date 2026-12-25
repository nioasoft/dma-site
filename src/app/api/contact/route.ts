import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { buildContactEmail } from '@/lib/contactEmail';
import { isRateLimited } from '@/lib/rateLimit';
import { contactSchema } from '@/schemas/contact';

const resend = process.env.RESEND_API_KEY
    ? new Resend(process.env.RESEND_API_KEY)
    : null;

const SEND_FAILED = 'שגיאה בשליחת ההודעה. אפשר לנסות שוב או לפנות אלינו בוואטסאפ.';

function fail(error: string, status: number) {
    return NextResponse.json({ error }, { status });
}

function success() {
    return NextResponse.json({ success: true, message: 'ההודעה נשלחה בהצלחה!' });
}

/** Logs carry the outcome and a request id only, never the visitor's details. */
function logOutcome(requestId: string, outcome: string, detail?: unknown) {
    const entry = JSON.stringify({ event: 'contact_form', requestId, outcome });
    if (detail === undefined) console.info(entry);
    else console.error(entry, detail);
}

export async function POST(request: NextRequest) {
    const requestId = crypto.randomUUID();
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

    if (isRateLimited(ip)) {
        logOutcome(requestId, 'rate_limited');
        return fail('נשלחו יותר מדי פניות. נסו שוב בעוד כמה דקות.', 429);
    }

    const body: unknown = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
        logOutcome(requestId, 'invalid');
        const isObject = typeof body === 'object' && body !== null;
        return fail(isObject ? parsed.error.issues[0].message : 'הפנייה לא תקינה', 400);
    }

    if (parsed.data.website) {
        logOutcome(requestId, 'honeypot');
        return success();
    }

    if (!resend) {
        logOutcome(requestId, 'not_configured', 'RESEND_API_KEY is missing');
        return fail('שירות המייל לא זמין כרגע. אפשר לפנות אלינו בוואטסאפ.', 503);
    }

    try {
        const { error } = await resend.emails.send({
            from: 'DMA Contact Form <moshe@dma247.net>',
            to: ['moshe@dma247.net'],
            replyTo: parsed.data.email,
            ...buildContactEmail(parsed.data),
        });
        if (error) {
            logOutcome(requestId, 'provider_error', error);
            return fail(SEND_FAILED, 502);
        }
    } catch (error) {
        logOutcome(requestId, 'exception', error);
        return fail(SEND_FAILED, 502);
    }

    logOutcome(requestId, 'sent');
    return success();
}
