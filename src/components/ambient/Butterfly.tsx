import { motion, useInView } from 'motion/react'
import { type CSSProperties, useRef } from 'react'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

const TONES = {
  lavender: { upper: palette.lavender[300], lower: palette.lavender[200], spot: palette.cream[50] },
  blush: { upper: palette.blush[300], lower: palette.blush[200], spot: palette.cream[50] },
  gold: { upper: palette.gold[300], lower: palette.cream[200], spot: palette.blush[200] },
} as const

export type ButterflyTone = keyof typeof TONES

interface ButterflyProps {
  tone?: ButterflyTone
  className?: string
  /** Offsets the wing beat so a group doesn't flap in unison. */
  flapDelay?: number
}

/** A small butterfly whose wings beat with a CSS animation. Decorative. */
export function Butterfly({ tone = 'lavender', className, flapDelay = 0 }: ButterflyProps) {
  const c = TONES[tone]
  const wing: CSSProperties = { animationDelay: `${flapDelay}s` }
  return (
    <svg viewBox="0 0 40 32" aria-hidden className={cn('block h-auto overflow-visible', className)}>
      <g className="butterfly-wing" style={wing}>
        <path d="M20,16 C14,3 3,1 2.5,8 C2,14 10,17.5 20,16 Z" fill={c.upper} />
        <path d="M20,16 C12,17 5.5,22 7.5,27 C9.5,31 17,26.5 20,16 Z" fill={c.lower} />
        <circle cx={9} cy={8.5} r={1.8} fill={c.spot} opacity={0.8} />
      </g>
      <g className="butterfly-wing" style={wing}>
        <path d="M20,16 C26,3 37,1 37.5,8 C38,14 30,17.5 20,16 Z" fill={c.upper} />
        <path d="M20,16 C28,17 34.5,22 32.5,27 C30.5,31 23,26.5 20,16 Z" fill={c.lower} />
        <circle cx={31} cy={8.5} r={1.8} fill={c.spot} opacity={0.8} />
      </g>
      <ellipse cx={20} cy={16.5} rx={1.1} ry={6} fill={palette.midnight[700]} />
      <path
        d="M20,11 Q18.5,6 16.5,4.5 M20,11 Q21.5,6 23.5,4.5"
        fill="none"
        stroke={palette.midnight[700]}
        strokeWidth={0.7}
        strokeLinecap="round"
      />
    </svg>
  )
}

interface FlyingButterflyProps extends ButterflyProps {
  /** Size of the drifting loop, in px. */
  drift?: number
  /** Seconds for one loop. */
  duration?: number
  delay?: number
}

/**
 * A butterfly drifting along a lazy loop. Only animates while on screen;
 * stays still for reduced-motion users (MotionConfig in App).
 */
export function FlyingButterfly({ drift = 40, duration = 14, delay = 0, className, ...rest }: FlyingButterflyProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '15% 0px' })

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={cn('pointer-events-none', className)}
      animate={
        inView
          ? {
              x: [0, drift, drift * 0.4, -drift * 0.6, 0],
              y: [0, -drift * 0.6, -drift, -drift * 0.3, 0],
              rotate: [0, 10, -6, 8, 0],
            }
          : undefined
      }
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Butterfly {...rest} className="w-full" />
    </motion.div>
  )
}
