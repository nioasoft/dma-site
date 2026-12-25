import { describe, expect, it } from 'vitest';
import { parseConsent } from '@/lib/consent';

const now = 1_800_000_000_000;
const stored = (status: string, at: unknown) => JSON.stringify({ status, at });

describe('parseConsent', () => {
    it('returns a stored choice', () => {
        expect(parseConsent(stored('accepted', now - 1000), now)).toBe('accepted');
        expect(parseConsent(stored('declined', now - 1000), now)).toBe('declined');
    });

    it.each([
        ['nothing stored', null],
        ['legacy value', 'accepted'],
        ['unknown status', stored('maybe', now)],
        ['missing timestamp', stored('accepted', undefined)],
        ['choice older than a year', stored('accepted', now - 366 * 864e5)],
        ['null JSON', 'null'],
    ])('asks again for %s', (_label, raw) => {
        expect(parseConsent(raw, now)).toBe('unset');
    });
});
