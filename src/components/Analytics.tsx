'use client';

import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { GA_ID, readConsent, subscribeToConsent } from '@/lib/consent';

/** Loads Google Analytics only after the visitor agrees. */
export default function Analytics() {
    const consent = useSyncExternalStore(subscribeToConsent, readConsent, () => 'unset' as const);
    if (consent !== 'accepted') return null;

    return (
        <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
        </>
    );
}
