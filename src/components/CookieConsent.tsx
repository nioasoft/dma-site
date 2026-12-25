'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { readConsent, saveConsent, subscribeToConsent } from '@/lib/consent';
import styles from './CookieConsent.module.css';

export const OPEN_PRIVACY_SETTINGS_EVENT = 'dma-open-privacy-settings';

export default function CookieConsent() {
    // Server snapshot counts as answered, so the banner never flashes in SSR HTML.
    const consent = useSyncExternalStore(subscribeToConsent, readConsent, () => 'declined' as const);
    const [reopened, setReopened] = useState(false);

    useEffect(() => {
        const open = () => setReopened(true);
        window.addEventListener(OPEN_PRIVACY_SETTINGS_EVENT, open);
        return () => window.removeEventListener(OPEN_PRIVACY_SETTINGS_EVENT, open);
    }, []);

    if (consent !== 'unset' && !reopened) return null;

    const choose = (status: 'accepted' | 'declined') => {
        saveConsent(status);
        setReopened(false);
    };

    return (
        <section className={`${styles.banner} ${styles.visible}`} aria-label="הגדרות עוגיות ופרטיות">
            <div className={styles.content}>
                <div className={styles.text}>
                    <p>
                        נשמח להשתמש בעוגיות של Google Analytics כדי להבין אילו עמודים באתר עוזרים לכם. הן יופעלו רק אם תסכימו, ואפשר לשנות את הבחירה בכל רגע בתחתית האתר. פרטים ב
                        <Link href="/privacy">מדיניות הפרטיות</Link>.
                    </p>
                </div>
                <div className={styles.buttons}>
                    <button type="button" onClick={() => choose('declined')} className={`${styles.button} ${styles.declineButton}`}>
                        רק הכרחיות
                    </button>
                    <button type="button" onClick={() => choose('accepted')} className={`${styles.button} ${styles.acceptButton}`}>
                        אני מסכים
                    </button>
                </div>
            </div>
        </section>
    );
}
