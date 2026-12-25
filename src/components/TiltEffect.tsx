'use client';

import { useEffect } from 'react';
import { useMotionEnabled } from '@/lib/motion';

const MAX_TILT = 5;

/** Leans every [data-tilt] card towards the mouse and moves a light across it. Styles: globals.css. */
export default function TiltEffect() {
    const motion = useMotionEnabled();

    useEffect(() => {
        if (!motion || !window.matchMedia('(hover: hover)').matches) return;
        const onMove = (event: PointerEvent) => {
            const card = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-tilt]') : null;
            if (!card) return;
            const box = card.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width;
            const y = (event.clientY - box.top) / box.height;
            card.style.setProperty('--light-x', `${(x * 100).toFixed(1)}%`);
            card.style.setProperty('--light-y', `${(y * 100).toFixed(1)}%`);
            card.style.setProperty('--tilt-x', `${((0.5 - y) * MAX_TILT).toFixed(2)}deg`);
            card.style.setProperty('--tilt-y', `${((x - 0.5) * MAX_TILT).toFixed(2)}deg`);
        };
        document.addEventListener('pointermove', onMove, { passive: true });
        return () => document.removeEventListener('pointermove', onMove);
    }, [motion]);

    return null;
}
