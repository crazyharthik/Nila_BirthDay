import { motion, useReducedMotion, useScroll, type Variants } from 'motion/react'
import { useRef } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Sparkle } from '@/components/decor/Ornaments'
import { RibbonCallout } from '@/components/decor/RibbonCallout'
import { Chapter } from '@/components/story/Chapter'
import { Parallax } from '@/components/story/Parallax'
import { TRAVEL } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { FlightPath } from './FlightPath'
import { Postcard } from './Postcard'
import { CompassRose, type PaperPlaneSpec, PaperPlanes } from './TravelDecor'

/** Pools of colour across the page, like watercolour laid on wet paper. */
const WASHES = [
  'radial-gradient(34rem 24rem at 92% 10%, rgb(244 205 176 / 0.24), transparent 70%)',
  'radial-gradient(36rem 28rem at 6% 32%, rgb(200 228 230 / 0.3), transparent 70%)',
  'radial-gradient(34rem 26rem at 96% 60%, rgb(220 209 244 / 0.32), transparent 70%)',
  'radial-gradient(36rem 28rem at 4% 84%, rgb(241 215 156 / 0.22), transparent 70%)',
].join(', ')

/** Paper airplanes near the heading's corners. */
const HEADER_PLANES: PaperPlaneSpec[] = [
  { left: '80%', top: '26%', size: 30, sway: '-8px', r0: -8, r1: 2, dur: 9, delay: 1 },
  { left: '9%', top: '74%', size: 24, sway: '7px', r0: 6, r1: -4, dur: 10.5, delay: 4, flip: true },
  { left: '24%', top: '14%', size: 20, sway: '6px', r0: -4, r1: 6, dur: 11, delay: 2.5, wide: true },
]

/** Beside the postcards, on wide screens where there's room. */
const STACK_PLANES: PaperPlaneSpec[] = [
  { left: '88%', top: '9%', size: 26, sway: '-7px', r0: -10, r1: 0, dur: 10, delay: 3 },
  { left: '6%', top: '58%', size: 22, sway: '6px', r0: 4, r1: -6, dur: 9.5, delay: 6, flip: true },
  { left: '90%', top: '82%', size: 20, sway: '-6px', r0: -6, r1: 4, dur: 11.5, delay: 1.5 },
]

const EASE = [0.22, 1, 0.36, 1] as const
const HEADER: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const LINE: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Chapter 04: the places she dreams of exploring. Four postcards
 * (Lakshadweep, Kashmir, Manali, and beyond India), each with a live sky
 * over its picture, a golden dashed flight path that draws itself between
 * them as the reader scrolls, and a ribbon of closing words.
 *
 * The page begins in the soft lavender Chapter 03 ends on, settles into
 * warm cream, drifts to lavender again, and at its foot dissolves into
 * the night sky behind the story.
 */
