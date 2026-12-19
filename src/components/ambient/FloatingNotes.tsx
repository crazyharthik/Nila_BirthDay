import { memo } from 'react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'

export interface NoteSpec {
  left: string
  top: string
  /** Width in px. */
  size: number
  /** Sideways sway at the top of each float (CSS length). */
  sway: string
  /** Tilt at rest and at the top of each float, degrees. */
  r0: number
  r1: number
  /** Seconds per float. */
  dur: number
  delay: number
  /** Only from the `sm` breakpoint up. */
  wide?: boolean
}

const DEFAULT_NOTES: NoteSpec[] = [
  { left: '4%', top: '36%', size: 26, sway: '6px', r0: -14, r1: -6, dur: 8, delay: 1 },
  { left: '87%', top: '13%', size: 24, sway: '-6px', r0: 10, r1: 3, dur: 9.5, delay: 4 },
  { left: '9%', top: '60%', size: 22, sway: '5px', r0: 8, r1: 15, dur: 10.5, delay: 2.5, wide: true },
]

/** A small handwritten note, its writing only suggested by pencil squiggles. */
function PaperNote() {
  return (
    <svg viewBox="0 0 40 34" className="block h-auto w-full overflow-visible">
      <path d="M3 4 L36 2.5 L37.5 29 Q20 31.5 4.5 31 Z" fill="#fbf1de" />
      <path d="M30 30.2 L37.5 29 L36.6 23 Z" fill="#e8d6b6" />
      <path
        d="M8 11 q2.5 -2 5 0 t5 0 t5 0 t5 0 M8 17 q2.5 -2 5 0 t5 0 t5 0 t4 0 M8 23 q2.5 -2 5 0 t5 0 t3 0"
        fill="none"
        stroke="#b49572"
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <rect x={14} y={-1.5} width={12} height={5} rx={0.8} fill="#dcd1f4" opacity={0.75} transform="rotate(-4 20 1)" />
    </svg>
  )
}

/**
 * Soft, translucent paper notes floating in the evening air: a slow sway
 * and tilt in CSS (transform only); wrap in a parallax layer for scroll
 * drift. They never carry real text, only the suggestion of handwriting.
 */
export const FloatingNotes = memo(function FloatingNotes({
  notes = DEFAULT_NOTES,
  className,
}: {
  notes?: readonly NoteSpec[]
  className?: string
}) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {notes.map((n, i) => (
        <div
          key={i}
          className={cn('absolute opacity-70', n.wide && 'hidden sm:block')}
          style={{ left: n.left, top: n.top, width: n.size }}
        >
          <div
            className="note-float drop-shadow-[0_0_8px_rgb(255_232_190/0.5)]"
            style={cssVars({
              '--sway': n.sway,
              '--r0': `${n.r0}deg`,
              '--r1': `${n.r1}deg`,
              '--dur': `${n.dur}s`,
              '--delay': `${-n.delay}s`,
            })}
          >
            <PaperNote />
          </div>
        </div>
      ))}
    </div>
  )
})
