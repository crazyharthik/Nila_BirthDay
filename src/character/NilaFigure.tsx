import { useState } from 'react'
import { cn } from '@/lib/cn'
import { type NilaArtwork, resolveNilaArtwork } from './artwork'
import { Nila, type NilaProps } from './Nila'

interface NilaFigureProps extends NilaProps {
  /**
   * A specific illustration to show first (e.g. NILA_OPENING). If it is
   * missing or fails to load, the art for this pose and outfit is used.
   */
  artwork?: NilaArtwork
  /**
   * Fill the parent box, which must be positioned and sized (for example
   * <PortraitArch>). Pictures are cropped to cover it; cut-outs are scaled
   * to fit inside it instead, so no part of her figure is ever cut off.
   */
  fill?: boolean
  /** Load straight away. Use for the first screen only. */
  priority?: boolean
  /** The `sizes` attribute: how wide the picture is shown at each breakpoint. */
  sizes?: string
}

/**
 * The component chapters should use to show Nila. It tries, in order:
 * the `artwork` given, the illustration registered for this pose and
 * outfit (or the reference illustration; see src/character/artwork.ts),
 * and finally the drawn SVG Nila, so a missing file never leaves a hole.
 *
 * Rendered images carry `data-cutout` when they are transparent cut-outs,
 * so a container can soften the edges of rectangular pictures only.
 */
export function NilaFigure({
  artwork,
  fill = false,
  priority = false,
  sizes = '(min-width: 1024px) 30rem, 86vw',
  ...props
}: NilaFigureProps) {
  const { pose = 'portrait', outfit = 'lavenderKurti', decorative, className } = props
  const candidates = artwork ? [artwork, resolveNilaArtwork(pose, outfit)] : [resolveNilaArtwork(pose, outfit)]
  const [failed, setFailed] = useState<ReadonlySet<string>>(() => new Set())
  const art = candidates.find((candidate) => !failed.has(candidate.src))

  if (!art) {
    return fill ? (
      <div className="absolute inset-x-0 bottom-0">
        <Nila {...props} />
      </div>
    ) : (
      <Nila {...props} />
    )
  }

  return (
    <img
      key={art.src}
      src={art.src}
      srcSet={art.srcSet}
      sizes={sizes}
      width={art.width}
      height={art.height}
      alt={decorative ? '' : art.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      data-cutout={art.cutout ? '' : undefined}
      onError={() => setFailed((prev) => new Set(prev).add(art.src))}
      className={cn(
        fill ? cn('absolute inset-0 h-full w-full', art.cutout ? 'object-contain' : 'object-cover') : 'block h-auto w-full',
        className,
      )}
      style={{ objectPosition: art.focus }}
    />
  )
}
