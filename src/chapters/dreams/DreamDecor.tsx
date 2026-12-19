import { memo } from 'react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import { palette } from '@/theme/palette'

/**
 * Botanical decorations for Chapter 03: slender leafy sprigs that sway at
 * the corners, and single leaves floating on the air. All aria-hidden:
 * they decorate, they don't carry meaning. Motion is CSS, transform only,
 * and stops for reduced-motion readers.
 */

const TONES = {
  sage: { fill: '#d6e6c8', line: '#6f8f5e', vein: '#8fae7c' },
  gold: { fill: palette.gold[300], line: palette.gold[600], vein: palette.gold[500] },
} as const

export type LeafTone = keyof typeof TONES

/** An almond leaf pointing along +x from its stalk at 0,0, with a midrib. */
const LEAF = 'M0 0 C5 -5.5 14 -6.5 21 -1 C14 4.5 5 4.5 0 0 Z'
const VEIN = 'M1.5 -0.4 C8 -1.6 14 -1.8 19.5 -1'

function Leaf({ tone, transform }: { tone: LeafTone; transform?: string }) {
  const c = TONES[tone]
  return (
    <g transform={transform}>
      <path d={LEAF} fill={c.fill} stroke={c.line} strokeWidth={0.9} strokeLinejoin="round" />
      <path d={VEIN} fill="none" stroke={c.vein} strokeWidth={0.7} strokeLinecap="round" />
    </g>
  )
}

/** Leaves along the sprig's stem: [x, y, angle, scale, tone]. */
const SPRIG_LEAVES: [number, number, number, number, LeafTone][] = [
  [30.4, 110, -28, 1.12, 'sage'],
  [31, 98, -153, 1.06, 'sage'],
  [32.6, 82, -34, 1, 'gold'],
  [33.2, 68, -147, 0.94, 'sage'],
  [33.4, 53, -40, 0.84, 'sage'],
  [32.6, 40, -140, 0.74, 'gold'],
  [32.2, 27, -48, 0.62, 'sage'],
  [33.4, 15, -128, 0.5, 'sage'],
]

/**
 * A slender leafy sprig, its stem rooted at the bottom; it sways gently
 * from its base. Size it with a width class; place and tilt it with the
 * wrapper's classes (e.g. `absolute -left-4 top-8 w-16 rotate-[30deg]`).
 */
export function LeafSprig({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div aria-hidden className={cn('pointer-events-none', className)}>
      <div className="leaf-sway" style={cssVars({ '--delay': `${-delay}s` })}>
        <svg viewBox="0 0 64 128" className="block h-auto w-full overflow-visible">
          <path d="M30 127 C30 98 36 66 32.5 38 C31 24 33 12 38 3" fill="none" stroke={TONES.sage.line} strokeWidth={1.4} strokeLinecap="round" />
          {SPRIG_LEAVES.map(([x, y, angle, scale, tone], i) => (
            <Leaf key={i} tone={tone} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`} />
          ))}
          <Leaf tone="sage" transform="translate(37.6 3.6) rotate(-62) scale(0.42)" />
        </svg>
      </div>
    </div>
  )
}

export interface FloatingLeafSpec {
  left: string
  top: string
  /** Width in px. */
  size: number
  tone: LeafTone
  /** Sideways sway at the top of each float (CSS length). */
  sway: string
  /** Tilt at rest and at the top of each float, degrees. */
  r0: number
  r1: number
  /** Seconds per float. */
  dur: number
  delay: number
  /** Only from the `md` breakpoint up. */
  wide?: boolean
}

/**
 * Single leaves floating on the air, each swaying and tilting on its own
 * slow loop. Place inside a positioned box; wrap in a <Parallax> layer
 * for scroll drift.
 */
export const FloatingLeaves = memo(function FloatingLeaves({ leaves, className }: { leaves: readonly FloatingLeafSpec[]; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {leaves.map((l, i) => (
        <div key={i} className={cn('absolute', l.wide && 'hidden md:block')} style={{ left: l.left, top: l.top, width: l.size }}>
          <div
            className="note-float"
            style={cssVars({
              '--sway': l.sway,
              '--r0': `${l.r0}deg`,
              '--r1': `${l.r1}deg`,
              '--dur': `${l.dur}s`,
              '--delay': `${-l.delay}s`,
            })}
          >
            <svg viewBox="-1 -8 24 15" className="block h-auto w-full overflow-visible">
              <Leaf tone={l.tone} />
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
})
