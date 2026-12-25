import type { Vec3 } from './geometry';

export type View = { width: number; height: number; yaw: number; pitch: number };

/** Screen x, screen y, and distance from the middle of the house (negative is nearer). */
export type Projected = [number, number, number];
export type Projector = (point: Vec3) => Projected;

const CENTRE_Y = 2.3;
const DISTANCE = 30;
/** Metres that must fit in the canvas at any rotation. */
const SPAN = { width: 25.5, height: 16.8 };
/** The plot in front of the house needs more room than the roof, so the middle sits above centre. */
const HORIZON = 0.37;

export function createProjector({ width, height, yaw, pitch }: View): Projector {
    const scale = Math.min(width / SPAN.width, height / SPAN.height);
    const [sinYaw, cosYaw, sinPitch, cosPitch] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];

    return ([x, y, z]) => {
        const up = y - CENTRE_Y;
        const side = x * cosYaw - z * sinYaw;
        const front = x * sinYaw + z * cosYaw;
        const depth = -(front * cosPitch + up * sinPitch);
        const rise = up * cosPitch - front * sinPitch;
        const zoom = (scale * DISTANCE) / (DISTANCE + depth);
        return [width / 2 + side * zoom, height * HORIZON - rise * zoom, depth];
    };
}

/** 1 for the nearest parts, fading to 0.35 for the farthest. */
export function depthFade(depth: number): number {
    return Math.min(1, Math.max(0.35, 0.72 - depth / 28));
}

/** Points of a polyline between two distances along it, for light that travels a cable. */
export function slicePath(points: Vec3[], from: number, to: number): Vec3[] {
    const result: Vec3[] = [];
    let walked = 0;
    for (let i = 1; i < points.length; i++) {
        const [a, b] = [points[i - 1], points[i]];
        const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        const start = Math.max(from, walked);
        const end = Math.min(to, walked + length);
        if (start < end && length > 0) {
            const at = (distance: number): Vec3 => {
                const t = (distance - walked) / length;
                return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
            };
            if (result.length === 0) result.push(at(start));
            result.push(at(end));
        }
        walked += length;
    }
    return result;
}

export function pathLength(points: Vec3[]): number {
    return points.slice(1).reduce((sum, b, i) => {
        const a = points[i];
        return sum + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    }, 0);
}
