'use client';

import { useEffect } from 'react';
import { setMotionEnabled, useDevicePrefersReduced, useMotionEnabled } from '@/lib/motion';
import styles from './MotionToggle.module.css';

/** Stops every moving element on the site (WCAG 2.2.2) and remembers the choice. */
export default function MotionToggle() {
    const enabled = useMotionEnabled();
    const deviceReduced = useDevicePrefersReduced();

    useEffect(() => {
        document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    }, [enabled]);

    if (deviceReduced) return null;

    return (
        <button type="button" className={styles.toggle} onClick={() => setMotionEnabled(!enabled)}>
            <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true" fill="currentColor">
                {enabled ? <path d="M2 1h3v10H2zM7 1h3v10H7z" /> : <path d="M2 1l9 5-9 5z" />}
            </svg>
            {enabled ? 'עצירת תנועה' : 'הפעלת תנועה'}
        </button>
    );
}
