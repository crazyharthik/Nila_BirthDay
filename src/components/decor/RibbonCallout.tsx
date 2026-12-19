import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import { Flourish, Sparkle } from '@/components/decor/Ornaments'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

const EASE = [0.22, 1, 0.36, 1] as const

/** Colours of the ribbon tails: top and bottom of their gradient. */
const TAILS = {
  blush: [palette.blush[100], palette.blush[200]],
  cream: [palette.cream[100], palette.cream[200]],
} as const

export type RibbonTone = keyof typeof TAILS

interface RibbonCalloutProps {
  text: string
  /** An emoji framing the words on both sides (decoration: screen readers skip it). */
  emoji?: string
  /** Colour of the ribbon tails behind the panel. */
  tails?: RibbonTone
}

/**
 * A chapter's closing words on an ornamental ribbon: a cream panel with
 * a double gold edge and curled gold corners, ribbon tails folding out
 * behind it on either side, and a small gold medallion at its crown.
 */
export function RibbonCallout({ text, emoji, tails = 'blush' }: RibbonCalloutProps) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative mx-auto max-w-[46rem] px-8 sm:px-14 md:px-20"
    >
      <RibbonTail tone={tails} className="left-0" />
      <RibbonTail tone={tails} className="right-0 scale-x-[-1]" />

      <div className="relative rounded-[1.4rem] bg-[linear-gradient(180deg,#fffaf3,#fdf0ea)] px-6 pt-11 pb-8 text-center shadow-[0_22px_44px_-24px_rgb(90_61_38/0.55)] ring-1 ring-gold-400/80 sm:px-10 md:px-14 md:pt-12 md:pb-9">
        <div aria-hidden className="pointer-events-none absolute inset-[6px] rounded-[1.05rem] border border-gold-300" />
        <Corner className="top-2.5 left-2.5" />
        <Corner className="top-2.5 right-2.5 scale-x-[-1]" />
        <Corner className="bottom-2.5 left-2.5 scale-y-[-1]" />
        <Corner className="right-2.5 bottom-2.5 scale-[-1]" />

        {/* The medallion at its crown. */}
        <span
          aria-hidden
          className="absolute -top-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full bg-cream-50 shadow-[0_8px_18px_-10px_rgb(90_61_38/0.6)] ring-2 ring-gold-400"
        >
          <span className="soft-breathe absolute inset-1 rounded-full bg-[radial-gradient(circle,rgb(241_215_156/0.8),rgb(241_215_156/0)_70%)]" />
          <Sparkle className="relative w-5" color={palette.gold[500]} />
        </span>

        <p className="relative font-display text-[clamp(1.2rem,4.8vw,1.8rem)] leading-snug font-normal text-balance text-ink-700 italic">
          {emoji && (
            <span aria-hidden className="not-italic">
              {emoji}{' '}
            </span>
          )}
          {text}
          {emoji && (
            <span aria-hidden className="not-italic">
              {' '}
              {emoji}
            </span>
          )}
        </p>
        <Flourish className="mx-auto mt-5 w-32 md:w-40" color={palette.gold[500]} />
      </div>
    </motion.div>
  )
}

/** One ribbon tail, notched at its outer end; the panel covers its inner end. */
function RibbonTail({ tone, className }: { tone: RibbonTone; className?: string }) {
  const [top, bottom] = TAILS[tone]
  const fill = `ribbon${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg
      viewBox="0 0 80 60"
      aria-hidden
      className={cn('absolute top-1/2 h-14 w-16 -translate-y-1/2 sm:h-16 sm:w-24 md:h-[4.5rem] md:w-28', className)}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <path d="M80 6 H2 L16 30 L2 54 H80 Z" fill={`url(#${fill})`} stroke={palette.gold[400]} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M80 12 H13 M80 48 H13" stroke={palette.gold[500]} strokeWidth={0.9} strokeDasharray="3 3" fill="none" />
    </svg>
  )
}

/** A curled gold corner ornament (drawn for the top-left; mirror it for the others). */
function Corner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" aria-hidden className={cn('pointer-events-none absolute w-6 md:w-7', className)} fill="none">
      <path d="M3 22 V10 C3 6 6 3 10 3 H22" stroke={palette.gold[500]} strokeWidth={1.3} strokeLinecap="round" />
      <path d="M8 16 C8 11 11 8 16 8" stroke={palette.gold[400]} strokeWidth={1.1} strokeLinecap="round" />
      <circle cx={8} cy={8} r={1.7} fill={palette.gold[500]} />
    </svg>
  )
}
