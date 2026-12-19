import { type RefObject, useEffect, useId, useRef, useState } from 'react'
import { FULL_MOTION, gsap, useGSAP } from '@/lib/gsap'
import { palette } from '@/theme/palette'
import { buildJourneyPath, heightToLength, type PathGeometry, type Point } from './timelinePath'

/** Where the path winds down the middle instead of the left edge. */
const WIDE = '(min-width: 768px)'

/** The path's tip follows this line of the screen as the page scrolls. */
const READING_LINE = '62%'

/** Position of `el` inside `container` (which must be positioned), ignoring transforms. */
function offsetWithin(el: HTMLElement, container: HTMLElement): Point {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== container) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y }
}

interface TimelinePathSVGProps {
  /** The positioned element holding the milestones. The path runs through every `[data-milestone-badge]` in it. */
  containerRef: RefObject<HTMLElement | null>
}

/**
 * The golden dotted path that winds through the milestones, drawn as
 * the reader scrolls. A faint dotted route shows the way ahead; the gold
 * line is revealed by a mask whose stroke-dashoffset is scrubbed with
 * scroll, so its tip always sits at the reading line. Each badge lights
 * up as the tip reaches it.
 *
 * Reduced motion (or before GSAP takes over): the whole path is drawn
 * and every badge is lit.
 */
export function TimelinePathSVG({ containerRef }: TimelinePathSVGProps) {
  const [geo, setGeo] = useState<PathGeometry | null>(null)
  const drawRef = useRef<SVGPathElement>(null)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

  // Measure the badges, and again whenever the layout changes size
  // (fonts arriving, rotating the phone, crossing the wide breakpoint).
  // A passive effect, not a layout one: the container is this component's
  // parent, and React attaches a parent's ref only after its children's
  // layout effects have run.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const measure = () => {
      const badges = Array.from(container.querySelectorAll<HTMLElement>('[data-milestone-badge]'), (badge) => {
        const at = offsetWithin(badge, container)
        return { x: at.x + badge.offsetWidth / 2, y: at.y + badge.offsetHeight / 2 }
      })
      const wide = window.matchMedia(WIDE).matches
      const next = buildJourneyPath(badges, { swing: wide ? 42 : 7, lead: wide ? 90 : 64 })
      setGeo((prev) => (prev && next && prev.d === next.d ? prev : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [containerRef])

  useGSAP(
    () => {
      const container = containerRef.current
      const draw = drawRef.current
      if (!geo || !container || !draw) return

      const mm = gsap.matchMedia()
      mm.add(FULL_MOTION, () => {
        const table = heightToLength(draw)
        const badges = Array.from(container.querySelectorAll<HTMLElement>('[data-milestone-badge]'))
        const tip = { y: 0 }
        const render = () => {
          draw.style.strokeDashoffset = `${table.total - table.at(tip.y)}`
          badges.forEach((badge, i) => badge.toggleAttribute('data-pending', (geo.badgeY[i] ?? 0) > tip.y + 1))
        }

        draw.style.strokeDasharray = `${table.total} ${table.total}`
        render()
        gsap.to(tip, {
          y: geo.bottom,
          ease: 'none',
          onUpdate: render,
          scrollTrigger: {
            trigger: container,
            start: `top ${READING_LINE}`,
            end: `top+=${geo.bottom} ${READING_LINE}`,
            scrub: 0.6,
          },
        })

        return () => {
          draw.style.strokeDasharray = ''
          draw.style.strokeDashoffset = ''
          badges.forEach((badge) => badge.removeAttribute('data-pending'))
        }
      })
      return () => mm.revert()
    },
    { dependencies: [geo], revertOnUpdate: true },
  )

  if (!geo) return null

  const { d, top, bottom, left, width, lead, tail } = geo
  const height = bottom + 4
  const span = bottom - top || 1
  const fadeIn = lead / span
  const fadeOut = 1 - tail / span
  const fade = (id: string, color: string, peak: number) => (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={top} x2="0" y2={bottom}>
      <stop offset="0" stopColor={color} stopOpacity="0" />
      <stop offset={fadeIn} stopColor={color} stopOpacity={peak} />
      <stop offset={fadeOut} stopColor={color} stopOpacity={peak} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </linearGradient>
  )

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute top-0"
      style={{ left, width, height }}
      viewBox={`${left} 0 ${width} ${height}`}
    >
      <defs>
        {fade(`${uid}-gold`, palette.gold[500], 1)}
        {fade(`${uid}-route`, palette.ink[400], 0.5)}
        <mask id={`${uid}-draw`} maskUnits="userSpaceOnUse" x={left} y={0} width={width} height={height}>
          <path ref={drawRef} d={d} fill="none" stroke="#fff" strokeWidth={30} />
        </mask>
      </defs>
      {/* The way ahead, faint. */}
      <path d={d} fill="none" stroke={`url(#${uid}-route)`} strokeWidth={3} strokeLinecap="round" strokeDasharray="0 10" />
      {/* The way travelled: a soft glow under golden dots. */}
      <g mask={`url(#${uid}-draw)`}>
        <path d={d} fill="none" stroke={`url(#${uid}-gold)`} strokeOpacity={0.3} strokeWidth={8} strokeLinecap="round" />
        <path d={d} fill="none" stroke={`url(#${uid}-gold)`} strokeWidth={4.5} strokeLinecap="round" strokeDasharray="0 10" />
      </g>
    </svg>
  )
}
