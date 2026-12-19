import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { MOODS, type MoodId } from '@/theme/moods'

interface PortraitArchProps {
  mood: MoodId
  /** The picture. It should fill the frame, e.g. <NilaFigure fill />. */
  children: ReactNode
  /** Soft coloured glow behind the frame. Turn off if the scene draws its own. */
  glow?: boolean
  className?: string
}

/**
 * An arched storybook window (3:4) that frames Nila's illustration. The
 * window's edges take the chapter's mood so the picture sits inside the
 * night scene instead of floating on top of it.
 */
export function PortraitArch({ mood, children, glow = true, className }: PortraitArchProps) {
  return (
    <div className={cn('relative', className)}>
      {glow && (
        <div aria-hidden className="absolute -inset-6 rounded-full opacity-80 blur-3xl" style={{ background: MOODS[mood].glow }} />
      )}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-gold-300/45 shadow-[0_30px_80px_-30px_rgb(8_8_26/0.85)]">
        <div aria-hidden className="absolute inset-0" style={{ background: MOODS[mood].sky }} />
        {children}
        {/* Blend the bottom of the picture into the dusk palette. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight-900/45 to-transparent"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2 rounded-t-[999px] rounded-b-[22px] border border-gold-300/30"
      />
    </div>
  )
}
