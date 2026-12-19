import { motion, useReducedMotion, type Variants } from 'motion/react'
import { FlyingButterfly } from '@/components/ambient/Butterfly'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Sparkle } from '@/components/decor/Ornaments'
import { RibbonCallout } from '@/components/decor/RibbonCallout'
import type { NilaPreset } from '@/character'
import { Chapter } from '@/components/story/Chapter'
import { Parallax } from '@/components/story/Parallax'
import { PROFILE } from '@/content/story'
import { palette } from '@/theme/palette'
import type { ChapterSceneProps } from '../types'
import { ProfileHero } from './ProfileHero'
import { TraitCards } from './TraitCards'

/**
 * The page behind the chapter: a warm cream-to-soft-lavender wash. It
 * begins in the lavender Chapter 01 ends on, warms to cream under her
 * portrait and the cards, and drifts back to the soft lavender Chapter 03
 * begins with.
 */
const CANVAS = [
  'linear-gradient(180deg,',
  '#e8e0f3 0, #eee3ef 7rem, #f6e9e6 16rem, #fbf1e8 26rem, #fcf4ea 42%,',
  '#f9efed 62%, #f0e7f3 84%, #e6ddf2 100%)',
].join(' ')

/** Pools of colour across the page, like watercolour laid on wet paper. */
const WASHES = [
  'radial-gradient(36rem 26rem at 12% 14%, rgb(249 207 215 / 0.32), transparent 70%)',
  'radial-gradient(38rem 30rem at 92% 30%, rgb(220 209 244 / 0.45), transparent 70%)',
  'radial-gradient(34rem 26rem at 6% 56%, rgb(244 205 176 / 0.3), transparent 70%)',
  'radial-gradient(40rem 30rem at 96% 74%, rgb(249 207 215 / 0.28), transparent 70%)',
  'radial-gradient(44rem 28rem at 40% 92%, rgb(220 209 244 / 0.45), transparent 70%)',
].join(', ')

/** How she appears if the chapter doesn't say (only matters if her picture fails to load). */
const DEFAULT_PRESET: NilaPreset = { pose: 'portrait', expression: 'softSmile', outfit: 'lavenderKurti' }

const EASE = [0.22, 1, 0.36, 1] as const
const HEADER: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const LINE: Variants = {
  hidden: { opacity: 0, y: 20 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

/**
 * Chapter 02: who she is, as the people who know her describe her.
 * Its page runs straight on into Chapter 03's, so it doesn't recede as
 * the reader moves on (that would open a strip of sky between them).
 */
export function CharacterProfile({ chapter }: ChapterSceneProps) {
  const reduced = useReducedMotion()

  return (
    <Chapter chapter={chapter} recede={false}>
      <div className="relative w-full pb-24 text-ink-800 md:pb-28">
        {/* ── The page ───────────────────────────────────────────── */}
        <div aria-hidden className="absolute inset-0 -z-20" style={{ background: CANVAS }}>
          <div className="absolute inset-0" style={{ background: WASHES }} />
          <Fireflies tone="day" count={16} mobileCount={9} sizeRange={[3, 7]} wander={34} yRange={[4, 96]} seed={0x0c02} />
        </div>

        {/* ── Heading ────────────────────────────────────────────── */}
        <motion.header
          variants={HEADER}
          initial={reduced ? false : 'hidden'}
          whileInView="shown"
          viewport={{ once: true, amount: 0.6 }}
          className="relative mx-auto max-w-3xl px-6 pt-14 pb-6 text-center md:pt-24 md:pb-10"
        >
          <motion.p variants={LINE} className="flex items-center justify-center gap-2.5">
            <Sparkle className="sparkle-twinkle w-3 [--delay:-0.8s]" color={palette.gold[500]} />
            <span className="text-[0.68rem] font-bold tracking-[0.34em] text-gold-700 uppercase sm:text-xs sm:tracking-[0.42em]">
              {PROFILE.eyebrow}
            </span>
            <Sparkle className="sparkle-twinkle w-3 [--delay:-2s]" color={palette.gold[500]} />
          </motion.p>
          <motion.h2
            variants={LINE}
            id={`${chapter.id}-title`}
            className="mt-4 bg-[linear-gradient(100deg,#6f4e33_0%,#93662a_30%,#b5832f_50%,#93662a_70%,#6f4e33_100%)] bg-clip-text font-title text-[clamp(2.5rem,11vw,4.6rem)] leading-[1.05] font-bold tracking-[0.06em] text-transparent uppercase drop-shadow-[0_0_18px_rgb(241_215_156/0.55)]"
          >
            {chapter.title}
          </motion.h2>
          <motion.p
            variants={LINE}
            className="mt-3 flex items-center justify-center gap-3 font-display text-[clamp(1.3rem,5.4vw,1.9rem)] font-light text-ink-600 italic"
          >
            <Sparkle className="sparkle-twinkle w-3.5 [--delay:-1.3s]" color={palette.gold[400]} />
            {PROFILE.subtitle}
            <Sparkle className="sparkle-twinkle w-3.5 [--delay:-2.6s]" color={palette.gold[400]} />
          </motion.p>
          <Parallax depth={-0.3} className="pointer-events-none absolute inset-0">
            <FlyingButterfly tone="blush" drift={30} duration={14} className="absolute top-[38%] right-[4%] w-7 md:right-[10%]" />
          </Parallax>
        </motion.header>

        {/* ── Her portrait and the little things she loves ─────────── */}
        <ProfileHero preset={chapter.nila ?? DEFAULT_PRESET} />

        {/* ── Who she is ─────────────────────────────────────────── */}
        <div className="relative mt-8 md:mt-12">
          <TraitCards traits={PROFILE.traits} label={`${chapter.title}: four things about her`} />
          <Parallax depth={0.4} className="pointer-events-none absolute inset-0 -z-10">
            <Sparkle className="sparkle-twinkle absolute top-[-4%] left-[8%] w-3.5" color={palette.gold[400]} />
            <Sparkle className="sparkle-twinkle absolute top-[48%] right-[3%] hidden w-3 [--delay:-1.8s] md:block" color={palette.gold[500]} />
          </Parallax>
          <FlyingButterfly tone="lavender" drift={28} duration={13} delay={2} className="absolute -bottom-12 left-[12%] w-6 md:left-[20%]" />
        </div>

        {/* ── A closing wish ─────────────────────────────────────── */}
        <div className="mt-24 md:mt-32">
          <RibbonCallout text={PROFILE.callout} />
        </div>
      </div>
    </Chapter>
  )
}
