'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { HERO_IMAGE_SIZE, heroCables } from '@/data/heroCables';
import { useMotionEnabled } from '@/lib/motion';
import MotionToggle from './MotionToggle';
import styles from './HeroBackdrop.module.css';

/** The home hero picture, with light running along its cables and a slight pointer parallax. */
export default function HeroBackdrop() {
    const ref = useRef<HTMLDivElement>(null);
    const motion = useMotionEnabled();

    useEffect(() => {
        const node = ref.current;
        const hero = node?.parentElement;
        if (!node || !hero || !motion) return;

        const onMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;
            const box = hero.getBoundingClientRect();
            hero.style.setProperty('--px', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
            hero.style.setProperty('--py', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
        };
        const observer = new IntersectionObserver(([entry]) => {
            node.dataset.offscreen = String(!entry.isIntersecting);
        });

        hero.addEventListener('pointermove', onMove, { passive: true });
        observer.observe(hero);
        return () => {
            hero.removeEventListener('pointermove', onMove);
            hero.style.removeProperty('--px');
            hero.style.removeProperty('--py');
            observer.disconnect();
        };
    }, [motion]);

    const box = `0 0 ${HERO_IMAGE_SIZE} ${HERO_IMAGE_SIZE}`;

    return (
        <div ref={ref} className={styles.backdrop}>
            <div className={styles.scene} aria-hidden="true">
                <Image src="/hero-bg.webp" alt="" fill sizes="100vw" priority className={styles.image} />
                <div className={styles.shade} />
                <svg className={styles.cables} viewBox={box} preserveAspectRatio="xMidYMid slice">
                    {heroCables.map(({ id, path }) => (
                        <g key={id} className={styles[id]}>
                            <path d={path} pathLength={100} className={styles.glow} />
                            <path d={path} pathLength={100} className={styles.core} />
                        </g>
                    ))}
                </svg>
            </div>
            <div className={styles.toggle}>
                <MotionToggle />
            </div>
        </div>
    );
}
