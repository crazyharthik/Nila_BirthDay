import { memo } from 'react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import { palette } from '@/theme/palette'

/**
 * Gold music notes floating on the air (Chapters 02 and 03). aria-hidden:
 * they decorate, they don't carry meaning.
 */

export interface MusicNoteSpec {
  left: string
  top: string
  /** Width in px. */
  size: number
  beamed?: boolean
  /** Tilt at rest and at the top of each float, degrees. */
  r0: number
  r1: number
  sway: string
  dur: number
  delay: number
  color?: string
  /** Only from the `md` breakpoint up. */
  wide?: boolean
}

/** A gold music note: a single quaver, or two beamed together. */
export function NoteGlyph({ beamed, color }: { beamed?: boolean; color: string }) {
  return beamed ? (
    <svg viewBox="0 0 28 26" className="block h-auto w-full overflow-visible">
      <path d="M9 20 V5 L25 2 V17" fill="none" stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
      <path d="M9 5 L25 2 V6 L9 9 Z" fill={color} />
      <ellipse cx={5.6} cy={20.4} rx={4.2} ry={3.2} transform="rotate(-22 5.6 20.4)" fill={color} />
      <ellipse cx={21.6} cy={17.4} rx={4.2} ry={3.2} transform="rotate(-22 21.6 17.4)" fill={color} />
    </svg>
  ) : (
    <svg viewBox="0 0 20 26" className="block h-auto w-full overflow-visible">
      <path d="M10 21 V2.5 C11.5 6.5 17.5 7.5 16.5 13.5" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <ellipse cx={6.6} cy={21.2} rx={4.4} ry={3.3} transform="rotate(-22 6.6 21.2)" fill={color} />
    </svg>
  )
}

/**
 * Music notes floating on the air, each swaying and tilting on its own
 * slow loop (CSS, transform only). Place inside a positioned box; wrap in
 * a <Parallax> layer for scroll drift.
 */
export const MusicNotes = memo(function MusicNotes({ notes, className }: { notes: readonly MusicNoteSpec[]; className?: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0', className)}>
      {notes.map((n, i) => (
        <div
          key={i}
          className={cn('absolute', n.wide && 'hidden md:block')}
          style={{ left: n.left, top: n.top, width: n.size }}
        >
          <div
            className="note-float drop-shadow-[0_0_6px_rgb(241_215_156/0.9)]"
            style={cssVars({
              '--sway': n.sway,
              '--r0': `${n.r0}deg`,
              '--r1': `${n.r1}deg`,
              '--dur': `${n.dur}s`,
              '--delay': `${-n.delay}s`,
            })}
          >
            <NoteGlyph beamed={n.beamed} color={n.color ?? palette.gold[500]} />
          </div>
        </div>
      ))}
    </div>
  )
})
