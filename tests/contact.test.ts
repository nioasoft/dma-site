import { beforeEach, describe, expect, it, vi } from 'vitest';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));

const valid = { name: 'דנה כהן', email: 'dana@example.com', phone: '050-1234567', message: 'אשמח לייעוץ לבית בבנייה', website: '' };

async function post(body: unknown, ip = '1.1.1.1') {
    const { POST } = await import('@/app/api/contact/route');
    return POST(new Request('http://localhost/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
        body: typeof body === 'string' ? body : JSON.stringify(body),
    }) as never);
}

describe('POST /api/contact', () => {
    beforeEach(() => {
        vi.resetModules();
        vi.stubEnv('RESEND_API_KEY', 'test-key');
        send.mockReset().mockResolvedValue({ error: null });
    });

    it('sends a valid enquiry', async () => {
        const res = await post(valid);
        expect(res.status).toBe(200);
        expect(send).toHaveBeenCalledOnce();
        expect(send.mock.calls[0][0].replyTo).toBe('dana@example.com');
    });

    it('escapes HTML in every field that reaches the email', async () => {
        await post({ ...valid, name: '<img src=x>', message: '<a href="https://evil.example">לחץ</a>' });
        const { html } = send.mock.calls[0][0];
        expect(html).not.toContain('<img');
        expect(html).not.toContain('<a href="https://evil.example"');
        expect(html).toContain('&lt;img src=x&gt;');
    });

    it('strips line breaks from the subject', async () => {
        await post({ ...valid, name: 'דנה\r\nBcc: x@example.com' });
        expect(send.mock.calls[0]?.[0].subject ?? '').not.toMatch(/[\r\n]/);
    });

    it.each([
        ['missing message', { ...valid, message: ' ' }],
        ['bad email', { ...valid, email: 'nope' }],
        ['bad phone', { ...valid, phone: 'javascript:alert(1)' }],
        ['oversized message', { ...valid, message: 'א'.repeat(5001) }],
        ['non-string field', { ...valid, name: { a: 1 } }],
        ['malformed JSON', '{oops'],
        ['null body', 'null'],
    ])('rejects %s with 400 and sends nothing', async (_label, body) => {
        const res = await post(body);
        expect(res.status).toBe(400);
        expect((await res.json()).error).toMatch(/[א-ת]/);
        expect(send).not.toHaveBeenCalled();
    });

    it.each(['0501234567', '+972 50-123-4567', '08-6234567', '*2700'])('accepts phone %s', async (phone) => {
        expect((await post({ ...valid, phone })).status).toBe(200);
    });

    it('pretends success for a filled honeypot without sending', async () => {
        const res = await post({ ...valid, website: 'https://spam.example' });
        expect(res.status).toBe(200);
        expect(send).not.toHaveBeenCalled();
    });

    it('limits one IP to 5 requests per window without affecting others', async () => {
        for (let i = 0; i < 5; i += 1) expect((await post(valid, '2.2.2.2')).status).toBe(200);
        expect((await post(valid, '2.2.2.2')).status).toBe(429);
        expect((await post(valid, '3.3.3.3')).status).toBe(200);
    });

    it('does not leak provider errors', async () => {
        send.mockResolvedValue({ error: { message: 'secret provider detail' } });
        const res = await post(valid);
        expect(res.status).toBe(502);
        expect(JSON.stringify(await res.json())).not.toContain('secret');
    });
});
