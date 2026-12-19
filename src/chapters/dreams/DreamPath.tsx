import { motion, type MotionValue, useReducedMotion, useTransform } from 'motion/react'
import { type RefObject, useId } from 'react'
import { useScrollDrawnPath } from '@/components/story/useScrollDrawnPath'
import { palette } from '@/theme/palette'
import { buildDreamPath } from './dreamPath'

/** The four-pointed sparkle (as in <Sparkle>), centred on 0,0. */
const SPARKLE = 'M0 -12 C0.8 -4 4 -0.8 12 0 C4 0.8 0.8 4 0 12 C-0.8 4 -4 0.8 -12 0 C-4 -0.8 -0.8 -4 0 -12 Z'

interface DreamPathProps {
  /** The positioned element holding the cards. The path weaves behind every `[data-dream-card]` in it. */
  containerRef: RefObject<HTMLElement | null>
  /**
   * Scroll progress through the container: 0 as its top reaches the
   * reading line, 1 as its bottom does (motion's useScroll, measured by
   * the parent so the container's ref is attached first).
   */
  progress: MotionValue<number>
}

/**
 * The golden dotted path weaving behind the dream cards, drawn as the
 * reader scrolls. The dots are revealed by a mask whose `pathLength` is
 * driven by scroll, with the tip held at the reading line (however far
 * the path swings sideways), and eased by a soft spring. A small glowing
 * bead travels at its tip, and a sparkle lights where it comes to rest.
 *
 * Reduced motion: the whole path is drawn, still.
 */
export function DreamPath({ containerRef, progress }: DreamPathProps) {
  const reduced = useReducedMotion()
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const { geo, lineRef, drawn, tip } = useScrollDrawnPath({ containerRef, progress, selector: '[data-dream-card]', build: buildDreamPath })
  const tipOpacity = useTransform(drawn, [0, 0.012, 0.985, 1], [0, 1, 1, 0])
  const restGlow = useTransform(drawn, [0.96, 1], [0, 1])

  if (!geo) return null
  const mask = `dm${uid}`
  const glow = `dg${uid}`

  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute top-0 left-0 -z-10 overflow-visible"
      width={geo.width}
      height={geo.height}
      viewBox={`0 0 ${geo.width} ${geo.height}`}
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0.95" />
          <stop offset="0.45" stopColor={palette.gold[300]} stopOpacity="0.55" />
          <stop offset="1" stopColor={palette.gold[300]} stopOpacity="0" />
        </radialGradient>
        {!reduced && (
          <mask id={mask} maskUnits="userSpaceOnUse" x={-40} y={-40} width={geo.width + 80} height={geo.height + 80}>
            <motion.path d={geo.d} fill="none" stroke="#fff" strokeWidth={16} style={{ pathLength: drawn }} />
          </mask>
        )}
      </defs>

      <g mask={reduced ? undefined : `url(#${mask})`} fill="none" strokeLinecap="round">
        {/* A faint golden wash under the dots. */}
        <path d={geo.d} stroke={palette.gold[300]} strokeWidth={5} opacity={0.32} />
        <path ref={lineRef} d={geo.d} stroke={palette.gold[500]} strokeWidth={3} strokeDasharray="0.1 9" opacity={0.9} />
      </g>

      {/* Where the path comes to rest, below the last dream. */}
      <g transform={`translate(${geo.end.x} ${geo.end.y})`}>
        <motion.g style={reduced ? undefined : { opacity: restGlow }}>
          <circle r={18} fill={`url(#${glow})`} />
          <path d={SPARKLE} fill={palette.gold[500]} transform="scale(0.62)" />
        </motion.g>
      </g>

      {/* The bead of light at the tip as it draws. */}
      {!reduced && (
        <motion.g style={{ x: tip.x, y: tip.y, opacity: tipOpacity }}>
          <circle r={10} fill={`url(#${glow})`} />
          <circle r={3.2} fill="#fff8e6" />
        </motion.g>
      )}
    </svg>
  )
}
