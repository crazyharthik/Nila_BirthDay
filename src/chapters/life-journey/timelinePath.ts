/**
 * Geometry of the winding journey path. Pure functions, no DOM.
 *
 * The path runs through the centre of every milestone badge, swinging
 * gently to one side and back between each pair (an S-curve per gap),
 * with a short lead-in above the first badge and a tail below the last.
 */

export interface Point {
  x: number
  y: number
}

export interface PathGeometry {
  d: string
  /** Vertical extent of the path, for the fade gradient. */
  top: number
  bottom: number
  /** Horizontal extent, padded for the stroke and glow. */
  left: number
  width: number
  /** Lead-in and tail lengths (they fade in and out). */
  lead: number
  tail: number
  /** Centre height of each badge, in the same coordinates. */
  badgeY: number[]
}

interface PathOptions {
  /** How far the path swings sideways between badges, px. */
  swing: number
  lead?: number
  tail?: number
}

/** Smooth curve through the points (Catmull-Rom, as cubic Béziers). */
function smoothPath(points: Point[]): string {
  const p = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))]
  const r = (n: number) => Math.round(n * 10) / 10
  let d = `M${r(points[0].x)} ${r(points[0].y)}`
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 }
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 }
    d += ` C${r(c1.x)} ${r(c1.y)} ${r(c2.x)} ${r(c2.y)} ${r(p2.x)} ${r(p2.y)}`
  }
  return d
}

export function buildJourneyPath(badges: Point[], { swing, lead = 72, tail = 170 }: PathOptions): PathGeometry | null {
  if (badges.length < 2) return null
  const first = badges[0]
  const last = badges[badges.length - 1]
  const start = { x: first.x, y: Math.max(0, first.y - lead) }
  const end = { x: last.x, y: last.y + tail }

  const points: Point[] = [start]
  badges.forEach((badge, i) => {
    points.push(badge)
    const next = badges[i + 1]
    if (!next) return
    // An S between badges: out to one side, back across, alternating each gap.
    const side = i % 2 === 0 ? 1 : -1
    for (const [t, s] of [
      [1 / 3, side],
      [2 / 3, -side],
    ]) {
      points.push({ x: badge.x + (next.x - badge.x) * t + s * swing, y: badge.y + (next.y - badge.y) * t })
    }
  })
  points.push(end)

  const xs = points.map((pt) => pt.x)
  const pad = swing + 24
  const left = Math.min(...xs) - pad
  return {
    d: smoothPath(points),
    top: start.y,
    bottom: end.y,
    left,
    width: Math.max(...xs) + pad - left,
    lead: first.y - start.y,
    tail,
    badgeY: badges.map((b) => b.y),
  }
}

/**
 * A table from height to distance along the path, so the drawn line can
 * follow the page exactly: at any scroll position its tip sits at the
 * same height as the reading line, however much the path swings.
 */
export function heightToLength(path: SVGGeometryElement, step = 6) {
  const total = path.getTotalLength()
  const lengths: number[] = []
  const heights: number[] = []
  let maxY = -Infinity
  for (let len = 0; len <= total + step; len += step) {
    const at = Math.min(len, total)
    maxY = Math.max(maxY, path.getPointAtLength(at).y)
    lengths.push(at)
    heights.push(maxY)
  }
  return {
    total,
    /** Length of path drawn when its tip reaches height `y`. */
    at(y: number): number {
      if (y <= heights[0]) return 0
      if (y >= heights[heights.length - 1]) return total
      let lo = 0
      let hi = heights.length - 1
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1
        if (heights[mid] < y) lo = mid
        else hi = mid
      }
      const span = heights[hi] - heights[lo] || 1
      return lengths[lo] + ((y - heights[lo]) / span) * (lengths[hi] - lengths[lo])
    },
  }
}
