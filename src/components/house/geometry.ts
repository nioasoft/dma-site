/** The house, in metres. x: right, y: up, z: towards the street. Origin: centre of the plot. */
export type Vec3 = readonly [number, number, number];
export type Line = { points: Vec3[]; weight: number };

type Box = { x: [number, number]; y: [number, number]; z: [number, number] };

const GROUND: Box = { x: [-6, 5], y: [0, 3], z: [-4, 3.4] };
const UPPER: Box = { x: [-2.5, 6.2], y: [3.25, 6.1], z: [-4, 2.2] };
const SAFE_ROOM: Box = { x: [2.6, 5], y: [0, 3], z: [-4, -1.2] };
const CABINET: Box = { x: [0.7, 1.5], y: [0, 2.1], z: [-3.9, -3.3] };

function corners({ x, z }: Box, y: number): Vec3[] {
    return [[x[0], y, z[0]], [x[1], y, z[0]], [x[1], y, z[1]], [x[0], y, z[1]]];
}

function loop(points: Vec3[], weight: number): Line {
    return { points: [...points, points[0]], weight };
}

function boxLines(box: Box, weight: number): Line[] {
    const low = corners(box, box.y[0]);
    const high = corners(box, box.y[1]);
    return [loop(low, weight), loop(high, weight), ...low.map((p, i) => ({ points: [p, high[i]], weight }))];
}

function boxFaces(box: Box): Vec3[][] {
    const low = corners(box, box.y[0]);
    const high = corners(box, box.y[1]);
    return low.map((p, i) => [p, low[(i + 1) % 4], high[(i + 1) % 4], high[i]]);
}

/** A rectangle on a wall that faces the street (constant z) or the side (constant x). */
function pane(axis: 'x' | 'z', at: number, across: [number, number], y: [number, number]): Vec3[] {
    const p = (a: number, h: number): Vec3 => (axis === 'z' ? [a, h, at] : [at, h, a]);
    return [p(across[0], y[0]), p(across[1], y[0]), p(across[1], y[1]), p(across[0], y[1])];
}

const roof = (box: Box, over: number, thick: number): Box => ({
    x: [box.x[0] - over, box.x[1] + over],
    y: [box.y[1], box.y[1] + thick],
    z: [box.z[0] - over, box.z[1] + over],
});

const windows = [
    pane('z', 3.4, [-5.4, -1.4], [0.2, 2.6]),
    pane('z', 3.4, [2.7, 4.5], [0.9, 2.5]),
    pane('z', 2.2, [-1.8, 1.6], [3.7, 5.7]),
    pane('z', 2.2, [2.4, 5.6], [3.7, 5.7]),
    pane('x', -6, [-2.8, 1.8], [0.8, 2.5]),
    pane('x', 6.2, [-2.8, 0.8], [4, 5.6]),
];

const stairs: Line = {
    weight: 0.35,
    points: Array.from({ length: 17 }, (_, i): Vec3 => [-0.2 + Math.ceil(i / 2) * 0.3, Math.floor(i / 2) * 0.4, -2.2]),
};

export const DOOR = pane('z', 3.4, [0.2, 1.5], [0, 2.4]);
export const GATE = { x: [1, 4.4] as const, z: 7.2, height: 1.5 };

const plot: Box = { x: [-9.5, 9], y: [0, 0], z: [-6, 7.2] };
const fence: Line[] = [0.75, 1.5].map((y) => ({
    weight: 0.3,
    points: [[GATE.x[0], y, 7.2], [-9.5, y, 7.2], [-9.5, y, -6], [9, y, -6], [9, y, 7.2], [GATE.x[1], y, 7.2]],
}));

export const structure: Line[] = [
    loop(corners(plot, 0), 0.4),
    ...fence,
    ...boxLines(GROUND, 1),
    ...boxLines(UPPER, 1),
    ...boxLines(roof(GROUND, 0.25, 0.22), 0.6),
    ...boxLines(roof(UPPER, 0.35, 0.22), 0.6),
    ...boxLines(SAFE_ROOM, 0.5),
    ...windows.map((points) => loop(points, 0.45)),
    loop(DOOR, 0.7),
    loop([[-6.4, 0, 4.6], [-1.6, 0, 4.6], [-1.6, 0, 6.5], [-6.4, 0, 6.5]], 0.5),
    { points: [[-0.6, 0, 3.4], [-0.6, 3, 3.4], [-0.6, 3, -4], [-0.6, 0, -4], [-0.6, 0, 3.4]], weight: 0.3 },
    { points: [[2.1, 3.25, 2.2], [2.1, 6.1, 2.2], [2.1, 6.1, -4], [2.1, 3.25, -4], [2.1, 3.25, 2.2]], weight: 0.3 },
    stairs,
];

