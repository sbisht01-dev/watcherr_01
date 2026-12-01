// Deterministic torn-paper path generation. Runs on the server at render time,
// so every edge is unique-looking but identical between builds (no hydration drift).

type Point = [number, number];

function mulberry32(seed: number) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const r1 = (n: number) => Math.round(n * 10) / 10;

const toMask = (viewBox: string, d: string) =>
    `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${viewBox}' preserveAspectRatio='none'><path d='${d}'/></svg>`
    )}")`;

/** A jagged line across a strip: returns the outer (pulp rim) and inner (coloured) lines. */
function tearLine(seed: number, w: number, h: number, steps: number) {
    const rand = mulberry32(seed);
    const outer: Point[] = [];
    const inner: Point[] = [];
    let y = h * 0.5;
    let rim = 3;
    for (let i = 0; i <= steps; i++) {
        const x = i === 0 ? 0 : i === steps ? w : (i / steps) * w + (rand() - 0.5) * (w / steps) * 0.9;
        y += (rand() - 0.5) * h * 0.3; // slow wander
        y += (h * 0.5 - y) * 0.2; // pull back toward the middle
        const jag = (rand() - 0.5) * h * 0.24 + (rand() < 0.07 ? (rand() - 0.5) * h * 0.45 : 0);
        const yo = clamp(y + jag, h * 0.06, h * 0.8);
        rim = clamp(rim + (rand() - 0.5) * 2.6, 1.2, 7);
        outer.push([Math.round(x), r1(yo)]);
        inner.push([Math.round(x), r1(Math.min(h, yo + rim))]);
    }
    return { outer, inner };
}

/** CSS mask values for a torn edge strip. `top` = sheet is below the tear. */
export function tornEdgeMasks(seed: number, side: "top" | "bottom") {
    const w = 1440;
    const h = 40;
    const { outer, inner } = tearLine(seed, w, h, 76);
    const path = (pts: Point[]) =>
        side === "top"
            ? `M0 ${h}L${pts.map(([x, y]) => `${x} ${y}`).join("L")}L${w} ${h}Z`
            : `M0 0L${pts.map(([x, y]) => `${x} ${r1(h - y)}`).join("L")}L${w} 0Z`;
    return { rim: toMask(`0 0 ${w} ${h}`, path(outer)), fill: toMask(`0 0 ${w} ${h}`, path(inner)) };
}

/** CSS mask for a scrap torn on all four sides. */
export function scrapMask(seed: number, jag = 7) {
    const rand = mulberry32(seed);
    const w = 400;
    const h = 300;
    const pts: Point[] = [];
    const edge = (from: Point, to: Point, steps: number, nx: number, ny: number) => {
        let drift = 0;
        for (let i = 0; i < steps; i++) {
            const t = i / steps;
            drift = clamp(drift + (rand() - 0.5) * jag * 0.7, 0, jag);
            const spike = rand() < 0.1 ? rand() * jag * 0.6 : 0;
            const off = drift + spike;
            pts.push([
                Math.round(from[0] + (to[0] - from[0]) * t + nx * off),
                Math.round(from[1] + (to[1] - from[1]) * t + ny * off),
            ]);
        }
    };
    edge([0, 0], [w, 0], 34, 0, 1);
    edge([w, 0], [w, h], 26, -1, 0);
    edge([w, h], [0, h], 34, 0, -1);
    edge([0, h], [0, 0], 26, 1, 0);
    const d = `M${pts.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
    return toMask(`0 0 ${w} ${h}`, d);
}
