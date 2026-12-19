import { memo, useMemo } from 'react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import { between, mulberry32 } from '@/lib/random'

interface FirefliesProps {
  count?: number
  /** How many of them show on phones; the rest appear from the `sm` breakpoint. */
  mobileCount?: number
  /** Vertical band they start in, in % of the height. */
  yRange?: readonly [number, number]
  /** Glow diameter range, px. Small values make fine golden dust. */
  sizeRange?: readonly [number, number]
  /** How far each wanders from its start, px. */
  wander?: number
  /** `night` glows pale gold on dark skies; `day` is a deeper gold that still reads on cream pages. */
  tone?: 'night' | 'day'
  seed?: number
  className?: string
}

const GLOW = {
  night: 'radial-gradient(circle, #fffaf0 0%, #f1d79c 30%, rgb(241 215 156 / 0.35) 50%, rgb(241 215 156 / 0) 70%)',
  day: 'radial-gradient(circle, #fff4d6 0%, #e6b85e 30%, rgb(212 162 76 / 0.4) 52%, rgb(212 162 76 / 0) 72%)',
}

/**
 * Glowing fireflies (or, smaller, golden dust) wandering on slow loops.
 * Each is one small element: the glow is a gradient painted once, and
 * only transform and opacity animate.
 */
export const Fireflies = memo(function Fireflies({
  count = 16,
  mobileCount = 9,
  yRange = [30, 92],
  sizeRange = [8, 16],
  wander = 60,
  tone = 'night',
  seed = 0x4646,
  className,
}: FirefliesProps) {
  const [yMin, yMax] = yRange
  const [sizeMin, sizeMax] = sizeRange
  const flies = useMemo(() => {
    const rng = mulberry32(seed)
    const offset = () => `${Math.round(between(rng, -wander, wander))}px`
    return Array.from({ length: count }, () => ({
      x: between(rng, 3, 95),
      y: between(rng, yMin, yMax),
      size: between(rng, sizeMin, sizeMax),
      drift: between(rng, 11, 22),
      glow: between(rng, 2.2, 4.6),
      delay: rng() * 8,
      fx1: offset(),
      fy1: offset(),
      fx2: offset(),
      fy2: offset(),
    }))
  }, [count, seed, yMin, yMax, sizeMin, sizeMax, wander])

  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {flies.map((f, i) => (
        <span
          key={i}
          className={cn('firefly absolute rounded-full', i >= mobileCount && 'hidden sm:block')}
          style={cssVars(
            {
              '--drift': `${f.drift}s`,
              '--glow': `${f.glow}s`,
              '--delay': `${-f.delay}s`,
              '--fx1': f.fx1,
              '--fy1': f.fy1,
              '--fx2': f.fx2,
              '--fy2': f.fy2,
            },
            { left: `${f.x}%`, top: `${f.y}%`, width: f.size, height: f.size, background: GLOW[tone] },
          )}
        />
      ))}
    </div>
  )
})
