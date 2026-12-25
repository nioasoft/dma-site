export const GA_ID = 'G-FG84EER9D8';
export const CONSENT_CHANGE_EVENT = 'dma-consent-change';

const STORAGE_KEY = 'dma_consent_v1';
const TTL_MS = 365 * 24 * 60 * 60 * 1000;

export type ConsentStatus = 'accepted' | 'declined' | 'unset';

// Fallback for browsers that block localStorage: the choice lasts for the visit.
let sessionChoice: ConsentStatus = 'unset';

export function parseConsent(raw: string | null, now = Date.now()): ConsentStatus {
    if (!raw) return 'unset';
    try {
        const { status, at } = JSON.parse(raw) as { status?: unknown; at?: unknown };
        if (typeof at !== 'number' || now - at > TTL_MS) return 'unset';
        return status === 'accepted' || status === 'declined' ? status : 'unset';
    } catch {
        return 'unset';
    }
}

export function readConsent(): ConsentStatus {
    try {
        return parseConsent(window.localStorage.getItem(STORAGE_KEY));
    } catch {
        return sessionChoice;
    }
}

function clearAnalyticsCookies() {
    const { hostname } = window.location;
    const domains = ['', `;domain=${hostname}`, `;domain=.${hostname.replace(/^www\./, '')}`];
    for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (!name.startsWith('_ga')) continue;
        for (const domain of domains) {
            document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domain}`;
        }
    }
}

export function saveConsent(status: 'accepted' | 'declined') {
    sessionChoice = status;
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, at: Date.now() }));
    } catch {
        // Storage is blocked; sessionChoice covers this visit.
    }
    // gtag.js checks this flag before every hit, so withdrawal works mid-visit.
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = status !== 'accepted';
    if (status === 'declined') clearAnalyticsCookies();
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
}

export function subscribeToConsent(onChange: () => void): () => void {
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    window.addEventListener('storage', onChange);
    return () => {
        window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
        window.removeEventListener('storage', onChange);
    };
}
