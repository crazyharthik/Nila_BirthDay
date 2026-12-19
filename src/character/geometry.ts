/**
 * Small procedural-drawing toolkit for the character: smooth curves,
 * curly "scalloped" outlines, ringlets and hair locks. Everything is
 * pure and deterministic for a given seed.
 */
import type { Rng } from '@/lib/random'

export type Pt = readonly [number, number]

const f = (n: number) => (Math.round(n * 10) / 10).toString()
const p = ([x, y]: Pt) => `${f(x)},${f(y)}`

/** Catmull-Rom spline through `points`, as cubic Bezier segments (no leading M). */
export function smoothSegments(points: readonly Pt[]): string {
  let d = ''
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${p(c1)} ${p(c2)} ${p(p2)}`
  }
  return d
}

/** A complete smooth open path through `points`. */
export function smoothPath(points: readonly Pt[]): string {
  return `M${p(points[0])}${smoothSegments(points)}`
}

/** Sample the Catmull-Rom spline through `points` into a dense polyline. */
export function sampleSpline(points: readonly Pt[], perSegment = 16): Pt[] {
  const out: Pt[] = [points[0]]
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]
    for (let s = 1; s <= perSegment; s++) {
      const t = s / perSegment
      const t2 = t * t
      const t3 = t2 * t
      const blend = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
      out.push([blend(p0[0], p1[0], p2[0], p3[0]), blend(p0[1], p1[1], p2[1], p3[1])])
    }
  }
  return out
}

/** Re-space a polyline into `count` points at equal arc length. */
export function resample(poly: readonly Pt[], count: number): Pt[] {
  const lengths = [0]
  for (let i = 1; i < poly.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]))
  }
  const total = lengths[lengths.length - 1]
  const out: Pt[] = []
  let j = 1
  for (let k = 0; k < count; k++) {
    const target = (total * k) / (count - 1)
    while (j < poly.length - 1 && lengths[j] < target) j++
    const span = lengths[j] - lengths[j - 1] || 1
    const t = (target - lengths[j - 1]) / span
    out.push([poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * t, poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * t])
  }
  return out
}

export function polyLength(poly: readonly Pt[]): number {
  let total = 0
  for (let i = 1; i < poly.length; i++) total += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1])
  return total
}

interface ScallopOptions {
  /** Approximate width of one curl along the edge. */
  size: number
  /** How far each curl bulges outward. */
  amp: number
  rng: Rng
  /** 1 bulges to the left of travel in screen space (outward for a clockwise outline); −1 the other way. */
  side?: 1 | -1
  /** Treat `points` as an already-dense polyline instead of spline control points. */
  dense?: boolean
}

/**
 * A curly edge: a row of rounded bulges along a curve, like the outline
 * of thick curly hair. Returns segments only (no leading M); the current
 * point must already be `points[0]`.
 */
export function scallopSegments(points: readonly Pt[], { size, amp, rng, side = 1, dense = false }: ScallopOptions): string {
  const base = dense ? points : sampleSpline(points)
  const n = Math.max(1, Math.round(polyLength(base) / size))
  const pts = resample(base, n + 1)
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = pts[i]
    const b = pts[i + 1]
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    const nx = (side * dy) / len
    const ny = (side * -dx) / len
    const tx = dx / len
    const ty = dy / len
    const h = amp * (0.5 + rng())
    const over = len * 0.24
    const c1: Pt = [a[0] + nx * h - tx * over, a[1] + ny * h - ty * over]
    const c2: Pt = [b[0] + nx * h + tx * over, b[1] + ny * h + ty * over]
    d += ` C${p(c1)} ${p(c2)} ${p(b)}`
  }
  return d
}

/** A closed curly outline around a polygon (orientation detected automatically). */
export function scallopClosed(poly: readonly Pt[], opts: Omit<ScallopOptions, 'side' | 'dense'>): string {
  let area = 0
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i]
    const [x2, y2] = poly[(i + 1) % poly.length]
    area += x1 * y2 - x2 * y1
  }
  const ring = [...poly, poly[0]]
  return `M${p(poly[0])}${scallopSegments(ring, { ...opts, side: area > 0 ? 1 : -1, dense: true })} Z`
}

interface RingletOptions {
  /** Distance along the lock for one full turn of the curl. */
  pitch: number
  /** Curl radius. */
  radius: number
  rng: Rng
  /** 0 gives a soft wave; ~0.9 gives tight looping coils. */
  loop?: number
}

/** A single curl: a coil travelling along a spline. Returns a full path. */
export function ringlet(control: readonly Pt[], { pitch, radius, rng, loop = 0.9 }: RingletOptions): string {
  const base = sampleSpline(control)
  const length = polyLength(base)
  const turns = Math.max(1, length / pitch)
  const count = Math.round(turns * 12) + 1
  const pts = resample(base, count)
  const phase = rng() * Math.PI * 2
  const out: Pt[] = []
  for (let i = 0; i < count; i++) {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(count - 1, i + 1)]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const tx = (b[0] - a[0]) / len
    const ty = (b[1] - a[1]) / len
    const t = i / (count - 1)
    // Curls start loose at the root and tighten a little toward the end.
    const r = radius * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)))
    const theta = phase + Math.PI * 2 * turns * t
    out.push([
      pts[i][0] - ty * r * Math.sin(theta) + tx * r * loop * Math.cos(theta),
      pts[i][1] + tx * r * Math.sin(theta) + ty * r * loop * Math.cos(theta),
    ])
  }
  return smoothPath(out)
}

interface LockOptions {
  /** Width at root, middle and tip. */
  width: readonly [number, number, number]
  /** Number of S-bends along the lock. */
  waves: number
  waveAmp: number
  rng: Rng
}

/** The outline polygon of a thick lock of hair following `control`. */
export function lockOutline(control: readonly Pt[], { width, waves, waveAmp, rng }: LockOptions): Pt[] {
  const count = 48
  const pts = resample(sampleSpline(control), count)
  const phase = rng() * Math.PI * 2
  const left: Pt[] = []
  const right: Pt[] = []
  for (let i = 0; i < count; i++) {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(count - 1, i + 1)]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const nx = -(b[1] - a[1]) / len
    const ny = (b[0] - a[0]) / len
    const t = i / (count - 1)
    const w = (width[0] * (1 - t) ** 2 + 2 * width[1] * t * (1 - t) + width[2] * t * t) / 2
    const o = waveAmp * Math.sin(phase + Math.PI * 2 * waves * t) * (0.3 + 0.7 * t)
    left.push([pts[i][0] + nx * (w + o), pts[i][1] + ny * (w + o)])
    right.push([pts[i][0] - nx * (w - o), pts[i][1] - ny * (w - o)])
  }
  return [...left, ...right.reverse()]
}

/** Points along a spline at a fixed spacing, with the tangent angle at each. */
export function beadsAlong(control: readonly Pt[], spacing: number): Array<{ x: number; y: number; angle: number }> {
  const base = sampleSpline(control)
  const n = Math.max(2, Math.round(polyLength(base) / spacing) + 1)
  const pts = resample(base, n)
  return pts.map((pt, i) => {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n - 1, i + 1)]
    return { x: pt[0], y: pt[1], angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }
  })
}
