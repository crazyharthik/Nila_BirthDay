import { Clapperboard, Headphones } from 'lucide-react'
import { type MotionValue, motion, useInView, useReducedMotion, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import type { ProfileVignette as Vignette } from '@/content/types'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'
import { TraitIcon } from './TraitIcon'
import { VIGNETTE_SIZE, vignetteSources } from './profileArt'
import { VignetteBack, VignetteFront } from './VignetteScenes'

interface ProfileVignetteProps {
  vignette: Vignette
  /** Scroll progress of the scene the vignette floats in (0 → 1). */
  progress: MotionValue<number>
  /** How far it drifts against the scroll, in px each way. Vary it per vignette for depth. */
  drift: number
  /** Position and width classes. */
  className?: string
  /** The tilt it gives on hover, e.g. 'hover:rotate-[-2deg]'. */
  hoverTilt: string
  /** Order of arrival, for the entrance stagger. */
  order: number
  sizes: string
}

/** Which file it is trying: WebP copies, then the PNG master, then none. */
type Stage = 'webp' | 'png' | 'missing'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * A small illustration floating beside her portrait like a sticker on a
 * storybook page: the cut-out sits on a soft round wash and pops out past
 * its edge. It bobs gently, drifts against the scroll, and lifts and tilts
 * a little under the pointer. While on screen its little scene lives too:
 * steam over the momos, notes from the headphones, sparkles round the
 * books, a mystery spotlight for the film (see VignetteScenes). Still for
 * reduced-motion users.
 */
export function ProfileVignette({ vignette, progress, drift, className, hoverTilt, order, sizes }: ProfileVignetteProps) {
  const reduced = useReducedMotion()
  const y = useTransform(progress, [0, 1], [drift, -drift])
  const [stage, setStage] = useState<Stage>('webp')
  const sources = vignetteSources(vignette.file)
  const box = useRef<HTMLDivElement>(null)
  const onScreen = useInView(box, { margin: '10% 0px' })
  // Steam, notes, sparkles or a spotlight, only while it's on screen and only with motion allowed.
  const live = onScreen && !reduced && stage !== 'missing'

  return (
    <motion.div className={cn('absolute', className)} style={reduced ? undefined : { y }}>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.25 + order * 0.15 }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.5 + order * 0.8, delay: order * 0.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div
            ref={box}
            className={cn(
              'relative aspect-square transition-[scale,rotate] duration-500 ease-story hover:scale-105 motion-reduce:transition-none',
              hoverTilt,
            )}
          >
            {/* The wash it sits on. */}
            <div
              aria-hidden
              className="absolute inset-[9%] rounded-full shadow-[0_14px_28px_-16px_rgb(90_61_38/0.55)] ring-1 ring-gold-300/80"
              style={{ background: WASH[vignette.id] }}
            />
            {live && <VignetteBack id={vignette.id} />}
            {stage === 'missing' ? (
              <MissingVignette vignette={vignette} />
            ) : (
              <img
                key={stage}
                src={stage === 'webp' ? sources.webp : sources.png}
                srcSet={stage === 'webp' ? sources.srcSet : undefined}
                sizes={sizes}
                width={VIGNETTE_SIZE.width}
                height={VIGNETTE_SIZE.height}
                alt={vignette.alt}
                loading="lazy"
                decoding="async"
                onError={() => setStage(stage === 'webp' ? 'png' : 'missing')}
                className="relative size-full object-contain drop-shadow-[0_4px_6px_rgb(90_61_38/0.18)]"
              />
            )}
            {live && <VignetteFront id={vignette.id} />}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/** A soft wash in each picture's own colours. */
const WASH: Record<Vignette['id'], string> = {
  momos: `radial-gradient(circle at 40% 35%, ${palette.cream[50]}, #fbe6d3 60%, #f6d3bb)`,
  music: `radial-gradient(circle at 40% 35%, ${palette.cream[50]}, ${palette.lavender[100]} 60%, ${palette.lavender[200]})`,
  books: `radial-gradient(circle at 40% 35%, ${palette.cream[50]}, #fbeccd 60%, ${palette.gold[300]})`,
  movies: `radial-gradient(circle at 40% 35%, ${palette.cream[50]}, ${palette.blush[100]} 60%, ${palette.blush[200]})`,
}

/** Stands in for a picture that hasn't been added yet: its subject as a small drawing. */
function MissingVignette({ vignette }: { vignette: Vignette }) {
  return (
    <div aria-hidden className="absolute inset-[9%] flex items-center justify-center rounded-full border-2 border-dashed border-gold-300">
      {vignette.id === 'music' ? (
        <Headphones className="size-[42%]" stroke={palette.ink[500]} strokeWidth={1.6} />
      ) : vignette.id === 'movies' ? (
        <Clapperboard className="size-[42%]" stroke={palette.ink[500]} strokeWidth={1.6} />
      ) : (
        <TraitIcon icon={vignette.id === 'momos' ? 'momoNote' : 'bookStar'} className="size-[50%]" />
      )}
    </div>
  )
}
