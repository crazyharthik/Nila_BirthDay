import { type MotionProps, useReducedMotion } from 'motion/react'
import { EASE_STORY } from '@/lib/motion'

/**
 * When each part of the opening appears: [delay, duration] in seconds.
 *
 * 0.0–0.7  the evening painting fades in from dark and settles; stars twinkle
 * 0.5–1.2  Nila glides up (only when drawn as a separate layer)
 * 0.9–1.6  paper notes, butterflies and golden dust begin to drift
 * 1.2–2.0  "Happy Birthday", NILA and "Her Little Universe" (with a golden shimmer)
 * 1.8–2.6  quote, journey strip, "Let's Begin" and the scroll hint
 */
export const OPENING_CUES = {
  sky: [0, 0.7],
  painting: [0, 1.6],
  stars: [0.1, 0.6],
  nila: [0.5, 0.7],
  notes: [0.9, 0.7],
  butterflies: [1, 0.6],
  eyebrow: [1.2, 0.45],
  title: [1.35, 0.55],
  subtitle: [1.5, 0.5],
  quote: [1.8, 0.45],
  journey: [1.95, 0.45],
  cta: [2.1, 0.4],
  hint: [2.2, 0.4],
} as const satisfies Record<string, readonly [delay: number, duration: number]>

export type OpeningCue = keyof typeof OPENING_CUES

interface RevealFrom {
  y?: number
  scale?: number
}

/**
 * Returns a function that gives Motion props for one cue of the opening
 * sequence. With reduced motion everything is simply there from the start.
 */
export function useOpeningReveal() {
  const reduced = useReducedMotion()
  return (cue: OpeningCue, from: RevealFrom = { y: 16 }): MotionProps => {
    if (reduced) return { initial: false }
    const [delay, duration] = OPENING_CUES[cue]
    return {
      initial: { opacity: 0, y: from.y ?? 0, scale: from.scale ?? 1 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { delay, duration, ease: EASE_STORY },
    }
  }
}
