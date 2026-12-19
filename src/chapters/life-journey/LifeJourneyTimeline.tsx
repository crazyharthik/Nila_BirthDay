import { useRef } from 'react'
import { FlyingButterfly } from '@/components/ambient/Butterfly'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Flourish, Sparkle } from '@/components/decor/Ornaments'
import { Chapter } from '@/components/story/Chapter'
import { LIFE_JOURNEY } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { TimelineMilestone } from './TimelineMilestone'
import { TimelinePathSVG } from './TimelinePathSVG'

/**
 * The page behind the chapter. It begins in the colour the opening
 * painting ends on (its dark foliage, sampled), warms through the sunset
 * peach into cream, and drifts to the soft lavender Chapter 02 begins
 * with, so one page runs on into the next.
 */
const CANVAS = [
  'linear-gradient(180deg,',
  '#283333 0, #3a383b 2.5rem, #6b5250 6rem, #b47f69 9.5rem, #e4ab8a 12.5rem, #f4cdb0 15rem,',
  '#faead8 18rem, #fbf3e8 22rem, #fbf2ea 45%, #f3ecf3 75%, #e8e0f3 100%)',
].join(' ')

/**
 * The chapter tucks this far up behind the opening (`--seam`). As the
 * reader scrolls on, the opening eases back (shrinking and fading, see
 * <Chapter>), and the strip it uncovers shows this chapter's first colour
 * rather than a line of night sky. A matching negative scroll margin keeps
 * "Let's Begin" and the chapter links landing exactly where the page starts.
 */
const SEAM = '-z-10 [--seam:max(7svh,2.5rem)] mt-[calc(-1*var(--seam))] scroll-mt-[calc(-1*var(--seam))]'

/**
 * Chapter 01: her life so far, as a winding golden path through six milestones.
 * The page runs straight on into Chapter 02's, so it doesn't recede as the
 * reader moves on (that would open a strip of night sky between them).
 */
export function LifeJourneyTimeline({ chapter }: ChapterSceneProps) {
  const timeline = useRef<HTMLDivElement>(null)

  return (
    <Chapter chapter={chapter} className={SEAM} recede={false}>
      <div className="relative w-full pt-[var(--seam)] pb-24 text-ink-800 md:pb-28">
        {/* Behind the opening's foot: its last colour, for the seam. */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-20 h-[var(--seam)] bg-[#283333]" />
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-x-0 top-[var(--seam)] bottom-0 -z-20" style={{ background: CANVAS }}>
          {/* Last light of the sunset, where the opening's horizon was. */}
          <div className="absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_80%_14rem_at_50%_13rem,rgb(255_214_170/0.55),rgb(255_214_170/0))]" />
          {/* Soft washes of blush and lavender down the page. */}
          <div className="absolute inset-0 bg-[radial-gradient(40rem_30rem_at_8%_28%,rgb(249_207_215/0.28),transparent_70%),radial-gradient(42rem_32rem_at_95%_52%,rgb(220_209_244/0.4),transparent_70%),radial-gradient(40rem_30rem_at_5%_78%,rgb(249_207_215/0.25),transparent_70%)]" />
          {/* Golden dust still glowing as dusk turns to page. */}
          <div className="absolute inset-x-0 top-0 h-[15rem]">
            <Fireflies count={14} mobileCount={8} sizeRange={[3, 7]} wander={30} yRange={[8, 85]} seed={0x0c01} />
          </div>
        </div>

        {/* ── Heading ────────────────────────────────────────────── */}
        <header className="relative mx-auto max-w-3xl px-6 pt-[14.5rem] pb-14 text-center md:pt-[15.5rem] md:pb-24">
          <h2 id={`${chapter.id}-title`} className="flex flex-col items-center">
            <span className="text-[0.72rem] font-bold tracking-[0.42em] text-gold-700 uppercase md:text-xs">
              {chapter.kicker}
            </span>
            <span className="sr-only">: </span>
            <span className="relative mt-3 font-display text-[clamp(2.4rem,9vw,4.2rem)] leading-[1.05] font-semibold text-ink-800 drop-shadow-[0_0_18px_rgb(241_215_156/0.6)]">
              {chapter.title}
              <Sparkle className="sparkle-twinkle absolute -top-3 -right-6 w-5" color={palette.gold[500]} />
              <Sparkle className="sparkle-twinkle absolute -bottom-1 -left-6 w-3.5 [--delay:-1.6s]" color={palette.gold[400]} />
            </span>
          </h2>
          <Flourish className="mx-auto mt-5 w-40" color={palette.gold[500]} />
          <FlyingButterfly tone="blush" drift={34} duration={15} className="absolute top-[13.5rem] right-[6%] w-9 md:right-[14%]" />
        </header>

        {/* ── The journey ────────────────────────────────────────── */}
        <div ref={timeline} className="relative mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
          <TimelinePathSVG containerRef={timeline} />
          <ol aria-label="Her life journey, from her birth to today" className="relative space-y-20 md:space-y-28">
            {LIFE_JOURNEY.map((milestone, index) => (
              <TimelineMilestone key={milestone.id} milestone={milestone} index={index} />
            ))}
          </ol>
          <FlyingButterfly tone="lavender" drift={30} duration={13} delay={2} className="absolute -bottom-20 left-[58%] w-8 md:left-[54%]" />
        </div>
      </div>
    </Chapter>
  )
}
