import { motion, useReducedMotion, useScroll, type Variants } from 'motion/react'
import { useRef } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { type MusicNoteSpec, MusicNotes } from '@/components/ambient/MusicNotes'
import { Sparkle } from '@/components/decor/Ornaments'
import { RibbonCallout } from '@/components/decor/RibbonCallout'
import { Chapter } from '@/components/story/Chapter'
import { Parallax } from '@/components/story/Parallax'
import { DREAMS } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { DreamCard } from './DreamCard'
import { type FloatingLeafSpec, FloatingLeaves, LeafSprig } from './DreamDecor'
import { DreamPath } from './DreamPath'

/** Pools of colour across the page, like watercolour laid on wet paper. */
const WASHES = [
  'radial-gradient(34rem 24rem at 10% 12%, rgb(249 207 215 / 0.26), transparent 70%)',
  'radial-gradient(36rem 28rem at 94% 30%, rgb(220 209 244 / 0.36), transparent 70%)',
  'radial-gradient(32rem 26rem at 4% 58%, rgb(244 205 176 / 0.24), transparent 70%)',
  'radial-gradient(36rem 28rem at 96% 78%, rgb(241 215 156 / 0.22), transparent 70%)',
].join(', ')

/** Gold notes round the heading's corners. */
const HEADER_NOTES: MusicNoteSpec[] = [
  { left: '5%', top: '88%', size: 13, r0: -14, r1: -4, sway: '5px', dur: 8.5, delay: 1 },
  { left: '88%', top: '18%', size: 18, beamed: true, r0: 10, r1: 2, sway: '-6px', dur: 9.5, delay: 3 },
  { left: '20%', top: '16%', size: 15, beamed: true, r0: -8, r1: 4, sway: '6px', dur: 10, delay: 5, wide: true },
  { left: '78%', top: '76%', size: 14, r0: 12, r1: 4, sway: '-5px', dur: 9, delay: 2, wide: true },
]

/**
 * Leaves and notes round the cards' corners, on wide screens where there's
 * room beside them. Placed in a band a little wider than the cards, so
 * they stay near them on large screens.
 */
const STACK_LEAVES: FloatingLeafSpec[] = [
  { left: '6%', top: '6%', size: 32, tone: 'sage', sway: '8px', r0: -24, r1: -8, dur: 9, delay: 1, wide: true },
  { left: '91%', top: '27%', size: 27, tone: 'gold', sway: '-7px', r0: 150, r1: 166, dur: 10.5, delay: 4, wide: true },
  { left: '5%', top: '55%', size: 25, tone: 'gold', sway: '6px', r0: -12, r1: 6, dur: 8, delay: 2.5, wide: true },
  { left: '90%', top: '84%', size: 32, tone: 'sage', sway: '-8px', r0: 160, r1: 174, dur: 11, delay: 6, wide: true },
]
const STACK_NOTES: MusicNoteSpec[] = [
  { left: '12%', top: '30%', size: 15, r0: -12, r1: -3, sway: '5px', dur: 9, delay: 2, wide: true },
  { left: '86%', top: '58%', size: 17, beamed: true, r0: 8, r1: 1, sway: '-6px', dur: 10, delay: 4.5, wide: true },
  { left: '10%', top: '86%', size: 13, r0: -6, r1: 6, sway: '4px', dur: 8.5, delay: 1.5, wide: true },
]

/** Round the ribbon's corners. */
const CALLOUT_NOTES: MusicNoteSpec[] = [
  { left: '4%', top: '-18%', size: 14, r0: -12, r1: -2, sway: '5px', dur: 9, delay: 3 },
  { left: '92%', top: '96%', size: 16, beamed: true, r0: 8, r1: 0, sway: '-5px', dur: 10, delay: 1 },
]

const EASE = [0.22, 1, 0.36, 1] as const
const HEADER: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const LINE: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Chapter 03: her dreams, the future she is building. Three dreams in
 * storybook cards, stacked one above the next, with a golden path
 * weaving behind them that draws itself as the reader scrolls, and a
 * ribbon of closing words beneath.
 *
 * The page begins in the soft lavender Chapter 02 ends on, settles into
 * warm cream, and drifts to the lavender Chapter 04 begins with. Its page
 * runs straight on into Chapter 04's, so it doesn't recede as the reader
 * moves on (that would open a strip of sky between them).
 */
