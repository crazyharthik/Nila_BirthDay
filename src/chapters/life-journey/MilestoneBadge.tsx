import { BookOpen, Bus, Compass, Microscope, TrainFront } from 'lucide-react'
import type { ComponentType } from 'react'
import type { MilestoneIcon } from '@/content/types'
import { cn } from '@/lib/cn'

interface IconProps {
  className?: string
  strokeWidth?: number
}

/** A baby's rattle, drawn to match Lucide's line icons. */
function Rattle({ className, strokeWidth = 2 }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <circle cx="9" cy="9" r="6" />
      <path d="M6.4 7.4a3.2 3.2 0 0 1 2.4-1.9" />
      <circle cx="8" cy="10.6" r="0.5" fill="currentColor" />
      <circle cx="11" cy="9.2" r="0.5" fill="currentColor" />
      <path d="M13.3 13.3 18 18" />
      <circle cx="19.3" cy="19.3" r="2" />
    </svg>
  )
}

const ICONS: Record<MilestoneIcon, { Icon: ComponentType<IconProps>; tint: string }> = {
  rattle: { Icon: Rattle, tint: 'bg-blush-100' },
  bus: { Icon: Bus, tint: 'bg-gold-300/50' },
  train: { Icon: TrainFront, tint: 'bg-lavender-100' },
  compass: { Icon: Compass, tint: 'bg-cream-200' },
  book: { Icon: BookOpen, tint: 'bg-blush-100' },
  microscope: { Icon: Microscope, tint: 'bg-lavender-100' },
}

/** The milestone's icon on its own, e.g. for a placeholder frame. */
export function MilestoneGlyph({ icon, className }: { icon: MilestoneIcon; className?: string }) {
  const { Icon } = ICONS[icon]
  return <Icon className={className} strokeWidth={1.6} />
}

/**
 * A round badge on the journey path. It is lit (full size, golden glow)
 * by default; while the path's drawing hasn't reached it, the path sets
 * `data-pending` on it and it waits smaller and dimmer. The path finds
 * badges by their `data-milestone-badge` attribute.
 */
export function MilestoneBadge({ icon, className }: { icon: MilestoneIcon; className?: string }) {
  const { Icon, tint } = ICONS[icon]
  return (
    <div data-milestone-badge aria-hidden className={cn('group relative size-11 md:size-16', className)}>
      <span className="absolute -inset-4 transition-opacity duration-700 ease-story group-data-[pending]:opacity-0 motion-reduce:transition-none md:-inset-5">
        <span
          className="soft-breathe absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(closest-side, rgb(241 215 156 / 0.85), rgb(241 215 156 / 0.35) 55%, rgb(241 215 156 / 0))',
          }}
        />
      </span>
      <span
        className={cn(
          'relative flex size-full items-center justify-center rounded-full bg-cream-50 ring-2 ring-gold-400',
          'shadow-[0_6px_16px_-6px_rgb(90_61_38/0.55)]',
          'transition-[scale,opacity] duration-700 ease-story motion-reduce:transition-none',
          'group-data-[pending]:scale-[0.72] group-data-[pending]:opacity-60',
        )}
      >
        <span className={cn('flex size-[78%] items-center justify-center rounded-full', tint)}>
          <Icon className="size-5 text-ink-700 md:size-7" strokeWidth={1.8} />
        </span>
      </span>
    </div>
  )
}
