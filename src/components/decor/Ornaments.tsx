/**
 * Small decorative illustrations used across chapters. All are
 * aria-hidden: they decorate, they don't carry meaning.
 */
import { useId } from 'react'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

interface OrnamentProps {
  className?: string
  color?: string
}

/** Four-pointed sparkle. */
export function Sparkle({ className, color = palette.gold[300] }: OrnamentProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn('block h-auto', className)}>
      <path d="M12 0 C12.8 8 16 11.2 24 12 C16 12.8 12.8 16 12 24 C11.2 16 8 12.8 0 12 C8 11.2 11.2 8 12 0 Z" fill={color} />
    </svg>
  )
}

/** Crescent moon with a soft halo. */
export function Crescent({ className, color = palette.gold[300] }: OrnamentProps) {
  const halo = `halo${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn('block h-auto overflow-visible', className)}>
      <defs>
        <radialGradient id={halo}>
          <stop offset="0.4" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={60} cy={60} r={60} fill={`url(#${halo})`} />
      <path d="M74 22 A40 40 0 1 0 98 82 A32 32 0 1 1 74 22 Z" fill={color} />
    </svg>
  )
}

/** A single jasmine (mulla) flower. */
export function JasmineFlower({ className, color = palette.cream[50] }: OrnamentProps) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn('block h-auto', className)}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx={20} cy={10} rx={5.5} ry={9} fill={color} transform={`rotate(${angle} 20 20)`} />
      ))}
      <circle cx={20} cy={20} r={3.2} fill={palette.gold[300]} />
    </svg>
  )
}

/** A thin flourish used under chapter titles. */
export function Flourish({ className, color = palette.gold[300] }: OrnamentProps) {
  return (
    <svg viewBox="0 0 160 16" aria-hidden className={cn('block h-auto', className)} fill="none">
      <path
        d="M2 8 C30 8 44 2 60 8 C70 12 74 12 80 8 C86 4 90 4 100 8 C116 14 130 8 158 8"
        stroke={color}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      <path d="M80 2 L82 8 L80 14 L78 8 Z" fill={color} />
    </svg>
  )
}

/**
 * A slim crescent moon with a soft halo, lit from the lower right like
 * an evening moon. Cut from two circles, so the edge stays crisp at any size.
 */
export function CrescentMoon({ className, color = '#fbf0d6' }: OrnamentProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn('block h-auto overflow-visible', className)}>
      <defs>
        <radialGradient id={`h${id}`}>
          <stop offset="0.3" stopColor="#fbe3b0" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fbe3b0" stopOpacity="0" />
        </radialGradient>
        <mask id={`m${id}`}>
          <circle cx={60} cy={60} r={34} fill="white" />
          <circle cx={47} cy={49} r={31} fill="black" />
        </mask>
      </defs>
      <circle cx={64} cy={64} r={58} fill={`url(#h${id})`} />
      <circle cx={60} cy={60} r={34} fill={color} mask={`url(#m${id})`} />
    </svg>
  )
}
