import { motion, useReducedMotion } from 'motion/react'
import { Fragment } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Flourish, Sparkle } from '@/components/decor/Ornaments'
import type { LifeMilestone, MilestoneLabelPart } from '@/content/types'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'
import { MilestoneArt } from './MilestoneArt'
import { MilestoneBadge } from './MilestoneBadge'

interface TimelineMilestoneProps {
  milestone: LifeMilestone
  index: number
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Layout, phones first: the badge sits on the path in a narrow left
 * column; label, words and picture stack beside it.
 * From `md`: the path runs down the middle. The first milestone is a
 * centred feature (banner, words, picture, then the badge where the
 * path sets off); the others alternate words and picture either side.
 */
const PLACE = {
  badge: 'col-start-1 row-start-1 row-span-2 mt-2 self-start justify-self-center',
  words: 'col-start-2 row-start-1',
  art: 'col-start-2 row-start-2 mt-6',
  row: {
    badge: 'md:col-start-2 md:row-span-1 md:mt-0 md:self-center',
    wordsLeft: 'md:col-start-1 md:justify-self-end',
    wordsRight: 'md:col-start-3 md:justify-self-start',
    artLeft: 'md:col-start-1 md:row-start-1 md:mt-0 md:justify-self-end',
    artRight: 'md:col-start-3 md:row-start-1 md:mt-0 md:justify-self-start',
  },
}

const ART_SIZES = '(min-width: 768px) min(25rem, 40vw), min(22rem, calc(100vw - 6rem))'

/** One stop on the journey: its badge on the path, its words, its picture. */
export function TimelineMilestone({ milestone, index }: TimelineMilestoneProps) {
  const reduced = useReducedMotion()
  const feature = index === 0
  // After the feature, words go left on odd stops and right on even ones.
  const wordsLeft = index % 2 === 1

  const enter = (delay = 0) =>
    reduced
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 28 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 0.9, ease: EASE, delay },
        }

  const plainLabel = milestone.heading.map((part) => part.text).join(' · ')

  return (
    <li
      className={cn(
        'relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-4',
        feature
          ? 'md:flex md:flex-col md:items-center md:text-center'
          : 'md:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)] md:items-center md:gap-x-0 lg:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)]',
      )}
    >
      {/* Golden dust drifting round this stop. */}
      <Fireflies
        tone="day"
        count={7}
        mobileCount={4}
        sizeRange={[4, 8]}
        wander={26}
        yRange={[4, 92]}
        seed={0x4c4a + index * 97}
        className="-z-10"
      />

      <MilestoneBadge
        icon={milestone.icon}
        className={cn(PLACE.badge, feature ? 'md:order-last md:-mt-8 md:self-center' : PLACE.row.badge)}
      />

      <motion.div
        {...enter()}
        className={cn(
          PLACE.words,
          'min-w-0',
          feature ? 'md:max-w-[52rem]' : cn('md:w-full md:max-w-[26rem]', wordsLeft ? PLACE.row.wordsLeft : PLACE.row.wordsRight),
        )}
      >
        {feature ? <FeatureBanner parts={milestone.heading} /> : <MilestoneLabel milestone={milestone} />}
        <p
          className={cn(
            'mt-4 text-[1.02rem] leading-[1.7] text-pretty text-ink-700 md:text-[1.1rem] md:leading-[1.75]',
            feature && 'md:mx-auto md:mt-5 md:max-w-[30rem]',
          )}
        >
          {milestone.text}
        </p>
      </motion.div>

      <motion.div
        {...enter(0.12)}
        className={cn(
          PLACE.art,
          'w-full max-w-[22rem]',
          feature ? 'md:mt-10 md:w-[25rem] md:max-w-full' : cn('md:w-full md:max-w-[25rem]', wordsLeft ? PLACE.row.artRight : PLACE.row.artLeft),
        )}
      >
        <MilestoneArt
          milestone={milestone}
          label={plainLabel}
          sizes={ART_SIZES}
          className={cn(index % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]')}
        />
      </motion.div>
    </li>
  )
}

/** The label's parts joined with gold bullets (read as commas). */
function LabelParts({ parts, breakLast = false }: { parts: MilestoneLabelPart[]; breakLast?: boolean }) {
  return parts.map((part, i) => {
    const last = breakLast && i === parts.length - 1
    // Each part stays whole; lines break only between parts.
    const className = cn('whitespace-nowrap', part.caps && 'uppercase', last && 'max-md:block')
    return (
      <Fragment key={i}>
        {i > 0 && (
          <>
            <span aria-hidden className={cn('mx-[0.4em] text-gold-500', last && 'max-md:hidden')}>
              •
            </span>
            <span className="sr-only">, </span>
          </>
        )}
        {part.dateTime ? (
          <time dateTime={part.dateTime} className={className}>
            {part.text}
          </time>
        ) : (
          <span className={className}>{part.text}</span>
        )}
      </Fragment>
    )
  })
}

/** The first milestone's heading: a cream banner with flourishes, as on a storybook page. */
function FeatureBanner({ parts }: { parts: MilestoneLabelPart[] }) {
  return (
    <div className="relative flex items-center gap-3 md:justify-center">
      <Flourish className="hidden w-16 shrink-0 -scale-x-100 md:block lg:w-28" color={palette.gold[400]} />
      <h3 className="relative rounded-[1.6rem] bg-cream-50/90 px-5 py-2.5 text-[1.02rem] leading-snug font-extrabold text-ink-800 shadow-[0_10px_26px_-16px_rgb(90_61_38/0.6)] ring-1 ring-gold-300 md:rounded-full md:px-7 md:text-[1.3rem] md:whitespace-nowrap">
        <LabelParts parts={parts} breakLast />
        <Sparkle className="sparkle-twinkle absolute -top-2.5 -right-2 w-4" color={palette.gold[500]} />
      </h3>
      <Flourish className="hidden w-16 shrink-0 md:block lg:w-28" color={palette.gold[400]} />
    </div>
  )
}

/** A milestone's label: place (and more) in bold, then a lighter second line. */
function MilestoneLabel({ milestone }: { milestone: LifeMilestone }) {
  return (
    <div className="inline-flex items-start gap-3 rounded-2xl bg-cream-50/90 py-2.5 pr-5 pl-3.5 shadow-[0_10px_26px_-16px_rgb(90_61_38/0.6)] ring-1 ring-gold-300">
      <span aria-hidden className="mt-[0.4rem] size-3 shrink-0 rounded-full border-2 border-gold-400 bg-cream-50" />
      <h3 className="leading-snug">
        <span className="block text-[0.98rem] font-extrabold tracking-[0.03em] text-ink-900 md:text-[1.12rem]">
          <LabelParts parts={milestone.heading} />
        </span>
        {milestone.subheading && (
          <>
            <span className="sr-only">, </span>
            <span className="block text-[0.95rem] font-semibold text-ink-600 md:text-[1.02rem]">{milestone.subheading}</span>
          </>
        )}
      </h3>
    </div>
  )
}
