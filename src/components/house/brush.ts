import { depthFade, pathLength, slicePath, type Projector } from './camera';
import type { Vec3 } from './geometry';

export const GOLD = '224, 172, 70';
export const PALE = '255, 231, 178';
export const STEEL = '150, 170, 190';

/** What every drawing function gets: the canvas, the camera, the clock and the line scale. */
export type Scene = { ctx: CanvasRenderingContext2D; project: Projector; time: number; unit: number };

export function line({ ctx, project, unit }: Scene, points: Vec3[], color: string, alpha: number, width = 1) {
    const screen = points.map(project);
    ctx.lineWidth = width * unit;
    for (let i = 1; i < screen.length; i++) {
        const [a, b] = [screen[i - 1], screen[i]];
        ctx.strokeStyle = `rgba(${color}, ${alpha * depthFade((a[2] + b[2]) / 2)})`;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
    }
}

export function glowLine(scene: Scene, points: Vec3[], alpha: number, width = 1.3) {
    line(scene, points, GOLD, alpha * 0.16, width * 5);
    line(scene, points, GOLD, alpha * 0.85, width);
}

export function fill({ ctx, project }: Scene, points: Vec3[], color: string, alpha: number) {
    ctx.fillStyle = `rgba(${color}, ${alpha})`;
    ctx.beginPath();
    points.map(project).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
}

export function dot({ ctx, project, unit }: Scene, at: Vec3, alpha: number, radius = 2.4) {
    const [x, y] = project(at);
    const glow = radius * 5 * unit;
    const halo = ctx.createRadialGradient(x, y, 0, x, y, glow);
    halo.addColorStop(0, `rgba(${GOLD}, ${alpha * 0.55})`);
    halo.addColorStop(1, `rgba(${GOLD}, 0)`);
    ctx.fillStyle = halo;
    ctx.fillRect(x - glow, y - glow, glow * 2, glow * 2);
    ctx.fillStyle = `rgba(${PALE}, ${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, radius * unit, 0, Math.PI * 2);
    ctx.fill();
}

/** A horizontal circle in the world, which the camera turns into an ellipse. */
export function ring(scene: Scene, centre: Vec3, radius: number, alpha: number, width = 1) {
    const steps = 36;
    const points = Array.from({ length: steps + 1 }, (_, i): Vec3 => {
        const angle = (i / steps) * Math.PI * 2;
        return [centre[0] + Math.cos(angle) * radius, centre[1], centre[2] + Math.sin(angle) * radius];
    });
    line(scene, points, GOLD, alpha, width);
}

/** A cable with light travelling from the cabinet to its end. */
export function liveCable(scene: Scene, points: Vec3[], alpha: number, offset: number) {
    glowLine(scene, points, alpha * 0.7, 1.1);
    const length = pathLength(points);
    const head = ((scene.time * 3.4 + offset) % (length + 4)) - 0.5;
    const trail = slicePath(points, head - 1.8, head);
    if (trail.length < 2) return;
    line(scene, trail, PALE, alpha, 2.2);
    dot(scene, trail[trail.length - 1], alpha, 1.8);
}