export function HerDreamsCareer({ chapter }: ChapterSceneProps) {
  const reduced = useReducedMotion()
  const stackRef = useRef<HTMLDivElement>(null)
  // Measured here, where the ref is attached, and handed to the path.
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start 62%', 'end 62%'] })

  return (
    <Chapter chapter={chapter} recede={false}>
      <div className="relative w-full pb-24 text-ink-800 md:pb-28">
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-[#FDF9F2] via-[#FAF3F9] to-[#F2E9F7]">
          {/* Picks up the lavender Chapter 02 ends on, so the two pages meet without a seam. */}
          <div className="absolute inset-x-0 top-0 h-80 bg-[linear-gradient(to_bottom,#e6ddf2,rgb(231_222_242/0.82)_22%,rgb(238_230_243/0.45)_55%,rgb(244_237_245/0))]" />
          <div className="absolute inset-0" style={{ background: WASHES }} />
          <Fireflies tone="day" count={14} mobileCount={8} sizeRange={[3, 7]} wander={34} yRange={[4, 96]} seed={0x0c03} />
        </div>

        {/* ── Heading ────────────────────────────────────────────── */}
        <div className="relative">
          <motion.header
            variants={HEADER}
            initial={reduced ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
            className="relative mx-auto max-w-3xl px-6 pt-16 pb-2 text-center md:pt-24"
          >
            {/* amber-800, a step deeper than amber-700/80, so the small capitals read clearly (WCAG AA). */}
            <motion.p variants={LINE} className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
              {DREAMS.eyebrow.text}
              <span aria-hidden className="tracking-normal">
                {' '}
                {DREAMS.eyebrow.emoji}
              </span>
            </motion.p>
            <motion.h2
              variants={LINE}
              id={`${chapter.id}-title`}
              className="mt-4 font-title text-4xl leading-[1.1] font-bold tracking-[0.06em] text-[#9A6F32] uppercase drop-shadow-[0_0_16px_rgb(241_215_156/0.6)] md:text-5xl"
            >
              {chapter.title}
            </motion.h2>
            <motion.p variants={LINE} className="mt-3 font-display text-lg text-[#4A3319] italic md:text-xl">
              {DREAMS.subtitle.text}
              <span aria-hidden className="not-italic">
                {' '}
                {DREAMS.subtitle.emoji}
              </span>
            </motion.p>
          </motion.header>

          {/* Its corners: leafy sprigs, gold notes and sparkles. */}
          <LeafSprig className="absolute top-12 -left-3 w-12 rotate-[34deg] sm:left-[3%] md:top-16 md:left-[9%] md:w-16" />
          <LeafSprig delay={3} className="absolute top-14 -right-3 w-11 -scale-x-100 rotate-[-34deg] sm:right-[3%] md:top-20 md:right-[9%] md:w-[3.75rem]" />
          <Parallax depth={-0.3} className="pointer-events-none absolute inset-0">
            <MusicNotes notes={HEADER_NOTES} />
            <Sparkle className="sparkle-twinkle absolute top-[34%] left-[17%] w-3 [--delay:-1s] md:left-[25%]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[60%] right-[15%] w-3.5 [--delay:-2.2s] md:right-[24%]" color={palette.gold[500]} />
          </Parallax>
        </div>

        {/* ── Three dreams, and the golden path weaving behind them ── */}
        <div ref={stackRef} className="relative isolate px-5 pt-14 pb-16 sm:px-8 md:pt-16 md:pb-20">
          <DreamPath containerRef={stackRef} progress={scrollYProgress} />
          <ol aria-label={`${chapter.title}, step by step`} className="relative mx-auto flex max-w-xl flex-col gap-14 md:gap-20">
            {DREAMS.milestones.map((dream) => (
              <DreamCard key={dream.id} dream={dream} />
            ))}
          </ol>
          <Parallax depth={0.25} className="pointer-events-none absolute inset-y-0 inset-x-[max(0px,calc(50%-28rem))] -z-10">
            <FloatingLeaves leaves={STACK_LEAVES} />
            <MusicNotes notes={STACK_NOTES} />
            <Sparkle className="sparkle-twinkle absolute top-[16%] right-[9%] hidden w-3 [--delay:-0.6s] md:block" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[44%] left-[9%] hidden w-3.5 [--delay:-1.9s] md:block" color={palette.gold[500]} />
            <Sparkle className="sparkle-twinkle absolute top-[72%] right-[11%] hidden w-3 [--delay:-2.8s] md:block" color={palette.gold[400]} />
          </Parallax>
        </div>

        {/* ── Closing words ──────────────────────────────────────── */}
        <div className="relative mt-6 md:mt-10">
          <RibbonCallout text={DREAMS.callout} tails="cream" />
          <Parallax depth={-0.2} className="pointer-events-none absolute inset-0">
            <MusicNotes notes={CALLOUT_NOTES} />
            <Sparkle className="sparkle-twinkle absolute -top-8 right-[10%] w-3 [--delay:-1.4s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute -bottom-10 left-[14%] w-3.5 [--delay:-2.5s]" color={palette.gold[500]} />
          </Parallax>
        </div>
      </div>
    </Chapter>
  )
}
