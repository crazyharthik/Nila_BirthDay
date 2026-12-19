import { useId } from 'react'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

/**
 * Decorations for Chapter 02. aria-hidden: they decorate, they don't
 * carry meaning. (Its music notes are shared: src/components/ambient/MusicNotes.tsx.)
 */

/**
 * A soft watercolour bloom: overlapping pools of peach, blush, lavender and
 * gold whose edges are roughened with noise, like pigment on wet paper.
 * The filter is drawn once; nothing in it animates.
 */
export function WatercolorBloom({ className }: { className?: string }) {
  const id = `wc${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={cn('pointer-events-none block h-auto overflow-visible', className)}>
      <defs>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves={3} seed={11} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={54} xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation={7} />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        <ellipse cx={200} cy={205} rx={150} ry={165} fill="#f8d8c2" opacity={0.6} />
        <ellipse cx={122} cy={262} rx={92} ry={84} fill={palette.blush[200]} opacity={0.55} />
        <ellipse cx={292} cy={150} rx={84} ry={96} fill={palette.lavender[200]} opacity={0.6} />
        <ellipse cx={214} cy={112} rx={78} ry={62} fill={palette.gold[300]} opacity={0.55} />
      </g>
    </svg>
  )
}
