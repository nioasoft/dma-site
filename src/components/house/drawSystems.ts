import { GOLD, PALE, dot, fill, glowLine, line, liveCable, ring, type Scene } from './brush';
import {
    DOOR, GATE, SCREEN, VISITOR, accessCables, accessPoints, cameraCables, cameras, conduits, dataCables,
    dimensions, intercoms, speakerCables, speakers, type Camera, type Vec3,
} from './geometry';
import type { SystemId } from './systems';

type Draw = (scene: Scene, level: number) => void;

const fraction = (value: number) => value - Math.floor(value);

/** The plan: ground grid, dimension lines, dashed conduits and a level sweeping up the house. */
const drawPlan: Draw = (scene, level) => {
    for (let x = -9; x <= 9; x += 1.5) line(scene, [[x, 0, -6], [x, 0, 7.2]], GOLD, level * 0.14);
    for (let z = -6; z <= 7.2; z += 1.5) line(scene, [[-9.5, 0, z], [9, 0, z]], GOLD, level * 0.14);

    dimensions.forEach(([a, b]) => {
        const tick: Vec3 = a[2] === b[2] && a[1] === b[1] ? [0, 0, 0.4] : [0.4, 0, 0];
        line(scene, [a, b], PALE, level * 0.75);
        [a, b].forEach((end) => {
            line(scene, [[end[0] - tick[0], end[1], end[2] - tick[2]], [end[0] + tick[0], end[1], end[2] + tick[2]]], PALE, level * 0.75);
        });
    });

    scene.ctx.setLineDash([4 * scene.unit, 5 * scene.unit]);
    conduits.forEach((points) => line(scene, points, GOLD, level * 0.55));
    scene.ctx.setLineDash([]);

    const y = (0.5 - Math.cos(scene.time * 0.7) / 2) * 6.3;
    const sheet: Vec3[] = [[-6.6, y, -4.6], [6.8, y, -4.6], [6.8, y, 4], [-6.6, y, 4]];
    fill(scene, sheet, GOLD, level * 0.07);
    glowLine(scene, [...sheet, sheet[0]], level * 0.8);
};

const drawNetwork: Draw = (scene, level) => {
    dataCables.forEach((points, i) => liveCable(scene, points, level, i * 3.1));
    accessPoints.forEach((at, i) => {
        dot(scene, at, level, 2.6);
        for (let wave = 0; wave < 3; wave++) {
            const age = fraction(scene.time * 0.32 + wave / 3 + i * 0.17);
            ring(scene, [at[0], at[1] - age * 0.7, at[2]], 0.3 + age * 3.2, level * (1 - age) * 0.75, 1.2);
        }
    });
};

function drawCamera(scene: Scene, camera: Camera, level: number, index: number) {
    const yaw = camera.yaw + Math.sin(scene.time * 0.55 + index * 1.7) * camera.sweep;
    const reach = camera.at[1] * 0.45 + 2.6;
    const aim = (spread: number, distance: number): Vec3 => [
        camera.at[0] + Math.sin(yaw + spread) * distance,
        0,
        camera.at[2] + Math.cos(yaw + spread) * distance,
    ];
    const ground = [aim(-0.36, reach * 0.35), aim(0.36, reach * 0.35), aim(0.36, reach), aim(-0.36, reach)];
    fill(scene, ground, GOLD, level * 0.14);
    [[camera.at, ground[2], ground[3]], [camera.at, ground[1], ground[2]], [camera.at, ground[0], ground[3]]]
        .forEach((side) => fill(scene, side, GOLD, level * 0.05));
    line(scene, [...ground, ground[0]], GOLD, level * 0.55);
    line(scene, [ground[3], camera.at, ground[2]], GOLD, level * 0.35);
    dot(scene, camera.at, level, 2.8);
}

/** A person in the yard, with the corner marks an analytics camera draws around them. */
function drawVisitor(scene: Scene, level: number) {
    const [x, , z] = VISITOR;
    line(scene, [[x, 0.9, z], [x, 1.45, z]], PALE, level, 3);
    line(scene, [[x - 0.2, 0, z], [x, 0.9, z], [x + 0.2, 0, z]], PALE, level, 2);
    dot(scene, [x, 1.72, z], level * 0.9, 2.6);
    const pulse = 0.62 + Math.sin(scene.time * 4) * 0.06;
    const corner = 0.3;
    [-1, 1].forEach((side) => {
        const edge = x + side * pulse;
        line(scene, [[edge - side * corner, 0, z], [edge, 0, z], [edge, corner, z]], PALE, level);
        line(scene, [[edge - side * corner, 2.1, z], [edge, 2.1, z], [edge, 2.1 - corner, z]], PALE, level);
    });
}

const drawSecurity: Draw = (scene, level) => {
    cameraCables.forEach((points, i) => liveCable(scene, points, level * 0.7, i * 4));
    cameras.forEach((camera, i) => drawCamera(scene, camera, level, i));
    drawVisitor(scene, level);
};

