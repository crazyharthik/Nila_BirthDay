import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import type { NilaArtwork } from './artwork'
import { NilaFigure } from './NilaFigure'
import type { NilaPreset } from './types'

interface NilaCharacterFrameProps {
  preset: NilaPreset
  /** The illustration to show first; falls back to the pose's art, then to the drawn SVG. */
  artwork?: NilaArtwork
  /** Load the illustration straight away (first screen). */
  priority?: boolean
  /** The `sizes` attribute for the picture. */
  sizes?: string
  /** Size classes. The box keeps the artwork's proportions, so set a width or a height. */
  className?: string
  /** Where the golden aura sits in the box (position and size classes): behind her shoulders. */
  auraClassName?: string
}

/**
 * Nila standing in the scene without a frame: a warm golden aura behind
 * her shoulders and a slow, breathing float. Cut-out art sits straight
 * on the sky; a rectangular picture (the fallback) gets soft, dissolving
 * edges instead so it never shows a hard box.
 */
export function NilaCharacterFrame({
  preset,
  artwork,
  priority = false,
  sizes,
  className,
  auraClassName = 'top-[24%] left-[6%] h-[62%] w-[88%]',
}: NilaCharacterFrameProps) {
  const reduced = useReducedMotion()
  const ratio = artwork ? `${artwork.width} / ${artwork.height}` : '3 / 4'

  return (
    <div className={cn('relative', className)} style={{ aspectRatio: ratio }}>
      <div
        aria-hidden
        className={cn('soft-breathe absolute rounded-full', auraClassName)}
        style={cssVars(
          { '--dur': '6s' },
          {
            background:
              'radial-gradient(closest-side, rgb(255 216 158 / 0.5), rgb(244 180 140 / 0.22) 55%, rgb(244 180 140 / 0) 100%)',
          },
        )}
      />
      <motion.div
        className={cn(
          'absolute inset-0',
          // Only rectangular pictures need their edges dissolved.
          '[&_img:not([data-cutout])]:[mask-image:radial-gradient(ellipse_48%_50%_at_50%_42%,black_55%,transparent_100%)]',
        )}
        animate={reduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <NilaFigure {...preset} artwork={artwork} fill priority={priority} sizes={sizes} />
      </motion.div>
    </div>
  )
}
