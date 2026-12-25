'use client';

import { useEffect, useRef } from 'react';
import { useMotionEnabled } from '@/lib/motion';
import { houseSystems, targetLevels, type SystemId } from './systems';
import styles from './HouseCanvas.module.css';

type Props = {
    active: SystemId | 'all';
    className?: string;
};

type Draw = typeof import('./drawHouse').drawHouse;

const PITCH = 0.42;
const BASE_YAW = -0.55;
const BUILD_SECONDS = 1.8;
/** The moment shown when motion is off: a pose with every system in view. */
const STILL_TIME = 2.3;

/** Everything one canvas needs between frames. */
function createEngine(canvas: HTMLCanvasElement, draw: Draw, getActive: () => Props['active']) {
    const ctx = canvas.getContext('2d');
    let levels = targetLevels(getActive());
    let [time, yaw, build, last, frame] = [0, BASE_YAW, 0, 0, 0];
    let [pointer, drag] = [0, 0];

    const paint = (at: number, built: number) => {
        if (!ctx || canvas.width === 0) return;
        const ratio = canvas.width / canvas.clientWidth;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        draw(ctx, { width: canvas.clientWidth, height: canvas.clientHeight, yaw: yaw + drag, pitch: PITCH, time: at, levels, build: built });
    };

    const tick = (now: number) => {
        const delta = Math.min(0.05, (now - last) / 1000 || 0);
        last = now;
        time += delta;
        build = Math.min(1, build + delta / BUILD_SECONDS);
        const active = getActive();
        const target = targetLevels(active);
        const ease = 1 - Math.exp(-delta * 4);
        houseSystems.forEach(({ id }) => (levels[id] += (target[id] - levels[id]) * ease));
        const step = Math.max(0, houseSystems.findIndex(({ id }) => id === active));
        const goal = BASE_YAW + step * 0.22 + Math.sin(time * 0.18) * 0.35 + pointer * 0.25;
        yaw += (goal - yaw) * (1 - Math.exp(-delta * 1.6));
        paint(time, 1 - (1 - build) ** 2);
        frame = requestAnimationFrame(tick);
    };

    return {
        start() {
            cancelAnimationFrame(frame);
            last = performance.now();
            frame = requestAnimationFrame(tick);
        },
        stop: () => cancelAnimationFrame(frame),
        still() {
            levels = targetLevels(getActive());
            yaw = BASE_YAW;
            paint(STILL_TIME, 1);
        },
        resize() {
            const ratio = Math.min(2, window.devicePixelRatio || 1);
            canvas.width = Math.round(canvas.clientWidth * ratio);
            canvas.height = Math.round(canvas.clientHeight * ratio);
        },
        setPointer: (value: number) => (pointer = value),
        addDrag: (value: number) => (drag += value),
    };
}

/** The transparent house. Loads its drawing code only when it is about to be seen. */
export default function HouseCanvas({ active, className = '' }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const activeRef = useRef(active);
    const stillRef = useRef<(() => void) | null>(null);
    const motion = useMotionEnabled();

    useEffect(() => {
        activeRef.current = active;
        stillRef.current?.();
    }, [active]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const cleanup: (() => void)[] = [];
        let cancelled = false;

        const mount = async () => {
            const { drawHouse } = await import('./drawHouse');
            if (cancelled) return;
            const engine = createEngine(canvas, drawHouse, () => activeRef.current);
            const onMove = (event: PointerEvent) => {
                engine.setPointer((event.clientX / window.innerWidth) * 2 - 1);
                if (event.buttons === 1 && event.pointerType === 'mouse') engine.addDrag(event.movementX * 0.006);
            };
            const resizer = new ResizeObserver(() => {
                engine.resize();
                if (!motion) engine.still();
            });
            resizer.observe(canvas);
            cleanup.push(() => resizer.disconnect(), engine.stop);
            engine.resize();

            if (!motion) {
                stillRef.current = engine.still;
                engine.still();
                cleanup.push(() => (stillRef.current = null));
                return;
            }
            const watcher = new IntersectionObserver(([entry]) => (entry.isIntersecting ? engine.start() : engine.stop()));
            watcher.observe(canvas);
            canvas.addEventListener('pointermove', onMove);
            cleanup.push(() => watcher.disconnect(), () => canvas.removeEventListener('pointermove', onMove));
        };

        const near = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            near.disconnect();
            mount().catch((error) => console.error('House scene failed to load', error));
        }, { rootMargin: '400px' });
        near.observe(canvas);

        return () => {
            cancelled = true;
            near.disconnect();
            cleanup.forEach((run) => run());
        };
    }, [motion]);

    return (
        <canvas
            ref={canvasRef}
            className={`${styles.canvas} ${className}`}
            role="img"
            aria-label="הדמיה של בית שקוף שמסומנות בו מערכות המתח הנמוך"
        />
    );
}
