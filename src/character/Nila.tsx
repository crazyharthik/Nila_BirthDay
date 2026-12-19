import { memo, useId } from 'react'
import { cn } from '@/lib/cn'
import { EXPRESSIONS, FRAME, NILA, POSES } from './identity'
import { Jasmine, Jhumka } from './parts/Accessories'
import { Ear, FaceBase, Features } from './parts/Face'
import { HairBack, HairCrown, HairFrontLock, HairTuck } from './parts/Hair'
import { Torso } from './parts/Torso'
import type { NilaPreset } from './types'

export interface NilaProps extends Partial<NilaPreset> {
  /** Blink, breathe and hair sway. Always off for reduced-motion users (CSS). */
  animated?: boolean
  /** Accessible description. Ignored when `decorative`. */
  title?: string
  /** Hide from assistive tech when the scene already describes her. */
  decorative?: boolean
  className?: string
}

/**
 * Nila, drawn from the shared identity in ./identity.ts.
 *
 * Layer order, back to front: back hair → (jasmine) → neck and outfit →
 * face → features → front lock → crown → ear, tuck and jhumka.
 */
export const Nila = memo(function Nila({
  pose = 'portrait',
  expression = 'softSmile',
  outfit = 'lavenderKurti',
  accessories = { earrings: true },
  animated = true,
  title = 'Illustration of Nila, smiling, with long curly black hair',
  decorative = false,
  className,
}: NilaProps) {
  const uid = `nila${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const p = POSES[pose]
  const e = EXPRESSIONS[expression]
  const [px, py] = FRAME.neckPivot
  const { skin, hair, eyes } = NILA

  return (
    <svg
      viewBox={`0 0 ${FRAME.width} ${FRAME.height}`}
      className={cn('block h-auto w-full', className)}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-labelledby={decorative ? undefined : `${uid}-title`}
    >
      {!decorative && <title id={`${uid}-title`}>{title}</title>}
      <defs>
        <radialGradient id={`${uid}-skin`} cx="0.42" cy="0.38" r="0.75">
          <stop offset="0" stopColor={skin.light} />
          <stop offset="0.55" stopColor={skin.base} />
          <stop offset="1" stopColor={skin.shadow} />
        </radialGradient>
        <linearGradient id={`${uid}-jaw`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0.55" stopColor={skin.deep} stopOpacity="0" />
          <stop offset="1" stopColor={skin.deep} stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id={`${uid}-blush`}>
          <stop offset="0" stopColor={skin.blush} stopOpacity="0.5" />
          <stop offset="1" stopColor={skin.blush} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-iris`} cx="0.5" cy="0.65" r="0.6">
          <stop offset="0" stopColor={eyes.irisLight} />
          <stop offset="1" stopColor={eyes.iris} />
        </radialGradient>
        <linearGradient id={`${uid}-crown`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hair.mid} />
          <stop offset="1" stopColor={hair.base} />
        </linearGradient>
        <linearGradient id={`${uid}-cloth-shade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.16" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      <g className={animated ? 'nila-breathe' : undefined}>
        <g transform={`rotate(${p.tilt * 0.5} ${px} ${py})`}>
          <HairBack />
          {accessories.jasmine && <Jasmine />}
        </g>

        <Torso outfit={outfit} uid={uid} />

        <g transform={`rotate(${p.tilt} ${px} ${py})`}>
          <FaceBase uid={uid} />
          <Features uid={uid} pose={p} expression={e} animated={animated} />
          <HairFrontLock animated={animated} />
          <HairCrown uid={uid} />
          <Ear />
          <HairTuck />
          {accessories.earrings && <Jhumka />}
        </g>
      </g>
    </svg>
  )
})
