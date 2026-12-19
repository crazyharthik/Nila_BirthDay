import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import { palette } from '@/theme/palette'

/**
 * Travel decorations for Chapter 04. All aria-hidden: they decorate, they
 * don't carry meaning. Motion is CSS, transform only, and stops for
 * reduced-motion readers.
 */

/**
 * An airliner seen from above, nose pointing along +x, centred on 0,0,
 * about 22 units long. Used on the flight path and in the sunset sky.
 */
export const PLANE =
  'M11 0 C11 -1.2 9.6 -1.7 8 -1.7 L2.6 -1.7 L-3 -9.2 L-5.6 -9.2 L-2.6 -1.7 L-7 -1.7 L-9.1 -4.6 L-11 -4.6 L-9.7 0 L-11 4.6 L-9.1 4.6 L-7 1.7 L-2.6 1.7 L-5.6 9.2 L-3 9.2 L2.6 1.7 L8 1.7 C9.6 1.7 11 1.2 11 0 Z'

/**
 * A compass rose in fine gold line: a double ring with tick marks, four
 * long points (N, E, S, W) and four short ones between, each lit on one
 * side. `spin` turns it very slowly.
 */
export function CompassRose({ className, spin = false }: { className?: string; spin?: boolean }) {
  const long = 'M0 -27 L4.2 -4.2 L0 0 Z'
  const longShade = 'M0 -27 L-4.2 -4.2 L0 0 Z'
  const short = 'M0 -17 L2.6 -2.6 L0 0 Z'
  const shortShade = 'M0 -17 L-2.6 -2.6 L0 0 Z'
  return (
    <div aria-hidden className={cn('pointer-events-none', className)}>
      <svg viewBox="-32 -32 64 64" className={cn('block h-auto w-full overflow-visible', spin && 'compass-spin')}>
        <circle r={29} fill="none" stroke={palette.gold[400]} strokeWidth={0.8} />
        <circle r={25.5} fill="none" stroke={palette.gold[400]} strokeWidth={0.5} strokeDasharray="1.2 2.2" />
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} y1={-29} y2={i % 4 === 0 ? -25 : -27.2} stroke={palette.gold[500]} strokeWidth={0.7} transform={`rotate(${i * 22.5})`} />
        ))}
        {[45, 135, 225, 315].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={short} fill={palette.gold[300]} />
            <path d={shortShade} fill={palette.gold[500]} />
          </g>
        ))}
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d={long} fill={palette.cream[100]} stroke={palette.gold[500]} strokeWidth={0.5} strokeLinejoin="round" />
            <path d={longShade} fill={palette.gold[500]} />
          </g>
        ))}
        <circle r={2.4} fill={palette.cream[50]} stroke={palette.gold[600]} strokeWidth={0.7} />
      </svg>
    </div>
  )
}

/** A folded paper airplane, side on, flying up and to the right. */
function PaperPlaneGlyph() {
  return (
    <svg viewBox="0 0 32 24" className="block h-auto w-full overflow-visible">
      <path d="M1.5 12.5 L30.5 2 L19 22 L14.6 15 Z" fill={palette.cream[50]} stroke={palette.gold[600]} strokeWidth={1.1} strokeLinejoin="round" />
      <path d="M14.6 15 L30.5 2 L11.6 18.6 Z" fill={palette.cream[200]} stroke={palette.gold[600]} strokeWidth={1.1} strokeLinejoin="round" />
      <path d="M1.5 12.5 L14.6 15" fill="none" stroke={palette.gold[500]} strokeWidth={0.8} />
    </svg>
  )
}

export interface PaperPlaneSpec {
  left: string
  top: string
  /** Width in px. */
  size: number
  /** Sideways sway at the top of each float (CSS length). */
  sway: string
  /** Tilt at rest and at the top of each float, degrees. */
  r0: number
  r1: number
  dur: number
  delay: number
  /** Only from the `md` breakpoint up. */
  wide?: boolean
  /** Fly to the left instead. */
  flip?: boolean
}

/**
 * Small paper airplanes floating on the air, each bobbing and tilting on
 * its own slow loop. Place inside a positioned box; wrap in a <Parallax>
 * layer for scroll drift.
 */
export function PaperPlanes({ planes, className }: { planes: readonly PaperPlaneSpec[]; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {planes.map((p, i) => (
        <div
          key={i}
          className={cn('absolute drop-shadow-[0_3px_4px_rgb(90_61_38/0.18)]', p.wide && 'hidden md:block', p.flip && '-scale-x-100')}
          style={{ left: p.left, top: p.top, width: p.size }}
        >
          <div
            className="note-float"
            style={cssVars({
              '--sway': p.sway,
              '--r0': `${p.r0}deg`,
              '--r1': `${p.r1}deg`,
              '--dur': `${p.dur}s`,
              '--delay': `${-p.delay}s`,
            })}
          >
            <PaperPlaneGlyph />
          </div>
        </div>
      ))}
    </div>
  )
}
