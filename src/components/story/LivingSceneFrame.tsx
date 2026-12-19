import { useInView, useReducedMotion } from 'motion/react'
import { type ReactNode, useRef, useState } from 'react'

export interface PictureSources {
  /** The WebP to load if `srcSet` isn't used. */
  webp: string
  srcSet: string
  /** The PNG master, tried if the WebP fails. */
  png: string
}

interface LivingSceneFrameProps {
  sources: PictureSources
  sizes: string
  width: number
  height: number
  alt: string
  /** Shown in the picture's place if neither copy loads. */
  fallback: ReactNode
  /**
   * The scene's own small live layer (see sceneEffects.tsx): butterflies,
   * birds, rain on the glass, snow, steam. It is only mounted while the
   * picture is on screen and motion is allowed.
   */
  effect?: ReactNode
}

/** Which copy of the picture is showing: the WebP, the PNG master if that fails, or neither. */
type Stage = 'webp' | 'png' | 'missing'

/**
 * A picture that fills its frame (a positioned, rounded, overflow-hidden
 * box: each chapter keeps its own cream and gold border), with a few small
 * living things over it that belong in the scene.
 *
 * The picture itself never moves or scales, so it always shows at its
 * full sharpness; only the small layer on top is animated. Reduced
 * motion: just the picture.
 */
export function LivingSceneFrame({ sources, sizes, width, height, alt, fallback, effect }: LivingSceneFrameProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const onScreen = useInView(ref, { margin: '10% 0px' })
  const [stage, setStage] = useState<Stage>('webp')
  const live = onScreen && !reduced

  if (stage === 'missing') {
    return (
      <div ref={ref} role="img" aria-label={alt} className="absolute inset-0 flex items-center justify-center">
        {fallback}
      </div>
    )
  }

  return (
    <div ref={ref} className="absolute inset-0">
      <img
        src={stage === 'webp' ? sources.webp : sources.png}
        srcSet={stage === 'webp' ? sources.srcSet : undefined}
        sizes={stage === 'webp' ? sizes : undefined}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setStage((s) => (s === 'webp' ? 'png' : 'missing'))}
        className="absolute inset-0 size-full object-cover"
      />
      {live && effect}
    </div>
  )
}
