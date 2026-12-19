import { MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { LivingSceneFrame } from '@/components/story/LivingSceneFrame'
import type { TravelDestination } from '@/content/types'
import { cn } from '@/lib/cn'
import { PostcardSky } from './PostcardSkies'
import { TRAVEL_ART_SIZE, TRAVEL_ART_SIZES, travelSources } from './travelArt'

const EASE = [0.22, 1, 0.36, 1] as const

interface PostcardProps {
  destination: TravelDestination
  /** Position in the list: sets its side and tilt on wide screens. */
  index: number
}

/**
 * One place she dreams of exploring, as a postcard: a cream card with a
 * double gold edge, the place's name on a small gold ribbon tab across
 * its top edge, her picture (sharp and still, with a live sky over it) and
 * a handwritten caption.
 *
 * Phones and tablets: stacked down the middle, upright on phones and
 * tilted alternately a degree either way from the `md` breakpoint (it
 * straightens under a mouse). Desktops: zigzagging left and right,
 * overlapping a little, so the flight path crosses diagonally between
 * them. The `data-postcard` mark is what the path weaves between.
 */
export function Postcard({ destination, index }: PostcardProps) {
  const reduced = useReducedMotion()
  const left = index % 2 === 0

  return (
    <motion.li
      data-postcard
      initial={reduced ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE }}
      className={cn(
        'relative w-full max-w-xl self-center lg:w-[47%] lg:max-w-none',
        left ? 'lg:self-start' : 'lg:self-end',
        index > 0 && 'lg:-mt-28 xl:-mt-36',
      )}
    >
      <article
        aria-labelledby={`postcard-${destination.id}`}
        className={cn(
          'relative rounded-2xl border-2 border-[#C8A464]/70 bg-[#FFFBF2] p-2 shadow-lg transition-[rotate,translate] duration-500 ease-story motion-reduce:transition-none',
          left ? 'md:-rotate-1' : 'md:rotate-1',
          'md:hover:-translate-y-1 md:hover:rotate-0',
        )}
      >
        <RibbonTab id={`postcard-${destination.id}`}>{destination.place}</RibbonTab>

        {/* Inner gold line: the second edge of the frame. */}
        <div className="relative isolate aspect-video overflow-hidden rounded-xl bg-[linear-gradient(135deg,#fdf4e6,#eef3f6)] ring-1 ring-[#C8A464]/45">
          <LivingSceneFrame
            sources={travelSources(destination.art.file)}
            sizes={TRAVEL_ART_SIZES}
            width={TRAVEL_ART_SIZE.width}
            height={TRAVEL_ART_SIZE.height}
            alt={destination.art.alt}
            fallback={<MapPin aria-hidden className="size-12 text-gold-400" strokeWidth={1.2} />}
            effect={<PostcardSky kind={destination.sky} />}
          />
        </div>

        <p className="px-3 pt-3 pb-1.5 text-center font-hand text-[1.4rem] leading-snug text-balance text-ink-700 sm:text-[1.55rem]">
          {destination.caption}
        </p>
      </article>
    </motion.li>
  )
}

/**
 * The postcard's label: a small gold ribbon, notched at both ends, centred
 * across the card's top edge, with the place's name in engraved capitals.
 * It is the card's heading.
 */
function RibbonTab({ id, children }: { id: string; children: string }) {
  return (
    <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_4px_5px_rgb(90_61_38/0.32)]">
      <h3
        id={id}
        className="relative bg-[linear-gradient(180deg,#8f6627,#6e4a14)] px-7 py-[0.4rem] font-title text-[0.72rem] leading-none font-bold tracking-[0.28em] whitespace-nowrap text-cream-50 uppercase [clip-path:polygon(0_0,100%_0,calc(100%-10px)_50%,100%_100%,0_100%,10px_50%)] sm:text-[0.78rem]"
      >
        <span aria-hidden className="absolute inset-x-[12px] inset-y-[3px] border-y border-dashed border-gold-300/70" />
        <span className="relative pl-[0.28em]">{children}</span>
      </h3>
    </div>
  )
}