export function ExploringSection({ chapter }: ChapterSceneProps) {
  const reduced = useReducedMotion()
  const stackRef = useRef<HTMLDivElement>(null)
  // Measured here, where the ref is attached, and handed to the path.
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start 62%', 'end 62%'] })

  return (
    <Chapter chapter={chapter}>
      <div className="relative w-full pb-[18rem] text-ink-800">
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-x-0 top-0 bottom-[14rem] -z-20 bg-gradient-to-b from-[#FDF9F2] via-[#FAF3F9] to-[#F2E9F7]">
          <div className="absolute inset-0" style={{ background: WASHES }} />
          {/* Picks up the lavender Chapter 03 ends on, so the two pages meet without a seam (over the washes, so none tints the join). */}
          <div className="absolute inset-x-0 top-0 h-80 bg-[linear-gradient(to_bottom,#f2e9f7,rgb(243_234_246/0.82)_22%,rgb(246_239_246/0.45)_55%,rgb(250_244_246/0))]" />
          <Fireflies tone="day" count={14} mobileCount={8} sizeRange={[3, 7]} wander={34} yRange={[4, 96]} seed={0x0c04} />
        </div>
        {/* The foot of the page fades into the night sky behind the story. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-20 h-[14rem] bg-[linear-gradient(to_bottom,#f2e9f7,rgb(242_233_247/0.55)_45%,rgb(242_233_247/0))]"
        />

        {/* ── Heading ────────────────────────────────────────────── */}
        <div className="relative">
          <motion.header
            variants={HEADER}
            initial={reduced ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.6 }}
            className="relative mx-auto max-w-3xl px-6 pt-16 pb-4 text-center md:pt-24"
          >
            {/* amber-800, a step deeper than amber-700/80, so the small capitals read clearly (WCAG AA). */}
            <motion.p variants={LINE} className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
              <span aria-hidden className="mr-1.5 tracking-normal">
                {TRAVEL.eyebrow.emoji}
              </span>
              {TRAVEL.eyebrow.text}
              <span aria-hidden className="ml-1 tracking-normal">
                {TRAVEL.eyebrow.emoji}
              </span>
            </motion.p>
            <motion.h2
              variants={LINE}
              id={`${chapter.id}-title`}
              className="mt-4 text-center font-title text-4xl leading-[1.12] font-bold tracking-[0.05em] text-balance text-[#9A6F32] uppercase drop-shadow-[0_0_16px_rgb(241_215_156/0.6)] md:text-5xl"
            >
              {chapter.title}
            </motion.h2>
          </motion.header>

          {/* Its corners: compass roses, paper airplanes and sparkles. */}
          <CompassRose spin className="absolute top-10 -left-5 w-16 opacity-70 sm:left-[3%] md:top-14 md:left-[8%] md:w-24" />
          <CompassRose className="absolute top-[58%] -right-4 w-12 opacity-60 sm:right-[4%] md:right-[11%] md:w-16" />
          <Parallax depth={-0.3} className="pointer-events-none absolute inset-0">
            <PaperPlanes planes={HEADER_PLANES} />
            <Sparkle className="sparkle-twinkle absolute top-[30%] right-[20%] w-3 [--delay:-1s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[86%] left-[26%] w-3.5 [--delay:-2.2s]" color={palette.gold[500]} />
          </Parallax>
        </div>

        {/* ── Four postcards, and the flight path between them ────── */}
        <div ref={stackRef} className="relative isolate px-5 pt-16 pb-20 sm:px-8 md:pt-20">
          <FlightPath containerRef={stackRef} progress={scrollYProgress} />
          <ol aria-label={`${chapter.title}: four places`} className="relative mx-auto flex max-w-6xl flex-col gap-16 md:gap-20 lg:gap-0">
            {TRAVEL.destinations.map((destination, i) => (
              <Postcard key={destination.id} destination={destination} index={i} />
            ))}
          </ol>
          <Parallax depth={0.25} className="pointer-events-none absolute inset-y-0 inset-x-[max(0px,calc(50%-38rem))] -z-10 hidden lg:block">
            <PaperPlanes planes={STACK_PLANES} />
            <CompassRose className="absolute top-[34%] right-[1%] w-14 opacity-50" />
            <CompassRose spin className="absolute top-[70%] left-[1%] w-12 opacity-45" />
            <Sparkle className="sparkle-twinkle absolute top-[20%] left-[3%] w-3 [--delay:-0.6s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[52%] right-[3%] w-3.5 [--delay:-1.9s]" color={palette.gold[500]} />
          </Parallax>
        </div>

        {/* ── Closing words ──────────────────────────────────────── */}
        <div className="relative mt-4 md:mt-8">
          <RibbonCallout text={TRAVEL.callout.text} emoji={TRAVEL.callout.emoji} tails="cream" />
          <Parallax depth={-0.2} className="pointer-events-none absolute inset-0">
            <PaperPlanes planes={[{ left: '6%', top: '-30%', size: 22, sway: '6px', r0: -6, r1: 4, dur: 10, delay: 2 }]} />
            <Sparkle className="sparkle-twinkle absolute -top-8 right-[10%] w-3 [--delay:-1.4s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute -bottom-10 left-[14%] w-3.5 [--delay:-2.5s]" color={palette.gold[500]} />
          </Parallax>
        </div>
      </div>
    </Chapter>
  )
}
