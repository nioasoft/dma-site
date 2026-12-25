'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import MotionToggle from '../MotionToggle';
import { useMotionEnabled } from '@/lib/motion';
import HouseCanvas from './HouseCanvas';
import { houseSystems, systemAtProgress } from './systems';
import styles from './HouseTour.module.css';

/** Home page section: the house stays in place while scrolling lights up one system after another. */
export default function HouseTour() {
    const trackRef = useRef<HTMLElement>(null);
    const [scrolled, setScrolled] = useState(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const motion = useMotionEnabled();

    useEffect(() => {
        const track = trackRef.current;
        if (!track || !motion) return;
        let frame = 0;
        const update = () => {
            const { top, height } = track.getBoundingClientRect();
            setScrolled(systemAtProgress(-top / Math.max(1, height - window.innerHeight)));
        };
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [motion]);

    const current = hovered ?? (motion ? scrolled : null);

    return (
        <section ref={trackRef} id="house" className={styles.track} data-house-tour>
            <div className={styles.stage}>
                <div className={styles.intro}>
                    <h2 className={styles.title}>מה מסתתר בתוך הקירות</h2>
                    <p className={styles.lead}>שש מערכות על תשתית אחת. בוחרים מערכת, או פשוט גוללים, והבית נדלק.</p>
                </div>

                <ol className={styles.list} onPointerLeave={() => setHovered(null)}>
                    {houseSystems.map((system, index) => (
                        <li key={system.id} className={styles.item} data-active={index === current} data-passed={current !== null && index < current}>
                            <Link
                                href={system.href}
                                className={styles.link}
                                onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(index)}
                                onFocus={() => setHovered(index)}
                                onBlur={() => setHovered(null)}
                            >
                                <h3 className={styles.name}>{system.title}</h3>
                                <span className={styles.more}>
                                    <span className={styles.note}>{system.note}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ol>

                <div className={styles.view}>
                    <HouseCanvas active={current === null ? 'all' : houseSystems[current].id} />
                    <div className={styles.toggle}>
                        <MotionToggle />
                    </div>
                </div>
            </div>
        </section>
    );
}
