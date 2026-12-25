import { GOLD, STEEL, dot, fill, glowLine, line, type Scene } from './brush';
import { createProjector, pathLength, slicePath, type View } from './camera';
import { drawSystem } from './drawSystems';
import { cabinet, faces, structure } from './geometry';
import { houseSystems, type Levels } from './systems';

export type Frame = View & {
    time: number;
    levels: Levels;
    /** 0 to 1: how much of the house has been drawn on its first appearance. */
    build: number;
};

const structureLengths = structure.map(({ points }) => pathLength(points));

function drawStructure(scene: Scene, build: number) {
    faces.forEach((face) => fill(scene, face, STEEL, 0.035 * build));
    structure.forEach(({ points, weight }, i) => {
        // Later lines start later, so the house rises from the ground up.
        const own = Math.min(1, Math.max(0, build * 2 - i / structure.length));
        const visible = own >= 1 ? points : slicePath(points, 0, structureLengths[i] * own);
        if (visible.length > 1) line(scene, visible, STEEL, 0.75 * weight, weight >= 1 ? 1.3 : 1);
    });
}

export function drawHouse(ctx: CanvasRenderingContext2D, frame: Frame) {
    const unit = Math.min(1.6, Math.max(0.75, Math.min(frame.width / 700, frame.height / 460)));
    const scene: Scene = { ctx, project: createProjector(frame), time: frame.time, unit };

    ctx.clearRect(0, 0, frame.width, frame.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'source-over';
    drawStructure(scene, frame.build);

    ctx.globalCompositeOperation = 'lighter';
    cabinet.forEach(({ points, weight }) => glowLine(scene, points, frame.build * weight * 0.8, 1));
    dot(scene, [1.1, 1.3, -3.3], frame.build * (0.6 + Math.sin(frame.time * 3) * 0.2), 2);
    line(scene, [[0.7, 1.3, -3.29], [1.5, 1.3, -3.29]], GOLD, frame.build * 0.6);

    houseSystems.forEach(({ id }) => {
        const level = frame.levels[id] * frame.build;
        if (level > 0.01) drawSystem[id](scene, level);
    });
}
