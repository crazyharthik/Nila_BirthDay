import { motion } from 'motion/react'
import type { ReactNode } from 'react'

interface FloatingProps {
  children: ReactNode
  /** Bob height in px. */
  amplitude?: number
  /** Seconds per bob. */
  duration?: number
  delay?: number
  className?: string
}

/** Gently bobs its children up and down. Still for reduced-motion users. */
export function Floating({ children, amplitude = 10, duration = 6, delay = 0, className }: FloatingProps) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}
