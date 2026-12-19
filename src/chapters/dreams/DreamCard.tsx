import { GraduationCap, type LucideIcon, Presentation, Wallet } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { LivingSceneFrame } from '@/components/story/LivingSceneFrame'
import type { DreamIcon, DreamMilestone } from '@/content/types'
import { DREAM_ART_SIZE, DREAM_ART_SIZES, dreamSources } from './dreamArt'
import { DreamScene } from './DreamScenes'

const EASE = [0.22, 1, 0.36, 1] as const

const ICONS: Record<DreamIcon, LucideIcon> = {
  graduationCap: GraduationCap,
  presentation: Presentation,
  wallet: Wallet,
}

interface DreamCardProps {
  dream: DreamMilestone
}

/**
 * One dream, as a storybook card: her picture in a rounded double gold
 * frame, shown sharp and still, with a small living touch from the scene
 * while on screen (see DreamScenes), a gold medallion with a small drawing on the seam, and the
 * dream in words beneath. It rises into place as it scrolls into view.
 * The `data-dream-card` mark is what the golden path weaves behind.
 */
export function DreamCard({ dream }: DreamCardProps) {
  const reduced = useReducedMotion()
  const Icon = ICONS[dream.icon]

  return (
    <motion.li
      data-dream-card
      initial={reduced ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="relative"
    >
      <article className="relative rounded-[1.75rem] bg-[linear-gradient(180deg,#fffdf8,#fdf5ec)] p-2.5 shadow-[0_26px_50px_-30px_rgb(90_61_38/0.55)] ring-1 ring-gold-300/80 sm:p-3">
        {/* The double gold frame: an outer gold edge, a white mat, and a fine gold line round the picture. */}
        <div className="overflow-hidden rounded-2xl border-2 border-[#C8A464]/60 bg-white p-1.5 shadow-md">
          <div className="relative isolate aspect-video overflow-hidden rounded-xl bg-[linear-gradient(135deg,#fdf4e6,#f6ecf4)] ring-1 ring-[#C8A464]/45">
            <LivingSceneFrame
              sources={dreamSources(dream.art.file)}
              sizes={DREAM_ART_SIZES}
              width={DREAM_ART_SIZE.width}
              height={DREAM_ART_SIZE.height}
              alt={dream.art.alt}
              fallback={<Icon aria-hidden className="size-12 text-gold-400" strokeWidth={1.2} />}
              effect={<DreamScene id={dream.id} />}
            />
          </div>
        </div>

        {/* The medallion on the seam between picture and words. */}
        <span
          aria-hidden
          className="relative z-10 mx-auto -mt-6 flex size-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffaf0,#fbecd2)] shadow-[0_8px_18px_-10px_rgb(90_61_38/0.65)] ring-2 ring-gold-400"
        >
          <span className="absolute inset-[3px] rounded-full border border-gold-300" />
          <Icon className="relative size-[1.4rem] text-gold-700" strokeWidth={1.6} />
        </span>

        <div className="px-3 pt-2.5 pb-5 text-center sm:px-8 sm:pb-6">
          <h3 className="font-display text-[1.32rem] leading-tight font-semibold text-balance text-[#4A3319] sm:text-[1.5rem]">
            <span className="text-gold-600">{dream.step}.</span> {dream.title}
          </h3>
          <p className="mx-auto mt-2 max-w-[30rem] text-[0.98rem] leading-relaxed text-balance text-ink-600 sm:text-[1.04rem]">
            {dream.text}
          </p>
        </div>
      </article>
    </motion.li>
  )
}
