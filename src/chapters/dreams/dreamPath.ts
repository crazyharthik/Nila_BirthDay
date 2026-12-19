/**
 * Geometry of the golden path that weaves behind the dream cards. Pure
 * functions, no DOM.
 *
 * It starts above the first card, swings out past the right side of the
 * first card, crosses behind to the left side of the second, and so on,
 * alternating, then weaves behind the last card and comes to rest just
 * below its foot.
 */
import type { Point } from '../life-journey/timelinePath'

export interface CardBox {
  left: number
  top: number
  width: number
  height: number
}

export interface DreamPathGeometry {
  d: string
  start: Point
  end: Point
}

interface DreamPathOptions {
  /** How far above the first card the path begins, px. */
  lead?: number
  /** How far below the last card it ends, px. */
  tail?: number
}

const r = (n: number) => Math.round(n * 10) / 10
const pt = (p: Point) => `${r(p.x)} ${r(p.y)}`

/**
 * @param cards  each card's box, top to bottom, in the container's coordinates
 * @param width  the container's width (the cards are centred in it)
 */
export function buildDreamPath(cards: CardBox[], width: number, { lead = 52, tail = 46 }: DreamPathOptions = {}): DreamPathGeometry | null {
  if (cards.length < 2) return null
  const first = cards[0]
  const last = cards[cards.length - 1]
  const cx = width / 2
  // How far outside the cards the path swings: well clear on wide
  // screens; on phones, into the narrow margin beside them.
  const off = Math.max(8, Math.min(72, first.left * 0.55))

  // Every card but the last is passed at its middle, on alternate sides.
  const stops = cards.slice(0, -1).map((c, i) => ({
    x: i % 2 === 0 ? c.left + c.width + off : c.left - off,
    y: c.top + c.height / 2,
  }))
  const start = { x: cx, y: Math.max(4, first.top - lead) }
  const end = { x: cx, y: last.top + last.height + tail }

  // In: out to the side from above the first card, turning down its edge.
  const s0 = stops[0]
  let d = `M${pt(start)} C${pt({ x: start.x + (s0.x - start.x) * 0.6, y: start.y })} ${pt({ x: s0.x, y: s0.y - first.height * 0.42 })} ${pt(s0)}`

  // Across: down one side, behind the gap's cards, and down the other.
  for (let i = 0; i < stops.length - 1; i++) {
    const [a, b] = [stops[i], stops[i + 1]]
    const k = (b.y - a.y) * 0.68
    d += ` C${pt({ x: a.x, y: a.y + k })} ${pt({ x: b.x, y: b.y - k })} ${pt(b)}`
  }

  // Out: down past the last card, behind it, and round to the middle of its foot.
  const z = stops[stops.length - 1]
  const k = (end.y - z.y) * 0.55
  d += ` C${pt({ x: z.x, y: z.y + k })} ${pt({ x: end.x + (z.x - end.x) * 0.85, y: end.y })} ${pt(end)}`

  return { d, start, end }
}
