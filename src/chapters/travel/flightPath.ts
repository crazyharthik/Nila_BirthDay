/**
 * Geometry of the dashed flight path between the postcards. Pure
 * functions, no DOM.
 *
 * On wide screens the postcards zigzag (top-left, mid-right, lower-left,
 * bottom-right) and the path passes each one on its open side: the right
 * of a card on the left, the left of a card on the right, crossing
 * diagonally between them. On phones, where they're stacked, it passes
 * them alternately right and left in the narrow margins. It starts above
 * the first postcard and lands just below the last.
 */
import type { Box } from '@/components/story/useScrollDrawnPath'

export interface Point {
  x: number
  y: number
}

export interface FlightPathGeometry {
  d: string
  start: Point
  end: Point
  /** Approximate length of the path, px (for the gliding planes' speed). */
  length: number
}

interface FlightPathOptions {
  /** How far above the first postcard the path begins, px. */
  lead?: number
  /** How far below the last postcard it lands, px. */
  tail?: number
}

type Segment = [Point, Point, Point]

const r = (n: number) => Math.round(n * 10) / 10
const pt = (p: Point) => `${r(p.x)} ${r(p.y)}`
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/** Length of a cubic Bézier, by summing short chords. */
function cubicLength(p0: Point, [c1, c2, p3]: Segment, steps = 24): number {
  let length = 0
  let prev = p0
  for (let i = 1; i <= steps; i++) {
    const t = i / steps
    const u = 1 - t
    const next = {
      x: u * u * u * p0.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p3.y,
    }
    length += Math.hypot(next.x - prev.x, next.y - prev.y)
    prev = next
  }
  return length
}

/**
 * @param cards  each postcard's box, top to bottom, in the container's coordinates
 * @param width  the container's width
 */
export function buildFlightPath(cards: Box[], width: number, { lead = 56, tail = 52 }: FlightPathOptions = {}): FlightPathGeometry | null {
  if (cards.length < 2) return null
  const first = cards[0]
  const last = cards[cards.length - 1]

  // Each postcard is passed at its middle, on whichever side has room.
  const stops = cards.map((c, i) => {
    const roomLeft = c.left
    const roomRight = width - (c.left + c.width)
    const side = roomRight - roomLeft > 24 ? 1 : roomLeft - roomRight > 24 ? -1 : i % 2 === 0 ? 1 : -1
    const off = clamp((side > 0 ? roomRight : roomLeft) * 0.5, 8, 150)
    return { x: side > 0 ? c.left + c.width + off : c.left - off, y: c.top + c.height / 2 }
  })

  const start = { x: first.left + first.width / 2, y: Math.max(4, first.top - lead) }
  const end = { x: last.left + last.width / 2, y: last.top + last.height + tail }

  const segments: Segment[] = []
  // Take-off: out to the side from above the first postcard, turning down its edge.
  const s0 = stops[0]
  segments.push([{ x: start.x + (s0.x - start.x) * 0.6, y: start.y }, { x: s0.x, y: s0.y - first.height * 0.42 }, s0])
  // Across: down one side, diagonally between the postcards, and down the other.
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, b] = [stops[i], stops[i + 1]]
    const k = (b.y - a.y) * 0.68
    segments.push([{ x: a.x, y: a.y + k }, { x: b.x, y: b.y - k }, b])
  }
  // Landing: down past the last postcard and round under it to the middle of its foot.
  const z = stops[stops.length - 1]
  const k = (end.y - z.y) * 0.55
  segments.push([{ x: z.x, y: z.y + k }, { x: end.x + (z.x - end.x) * 0.85, y: end.y }, end])

  let d = `M${pt(start)}`
  let length = 0
  let from = start
  for (const seg of segments) {
    d += ` C${pt(seg[0])} ${pt(seg[1])} ${pt(seg[2])}`
    length += cubicLength(from, seg)
    from = seg[2]
  }
  return { d, start, end, length }
}
