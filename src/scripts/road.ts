// Geometry of the road in the hero scene.
// Used twice: at build time (to draw a static picture into the HTML, which
// works without JavaScript) and in the browser (to animate it).
//
// The road is one cubic Bézier curve in a 600 × 420 drawing. Positions are
// described like in driving: `s` = distance along the lane centre,
// `d` = sideways offset (positive = left of the centre line).

export const VIEW = { w: 600, h: 420 };
export const LANE = 46; // lane width in drawing units

type Pt = { x: number; y: number };

const P = [
  { x: 70, y: 470 },
  { x: 150, y: 250 },
  { x: 330, y: 160 },
  { x: 680, y: 95 },
];

function bezier(t: number): Pt {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
  return {
    x: a * P[0].x + b * P[1].x + c * P[2].x + e * P[3].x,
    y: a * P[0].y + b * P[1].y + c * P[2].y + e * P[3].y,
  };
}

// Arc-length table, so that `s` means real distance along the road.
const N = 600;
const table: { s: number; p: Pt }[] = [];
{
  let s = 0;
  let prev = bezier(0);
  for (let i = 0; i <= N; i++) {
    const p = bezier(i / N);
    s += Math.hypot(p.x - prev.x, p.y - prev.y);
    table.push({ s, p });
    prev = p;
  }
}
export const ROAD_LENGTH = table[table.length - 1].s;

function centreAt(s: number): Pt {
  const clamped = Math.max(0, Math.min(ROAD_LENGTH, s));
  let lo = 0, hi = table.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (table[mid].s < clamped) lo = mid; else hi = mid;
  }
  const a = table[lo], b = table[hi];
  const f = b.s === a.s ? 0 : (clamped - a.s) / (b.s - a.s);
  return { x: a.p.x + (b.p.x - a.p.x) * f, y: a.p.y + (b.p.y - a.p.y) * f };
}

/** Heading of the road at `s`, in radians (screen coordinates). */
export function headingAt(s: number): number {
  const a = centreAt(s - 1), b = centreAt(s + 1);
  return Math.atan2(b.y - a.y, b.x - a.x);
}

/** Point at distance `s` along the road and offset `d` to the left. */
export function toXY(s: number, d: number): Pt {
  const c = centreAt(s);
  const h = headingAt(s);
  // Left normal of the driving direction in screen coordinates (y points down).
  return { x: c.x + Math.sin(h) * d, y: c.y - Math.cos(h) * d };
}

/** SVG "points" string for a line at constant offset `d`. */
export function offsetLine(d: number, s0 = 0, s1 = ROAD_LENGTH, step = 6): string {
  const out: string[] = [];
  for (let s = s0; s <= s1; s += step) {
    const p = toXY(s, d);
    out.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  return out.join(' ');
}

/** SVG "points" string for an arbitrary list of (s, d) pairs. */
export function polyline(pts: { s: number; d: number }[]): string {
  return pts
    .map(({ s, d }) => {
      const p = toXY(s, d);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');
}

/** Small deterministic random generator, so the build output is stable. */
export function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** "LiDAR" returns: scattered points along both kerbs and beyond. */
export function lidarPoints(count = 170, seed = 7): Pt[] {
  const r = rng(seed);
  const pts: Pt[] = [];
  for (let i = 0; i < count; i++) {
    const s = r() * ROAD_LENGTH;
    const side = r() < 0.5 ? -1 : 1;
    // Most points hug the kerb; some fall further out (buildings, poles).
    const d = side * (LANE * 1.55 + Math.pow(r(), 2.2) * 70);
    pts.push(toXY(s, d));
  }
  return pts.filter((p) => p.x > -5 && p.x < VIEW.w + 5 && p.y > -5 && p.y < VIEW.h + 5);
}
