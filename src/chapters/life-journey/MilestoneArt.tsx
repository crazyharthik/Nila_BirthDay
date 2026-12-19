import { Sparkle } from '@/components/decor/Ornaments'
import { LivingSceneFrame } from '@/components/story/LivingSceneFrame'
import type { LifeMilestone } from '@/content/types'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'
import { MilestoneGlyph } from './MilestoneBadge'
import { MILESTONE_ART_SIZE, milestoneArtSources } from './milestoneArt'
import { MilestoneScene } from './MilestoneScenes'

interface MilestoneArtProps {
  milestone: LifeMilestone
  /** Short label for the placeholder frame, e.g. "Hyderabad". */
  label: string
  /** The `sizes` attribute: how wide the frame is at each breakpoint. */
  sizes: string
  className?: string
}

/**
 * A milestone's illustration in a soft cream mat, like a photo in a
 * storybook, always shown sharp and still. While on screen a few small
 * living things that belong in the scene move over it: butterflies,
 * birds, rain on the window (see MilestoneScenes). Reduced motion: just
 * the picture. If its files are missing, a styled frame with the
 * milestone's icon stands in for it.
 */
export function MilestoneArt({ milestone, label, sizes, className }: MilestoneArtProps) {
  const sources = milestoneArtSources(milestone.art.file)

  return (
    <div
      className={cn(
        'rounded-[1.9rem] bg-cream-50 p-1.5 ring-1 ring-gold-300/80',
        'shadow-[0_22px_44px_-22px_rgb(90_61_38/0.5),0_2px_8px_rgb(90_61_38/0.08)]',
        className,
      )}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-cream-200">
        <LivingSceneFrame
          sources={sources}
          sizes={sizes}
          width={MILESTONE_ART_SIZE.width}
          height={MILESTONE_ART_SIZE.height}
          alt={milestone.art.alt}
          fallback={<MissingArt milestone={milestone} label={label} path={sources.path} />}
          effect={<MilestoneScene id={milestone.id} />}
        />
        {/* A soft inner edge, so the picture sits in the mat rather than on it. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.5rem] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.35),inset_0_0_28px_rgb(90_61_38/0.12)]" />
      </div>
    </div>
  )
}

/** The stand-in frame for a picture that hasn't been added yet. */
function MissingArt({ milestone, label, path }: { milestone: LifeMilestone; label: string; path: string }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center"
      style={{
        background:
          'radial-gradient(120% 70% at 50% 30%, #fffaf3 0%, #fbeee0 45%, #f1e6f4 100%)',
      }}
    >
      <div className="absolute inset-3 rounded-[1.2rem] border-2 border-dashed border-gold-300" />
      <Sparkle className="sparkle-twinkle absolute top-[14%] right-[18%] w-4" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute bottom-[20%] left-[16%] w-3 [--delay:-1.4s]" color={palette.gold[400]} />
      <span className="flex size-20 items-center justify-center rounded-full bg-cream-50 shadow-[0_8px_20px_-10px_rgb(90_61_38/0.5)] ring-2 ring-gold-300">
        <MilestoneGlyph icon={milestone.icon} className="size-10 text-ink-500" />
      </span>
      <p className="font-hand text-[1.7rem] leading-tight text-ink-600">{label}</p>
      {import.meta.env.DEV && (
        <p className="rounded-full border border-dashed border-ink-400/60 px-3 py-1 text-[0.65rem] font-bold text-ink-500">
          Add {path}
        </p>
      )}
    </div>
  )
}