export const faces: Vec3[][] = [...boxFaces(GROUND), ...boxFaces(UPPER), corners(UPPER, 6.1)];

export const cabinet: Line[] = [
    ...boxLines(CABINET, 1),
    ...[0.5, 1, 1.5].map((y) => loop(corners(CABINET, y), 0.6)),
];

const TOP: Vec3 = [1.1, 2.1, -3.6];
const CEILING: Vec3 = [1.1, 2.85, -3.6];
const RISER: Vec3 = [1.1, 5.95, -3.6];

const route = (...points: Vec3[]): Vec3[] => [TOP, CEILING, ...points];

export const accessPoints: Vec3[] = [[-3.4, 2.85, -0.4], [3.8, 2.85, -2.4], [2.6, 5.95, -0.6], [-6.2, 2.7, 4]];

export const dataCables: Vec3[][] = [
    route([-3.4, 2.85, -3.6], accessPoints[0]),
    route([3.8, 2.85, -3.6], accessPoints[1]),
    route(RISER, [2.6, 5.95, -3.6], accessPoints[2]),
    route([-5.8, 2.85, -3.6], [-5.8, 2.85, 3.3], accessPoints[3]),
    route([1.1, 0.4, -3.8], [-5.6, 0.4, -3.8]),
    route(RISER, [5.8, 5.95, -3.6], [5.8, 3.7, -3.6]),
];

export type Camera = { at: Vec3; yaw: number; sweep: number };

/** yaw 0 looks at the street, positive turns to the right (+x). */
export const cameras: Camera[] = [
    { at: [-6.1, 2.9, 3.5], yaw: -0.5, sweep: 0.3 },
    { at: [6.4, 5.9, 2.4], yaw: 0.5, sweep: 0.35 },
    { at: [-6.1, 2.9, -4.1], yaw: -2.4, sweep: 0.3 },
    { at: [6.4, 5.9, -4.1], yaw: 2.4, sweep: 0.3 },
];

export const cameraCables: Vec3[][] = [
    route([-6, 2.85, -3.6], [-6, 2.85, 3.4], cameras[0].at),
    route(RISER, [6.1, 5.95, -3.6], [6.1, 5.95, 2.2], cameras[1].at),
    route([-6, 2.85, -3.6], cameras[2].at),
    route(RISER, [6.1, 5.95, -3.6], cameras[3].at),
];

export const VISITOR: Vec3 = [-7.6, 0, 6];

export const intercoms: Vec3[] = [[1.85, 1.4, 3.45], [0.7, 1.3, 7.2]];

export const accessCables: Vec3[][] = [
    [[1.1, 0, -3.6], [1.1, -0.35, -3.6], [1.85, -0.35, -3.6], [1.85, -0.35, 3.45], intercoms[0]],
    [[1.1, -0.35, -3.6], [1.85, -0.35, -3.6], [1.85, -0.35, 6.4], [0.7, -0.35, 7.2], intercoms[1]],
];

export const speakers: { at: Vec3; drop: number }[] = [
    { at: [-4.6, 2.95, 1.9], drop: 2.2 },
    { at: [-2.2, 2.95, 1.9], drop: 2.2 },
    { at: [-0.2, 6, 0.4], drop: 2 },
    { at: [4.2, 6, 0.4], drop: 2 },
    { at: [-7.4, 2.2, 4.4], drop: 1.8 },
];

export const speakerCables: Vec3[][] = [
    route([-4.6, 2.85, -3.6], speakers[0].at),
    route([-2.2, 2.85, -3.6], speakers[1].at),
    route(RISER, [-0.2, 5.95, -3.6], speakers[2].at),
    route(RISER, [4.2, 5.95, -3.6], speakers[3].at),
    route([-5.9, 2.85, -3.6], [-5.9, 2.85, 3.4], speakers[4].at),
];

/** Living-room screen, on the partition wall. */
export const SCREEN = pane('x', -0.65, [0.2, 2.9], [0.9, 2.3]);

export const conduits: Vec3[][] = [...dataCables, ...cameraCables, ...speakerCables, ...accessCables];

export const dimensions: [Vec3, Vec3][] = [
    [[-6, 0, 8.4], [5, 0, 8.4]],
    [[-10.6, 0, -4], [-10.6, 0, 3.4]],
    [[-7, 0, -4.6], [-7, 3, -4.6]],
];
