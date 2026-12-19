import { motion } from 'motion/react'
import type { MemoryNoteContent } from '@/content/types'
import { cn } from '@/lib/cn'
import { settle } from '@/lib/motion'

const TAPE = {
  lavender: 'bg-lavender-300/70',
  blush: 'bg-blush-300/70',
  gold: 'bg-gold-300/70',
} as const

interface MemoryNoteProps {
  note: MemoryNoteContent
  /** Resting rotation in degrees, for a hand-placed look. */
  tilt?: number
  tape?: keyof typeof TAPE
  className?: string
}

const SHOW_DRAFT_MARKS = import.meta.env.DEV

/** A small handwritten note on paper, taped into the storybook. */
export function MemoryNote({ note, tilt = -2, tape = 'lavender', className }: MemoryNoteProps) {
  const draft = note.placeholder && SHOW_DRAFT_MARKS
  return (
    <motion.figure
      initial={{ opacity: 0, y: 30, rotate: tilt * 2.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.5 }}
      transition={settle}
      className={cn(
        'paper relative w-full max-w-xs rounded-[3px] px-6 pt-8 pb-5 text-midnight-800',
        'shadow-[0_18px_40px_-12px_rgb(8_8_26/0.6)]',
        draft && 'outline-2 outline-offset-4 outline-blush-400/80 outline-dashed',
        className,
      )}
    >
      <span
        aria-hidden
        className={cn('absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-3 rounded-[2px]', TAPE[tape])}
      />
      <blockquote className="font-hand text-[1.65rem] leading-[1.15]">{note.text}</blockquote>
      {note.caption && (
        <figcaption className="mt-3 text-right font-hand text-xl text-midnight-500">— {note.caption}</figcaption>
      )}
      {draft && (
        <span className="absolute -right-2 -bottom-3 rounded-full bg-blush-400 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-midnight-900 uppercase">
          placeholder
        </span>
      )}
    </motion.figure>
  )
}
