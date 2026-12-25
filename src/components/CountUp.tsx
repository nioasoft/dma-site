'use client';

import { useEffect, useRef, useState } from 'react';
import { useMotionEnabled } from '@/lib/motion';

const DURATION = 1400;

/** Counts up to a figure such as "500+" when it scrolls into view. The HTML always holds the real figure. */
export default function CountUp({ value }: { value: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [shown, setShown] = useState(value);
    const motion = useMotionEnabled();

    useEffect(() => {
        const node = ref.current;
        const target = parseInt(value, 10);
        if (!node || !motion || Number.isNaN(target)) return;
        const suffix = value.slice(String(target).length);
        let frame = 0;

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const tick = (now: number) => {
                const t = Math.min(1, (now - start) / DURATION);
                setShown(t < 1 ? `${Math.round(target * (1 - (1 - t) ** 3))}${suffix}` : value);
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.6 });
        observer.observe(node);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value, motion]);

    return (
        <span ref={ref}>
            <span aria-hidden="true">{shown}</span>
            <span className="visually-hidden">{value}</span>
        </span>
    );
}
