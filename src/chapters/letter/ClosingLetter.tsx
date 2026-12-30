import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Sparkle } from '@/components/decor/Ornaments'
import { Chapter } from '@/components/story/Chapter'
import { Parallax } from '@/components/story/Parallax'
import { LETTER } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { WaxSealEnvelope } from './WaxSealEnvelope'

/** Pools of colour across the page, like watercolour laid on wet paper. */
const WASHES = [
  'radial-gradient(32rem 24rem at 12% 34%, rgb(241 215 156 / 0.2), transparent 70%)',
  'radial-gradient(34rem 26rem at 88% 60%, rgb(232 196 224 / 0.22), transparent 70%)',
].join(', ')

const EASE = [0.22, 1, 0.36, 1] as const
const HEADER: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const LINE: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Chapter 06, the last: a letter for the journey ahead, sealed in a cream
 * envelope with golden wax until she opens it, and one quiet closing line.
 *
 * The page begins in the soft lavender Chapter 05 ends on, warms to cream,
 * and at its foot dissolves into the night sky behind the story.
 */
export function ClosingLetter({ chapter }: ChapterSceneProps) {
  const reduced = useReducedMotion()

  return (
    <Chapter chapter={chapter}>
      <div className="relative w-full pb-[18rem] text-ink-800">
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-x-0 top-0 bottom-[14rem] -z-20 bg-gradient-to-b from-[#F2E9F7] via-[#FAF3F9] to-[#FDF9F2]">
          <div className="absolute inset-0" style={{ background: WASHES }} />
          {/* Picks up the lavender Chapter 05 ends on, so the two pages meet without a seam (over the washes, so none tints the join). */}
          <div className="absolute inset-x-0 top-0 h-72 bg-[linear-gradient(to_bottom,#f2e9f7,rgb(243_234_246/0.7)_35%,rgb(246_239_246/0))]" />
          <Fireflies tone="day" count={9} mobileCount={5} sizeRange={[3, 6]} wander={30} yRange={[4, 96]} seed={0x0c06} />
        </div>
        {/* The foot of the page fades into the night sky behind the story. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-20 h-[14rem] bg-[linear-gradient(to_bottom,#fdf9f2,rgb(253_249_242/0.55)_45%,rgb(253_249_242/0))]"
        />

        {/* ── Heading ────────────────────────────────────────────── */}
        <div className="relative">
          <motion.header
            variants={HEADER}
            initial={reduced ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
            className="relative mx-auto max-w-3xl px-6 pt-16 text-center md:pt-24"
          >
            {/* amber-800, a step deeper than amber-700/80, so the small capitals read clearly (WCAG AA). */}
            <motion.p variants={LINE} className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
              <span aria-hidden className="mr-1.5 tracking-normal">
                {LETTER.eyebrow.emoji}
              </span>
              {LETTER.eyebrow.text}
              <span aria-hidden className="ml-1 tracking-normal">
                {LETTER.eyebrow.emoji}
              </span>
            </motion.p>
            <motion.h2
              variants={LINE}
              id={`${chapter.id}-title`}
              className="mt-4 font-display text-3xl leading-tight font-bold text-balance text-[#9A6F32] drop-shadow-[0_0_16px_rgb(241_215_156/0.6)] md:text-4xl"
            >
              {chapter.title}
            </motion.h2>
            <motion.p variants={LINE} className="mx-auto mt-3 max-w-md font-display text-base text-balance text-[#5C401F]/80 italic md:text-lg">
              {LETTER.subtitle}
            </motion.p>
          </motion.header>

          <Parallax depth={-0.3} className="pointer-events-none absolute inset-0">
            <Sparkle className="sparkle-twinkle absolute top-[38%] left-[12%] w-3 [--delay:-0.4s] md:left-[24%]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[22%] right-[14%] w-3.5 [--delay:-1.7s] md:right-[26%]" color={palette.gold[500]} />
          </Parallax>
        </div>

        {/* ── The envelope and the letter ────────────────────────── */}
        <div className="relative mx-auto max-w-3xl px-5 pt-5 sm:px-8">
          <WaxSealEnvelope />
        </div>

        {/* ── The last line ──────────────────────────────────────── */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mx-auto mt-12 max-w-md px-6 text-center font-display text-sm text-balance text-[#5C401F]/80 italic md:mt-14 md:text-base"
        >
          {LETTER.closingLine}
        </motion.p>
      </div>
    </Chapter>
  )
}
