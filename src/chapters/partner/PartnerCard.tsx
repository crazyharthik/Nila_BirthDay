import type { LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { LivingSceneFrame } from '@/components/story/LivingSceneFrame'
import type { PartnerMoment } from '@/content/types'
import { cn } from '@/lib/cn'
import { PARTNER_ART_SIZE, partnerSources } from './partnerArt'
import { PartnerScene } from './PartnerScenes'

const EASE = [0.22, 1, 0.36, 1] as const

interface PartnerCardProps {
  title: string
  /** The small drawing in the gold medallion on the seam. */
  icon: LucideIcon
  /** What fills the 16:9 picture box (positioned, rounded, clipped). */
  media: ReactNode
  /** Extra classes for the picture box, such as its backdrop colour. */
  mediaClassName?: string
  /** Words beneath the title, if any. */
  children?: ReactNode
  className?: string
}

/**
 * A Chapter 05 storybook card: frosted cream glass, a cream-and-gold
 * double frame round the picture, a gold medallion on the seam, and the
 * title (and words, if any) beneath. It rises into place as it scrolls
 * into view.
 */
export function PartnerCard({ title, icon: Icon, media, mediaClassName, children, className }: PartnerCardProps) {
  const reduced = useReducedMotion()
  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: EASE }}
      className={cn('relative rounded-2xl border border-[#C8A464]/50 bg-white/75 p-2.5 shadow-md backdrop-blur-md sm:p-3', className)}
    >
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#C8A464]/70 bg-[#FFFBF2] p-1.5 shadow-lg">
        <div
          className={cn(
            'relative isolate aspect-video overflow-hidden rounded-xl bg-[linear-gradient(135deg,#fdf4e6,#f6ecf4)] ring-1 ring-[#C8A464]/45',
            mediaClassName,
          )}
        >
          {media}
        </div>
      </div>

      <span
        aria-hidden
        className="relative z-10 mx-auto -mt-6 flex size-12 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#fffaf0,#fbecd2)] shadow-[0_8px_18px_-10px_rgb(90_61_38/0.65)] ring-2 ring-gold-400"
      >
        <span className="absolute inset-[3px] rounded-full border border-gold-300" />
        <Icon className="relative size-[1.4rem] text-gold-700" strokeWidth={1.6} />
      </span>

      <div className="px-3 pt-2.5 pb-4 text-center sm:px-8 sm:pb-5">
        <h3 className="font-display text-[1.32rem] leading-tight font-semibold text-balance text-[#4A3319] sm:text-[1.5rem]">{title}</h3>
        {children && <p className="mx-auto mt-2 max-w-[34rem] text-[0.98rem] leading-relaxed text-balance text-ink-600 sm:text-[1.04rem]">{children}</p>}
      </div>
    </motion.article>
  )
}

/** A shared moment: its picture, sharp and still, with its small live layer, and its words if any, in a <PartnerCard>. */
export function MomentCard({ moment, icon: Icon, sizes, className }: { moment: PartnerMoment; icon: LucideIcon; sizes: string; className?: string }) {
  return (
    <PartnerCard
      title={moment.title}
      icon={Icon}
      className={className}
      media={
        <LivingSceneFrame
          sources={partnerSources(moment.art.file)}
          sizes={sizes}
          width={PARTNER_ART_SIZE.width}
          height={PARTNER_ART_SIZE.height}
          alt={moment.art.alt}
          fallback={<Icon aria-hidden className="size-12 text-gold-400" strokeWidth={1.2} />}
          effect={<PartnerScene id={moment.id} />}
        />
      }
    >
      {moment.text}
    </PartnerCard>
  )
}
