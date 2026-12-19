import type { Transition, Variants } from 'motion/react'

/** House easing: a long, soft settle, like a page coming to rest. */
export const EASE_STORY = [0.22, 1, 0.36, 1] as const

export const settle: Transition = { duration: 1.1, ease: EASE_STORY }

/** Fade up into place. Used for text and small cards. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: settle },
}

/** Stagger children, e.g. words of a line or a group of notes. */
export const stagger = (gap = 0.06, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})
