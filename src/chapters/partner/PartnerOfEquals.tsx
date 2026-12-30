import { ChefHat, Guitar, Sunset } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { type MusicNoteSpec, MusicNotes } from '@/components/ambient/MusicNotes'
import { Sparkle } from '@/components/decor/Ornaments'
import { RibbonCallout } from '@/components/decor/RibbonCallout'
import { Chapter } from '@/components/story/Chapter'
import { Parallax } from '@/components/story/Parallax'
import { PARTNER } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { ConcertCard } from './ConcertCard'
import { MomentCard } from './PartnerCard'
import { PAIR_ART_SIZES, WIDE_ART_SIZES } from './partnerArt'
import { ValuesGrid } from './ValuesGrid'

/** Pools of colour across the page, like watercolour laid on wet paper. */
const WASHES = [
  'radial-gradient(34rem 26rem at 90% 18%, rgb(246 200 196 / 0.24), transparent 70%)',
  'radial-gradient(36rem 28rem at 6% 46%, rgb(241 215 156 / 0.22), transparent 70%)',
  'radial-gradient(34rem 26rem at 94% 72%, rgb(220 209 244 / 0.3), transparent 70%)',
].join(', ')

/** Gold notes near the heading's corners. */
const HEADER_NOTES: MusicNoteSpec[] = [
  { left: '84%', top: '30%', size: 18, r0: -10, r1: -2, sway: '5px', dur: 8, delay: 1 },
  { left: '9%', top: '62%', size: 20, beamed: true, r0: 8, r1: 14, sway: '-6px', dur: 9.4, delay: 3 },
  { left: '22%', top: '16%', size: 15, r0: 6, r1: -2, sway: '4px', dur: 8.6, delay: 5, color: palette.gold[400], wide: true },
]

const EASE = [0.22, 1, 0.36, 1] as const
const HEADER: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const LINE: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Chapter 05: a partner of equals. The concert as a layered cinema card,
 * the two cooking days side by side, the weekend getaway, evenings of
 * songs and honest talks, how her life partner should be, and a ribbon of
 * closing words.
 *
 * The page begins in the soft lavender Chapter 04 ends on, settles into
 * warm cream, and drifts to the lavender Chapter 06 begins with. Its page
 * runs straight on into Chapter 06's, so it doesn't recede as the reader
 * moves on (that would open a strip of sky between them).
 */
export function PartnerOfEquals({ chapter }: ChapterSceneProps) {
  const reduced = useReducedMotion()

  return (
    <Chapter chapter={chapter} recede={false}>
      <div className="relative w-full pb-24 text-ink-800 md:pb-28">
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-b from-[#FDF9F2] via-[#FAF3F9] to-[#F2E9F7]">
          <div className="absolute inset-0" style={{ background: WASHES }} />
          {/* Picks up the lavender Chapter 04 ends on, so the two pages meet without a seam (over the washes, so none tints the join). */}
          <div className="absolute inset-x-0 top-0 h-80 bg-[linear-gradient(to_bottom,#f2e9f7,rgb(243_234_246/0.82)_22%,rgb(246_239_246/0.45)_55%,rgb(250_244_246/0))]" />
          <Fireflies tone="day" count={10} mobileCount={6} sizeRange={[3, 7]} wander={34} yRange={[4, 96]} seed={0x0c05} />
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
              <span aria-hidden className="mr-1.5 tracking-normal">
                {PARTNER.eyebrow.emoji}
              </span>
              {PARTNER.eyebrow.text}
              <span aria-hidden className="ml-1 tracking-normal">
                {PARTNER.eyebrow.emoji}
              </span>
            </motion.p>
            <motion.h2
              variants={LINE}
              id={`${chapter.id}-title`}
              className="mt-4 font-title text-4xl leading-[1.12] font-bold tracking-[0.05em] text-balance text-[#9A6F32] uppercase drop-shadow-[0_0_16px_rgb(241_215_156/0.6)] md:text-5xl"
            >
              {chapter.title}
            </motion.h2>
            <motion.p variants={LINE} className="mt-3 font-display text-lg text-balance text-[#4A3319] italic md:text-xl">
              {PARTNER.subtitle}
            </motion.p>
          </motion.header>

          <Parallax depth={-0.3} className="pointer-events-none absolute inset-0">
            <MusicNotes notes={HEADER_NOTES} />
            <Sparkle className="sparkle-twinkle absolute top-[24%] right-[16%] w-3 [--delay:-1s] md:right-[24%]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[84%] left-[20%] w-3.5 [--delay:-2.2s] md:left-[28%]" color={palette.gold[500]} />
          </Parallax>
        </div>

        {/* ── The concert, the two days, the getaway, the evenings, how he should be ── */}
        <div className="relative mx-auto flex max-w-4xl flex-col gap-14 px-5 pt-12 pb-16 sm:px-8 md:gap-20 md:pt-16">
          <div className="mx-auto w-full max-w-3xl">
            <ConcertCard />
          </div>

          <div className="grid gap-14 md:grid-cols-2 md:gap-8">
            {PARTNER.days.map((day) => (
              <MomentCard key={day.id} moment={day} icon={ChefHat} sizes={PAIR_ART_SIZES} />
            ))}
          </div>

          <MomentCard moment={PARTNER.getaway} icon={Sunset} sizes={WIDE_ART_SIZES} className="mx-auto w-full max-w-3xl" />

          <MomentCard moment={PARTNER.evenings} icon={Guitar} sizes={WIDE_ART_SIZES} className="mx-auto w-full max-w-3xl" />

          <ValuesGrid />

          <Parallax depth={0.25} className="pointer-events-none absolute inset-y-0 inset-x-[max(0px,calc(50%-34rem))] -z-10 hidden lg:block">
            <Sparkle className="sparkle-twinkle absolute top-[14%] left-[1%] w-3 [--delay:-0.6s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[48%] right-[1%] w-3.5 [--delay:-1.9s]" color={palette.gold[500]} />
            <Sparkle className="sparkle-twinkle absolute top-[82%] left-[2%] w-3 [--delay:-2.8s]" color={palette.gold[400]} />
          </Parallax>
        </div>

        {/* ── Closing words ──────────────────────────────────────── */}
        <div className="relative mt-4 md:mt-8">
          <RibbonCallout text={PARTNER.callout.text} emoji={PARTNER.callout.emoji} tails="blush" />
          <Parallax depth={-0.2} className="pointer-events-none absolute inset-0">
            <Sparkle className="sparkle-twinkle absolute -top-8 right-[10%] w-3 [--delay:-1.4s]" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute -bottom-10 left-[14%] w-3.5 [--delay:-2.5s]" color={palette.gold[500]} />
          </Parallax>
        </div>
      </div>
    </Chapter>
  )
}