const drawAccess: Draw = (scene, level) => {
    accessCables.forEach((points, i) => liveCable(scene, points, level, i * 5));
    glowLine(scene, [...DOOR, DOOR[0]], level, 1.8);
    fill(scene, DOOR, GOLD, level * 0.12);
    const scan = 0.1 + fraction(scene.time * 0.4) * 2.2;
    line(scene, [[DOOR[0][0], scan, 3.42], [DOOR[1][0], scan, 3.42]], PALE, level, 2);

    // The gate slides open, waits, and closes.
    const open = Math.min(1, Math.max(0, 0.5 + Math.sin(scene.time * 0.6) * 0.9)) * 3;
    const [from, to] = [GATE.x[0] + open, GATE.x[1] + open];
    glowLine(scene, [[from, 0.1, GATE.z], [to, 0.1, GATE.z], [to, GATE.height, GATE.z], [from, GATE.height, GATE.z], [from, 0.1, GATE.z]], level);
    for (let x = from + 0.4; x < to; x += 0.4) line(scene, [[x, 0.1, GATE.z], [x, GATE.height, GATE.z]], GOLD, level * 0.6);

    intercoms.forEach((at) => {
        dot(scene, at, level, 2.8);
        line(scene, [[at[0] - 0.15, at[1] - 0.3, at[2]], [at[0] + 0.15, at[1] - 0.3, at[2]], [at[0] + 0.15, at[1] + 0.3, at[2]], [at[0] - 0.15, at[1] + 0.3, at[2]], [at[0] - 0.15, at[1] - 0.3, at[2]]], PALE, level);
    });
};

const drawAudio: Draw = (scene, level) => {
    speakerCables.forEach((points, i) => liveCable(scene, points, level * 0.7, i * 2.7));
    speakers.forEach(({ at, drop }, i) => {
        dot(scene, at, level, 2.4);
        ring(scene, at, 0.28, level, 1.4);
        for (let wave = 0; wave < 4; wave++) {
            const age = fraction(scene.time * 0.45 + wave / 4 + i * 0.21);
            ring(scene, [at[0], at[1] - age * drop, at[2]], 0.28 + age * 0.95, level * (1 - age) * 0.8, 1.2);
        }
    });

    glowLine(scene, [...SCREEN, SCREEN[0]], level, 1.4);
    fill(scene, SCREEN, GOLD, level * 0.1);
    for (let bar = 0; bar < 9; bar++) {
        const z = 0.45 + bar * 0.275;
        const height = 0.15 + Math.abs(Math.sin(scene.time * 2.1 + bar * 1.3) * Math.sin(scene.time * 1.3 + bar)) * 0.9;
        line(scene, [[-0.66, 1.05, z], [-0.66, 1.05 + height, z]], PALE, level * 0.8, 2);
    }
};

const domePoint = (angle: number, lift: number): Vec3 => [
    Math.cos(angle) * Math.cos(lift) * 11,
    Math.sin(lift) * 8.6,
    0.4 + Math.sin(angle) * Math.cos(lift) * 9.4,
];

/** A dome around the plot. Lights that hit it from outside flare and go no further. */
const drawCyber: Draw = (scene, level) => {
    const turn = scene.time * 0.05;
    const arc = (steps: number, at: (t: number) => Vec3) => Array.from({ length: steps + 1 }, (_, i) => at(i / steps));
    for (let i = 0; i < 12; i++) {
        const angle = turn + (i / 12) * Math.PI * 2;
        line(scene, arc(12, (t) => domePoint(angle, (t * Math.PI) / 2)), GOLD, level * 0.28);
    }
    for (let i = 0; i < 5; i++) {
        const lift = (i / 5) * (Math.PI / 2);
        line(scene, arc(40, (t) => domePoint(t * Math.PI * 2, lift)), GOLD, level * (i === 0 ? 0.75 : 0.28), i === 0 ? 1.5 : 1);
    }
    for (let i = 0; i < 4; i++) {
        const clock = scene.time * 0.35 + i / 4;
        const seed = Math.floor(clock) * 2.4 + i * 1.7;
        const age = fraction(clock);
        const hit = domePoint(seed, 0.35 + fraction(seed * 1.3) * 0.7);
        const away = 1 + Math.max(0, 0.5 - age) * 0.9;
        if (age < 0.5) line(scene, [[hit[0] * (away + 0.08), hit[1] * (away + 0.08), hit[2] * (away + 0.08)], [hit[0] * away, hit[1] * away, hit[2] * away]], PALE, level * age * 2, 2);
        else dot(scene, hit, level * (1 - age) * 2, 3 + (age - 0.5) * 10);
    }
};

export const drawSystem: Record<SystemId, Draw> = {
    consulting: drawPlan,
    networking: drawNetwork,
    security: drawSecurity,
    accessControl: drawAccess,
    audioVideo: drawAudio,
    cyber: drawCyber,
};
