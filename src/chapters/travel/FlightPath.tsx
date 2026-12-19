import { motion, type MotionValue, useInView, useReducedMotion, useTransform } from 'motion/react'
import { type RefObject, useEffect, useId, useRef } from 'react'
import { useScrollDrawnPath } from '@/components/story/useScrollDrawnPath'
import { palette } from '@/theme/palette'
import { buildFlightPath } from './flightPath'
import { PLANE } from './TravelDecor'

/** How fast the little planes glide along the route, px per second. */
const GLIDE_SPEED = 75

/** A map pin, its point at 0,0. */
const PIN = 'M0 0 C-1.2 -4.4 -7 -8.2 -7 -13.4 A7 7 0 1 1 7 -13.4 C7 -8.2 1.2 -4.4 0 0 Z'

interface FlightPathProps {
  /** The positioned element holding the postcards. The path weaves between every `[data-postcard]` in it. */
  containerRef: RefObject<HTMLElement | null>
  /**
   * Scroll progress through the container: 0 as its top reaches the
   * reading line, 1 as its bottom does (motion's useScroll, measured by
   * the parent so the container's ref is attached first).
   */
  progress: MotionValue<number>
}

/**
 * The golden dashed flight path between the postcards, drawn as the
 * reader scrolls: a mask whose `pathLength` follows scroll reveals the
 * dashes, its tip held level with the reading line and eased by a soft
 * spring. A small plane flies at the tip, turning with the route; two
 * tinier planes glide along the route that's been drawn (inside the
 * same mask, so never ahead of it), paused while it's off screen. A gold
 * pin lands where the route ends.
 *
 * Reduced motion: the whole route is drawn, still, with no planes.
 */
export function FlightPath({ containerRef, progress }: FlightPathProps) {
  const reduced = useReducedMotion()
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { geo, lineRef, drawn, tip } = useScrollDrawnPath({ containerRef, progress, selector: '[data-postcard]', build: buildFlightPath })
  const leadOpacity = useTransform(drawn, [0, 0.012, 0.985, 1], [0, 1, 1, 0])
  const landed = useTransform(drawn, [0.96, 1], [0, 1])
  const svgRef = useRef<SVGSVGElement>(null)
  const onScreen = useInView(containerRef)

  // The gliding planes are SVG animations: pause them while the route is off screen.
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    if (onScreen) svg.unpauseAnimations()
    else svg.pauseAnimations()
  }, [onScreen, geo])

  if (!geo) return null
  const mask = `fm${uid}`
  const glow = `fg${uid}`
  const line = `fl${uid}`
  const glide = geo.length / GLIDE_SPEED

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 -z-10 overflow-visible"
      width={geo.width}
      height={geo.height}
      viewBox={`0 0 ${geo.width} ${geo.height}`}
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.95" />
          <stop offset="0.45" stopColor={palette.gold[300]} stopOpacity="0.5" />
          <stop offset="1" stopColor={palette.gold[300]} stopOpacity="0" />
        </radialGradient>
        {!reduced && (
          <mask id={mask} maskUnits="userSpaceOnUse" x={-40} y={-40} width={geo.width + 80} height={geo.height + 80}>
            <motion.path d={geo.d} fill="none" stroke="#fff" strokeWidth={26} style={{ pathLength: drawn }} />
          </mask>
        )}
      </defs>

      <g mask={reduced ? undefined : `url(#${mask})`}>
        {/* A faint golden wash under the dashes. */}
        <path d={geo.d} fill="none" stroke={palette.gold[300]} strokeWidth={5} strokeLinecap="round" opacity={0.3} />
        <path
          id={line}
          ref={lineRef}
          d={geo.d}
          fill="none"
          stroke={palette.gold[500]}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeDasharray="8 8"
          opacity={0.9}
        />
        {!reduced &&
          [0.2, 0.62].map((phase) => (
            <g key={phase} opacity={0.85}>
              <animateMotion dur={`${glide}s`} begin={`${-phase * glide}s`} repeatCount="indefinite" rotate="auto">
                <mpath href={`#${line}`} />
              </animateMotion>
              <path d={PLANE} fill={palette.gold[500]} transform="scale(0.55)" />
            </g>
          ))}
      </g>

      {/* Where the route lands, below the last postcard. */}
      <g transform={`translate(${geo.end.x} ${geo.end.y + 4})`}>
        <motion.g style={reduced ? undefined : { opacity: landed }}>
          <ellipse cx={0} cy={1} rx={16} ry={6} fill={`url(#${glow})`} />
          <path d={PIN} fill={palette.gold[500]} stroke={palette.gold[700]} strokeWidth={0.8} />
          <circle cy={-13.4} r={2.6} fill={palette.cream[50]} />
        </motion.g>
      </g>

      {/* The plane at the tip as it draws, turned along the route. */}
      {!reduced && (
        <motion.g style={{ x: tip.x, y: tip.y, rotate: tip.angle, opacity: leadOpacity }}>
          <circle r={12} fill={`url(#${glow})`} />
          <path d={PLANE} fill={palette.cream[50]} stroke={palette.gold[600]} strokeWidth={1.1} strokeLinejoin="round" transform="scale(0.85)" />
        </motion.g>
      )}
    </svg>
  )
}
