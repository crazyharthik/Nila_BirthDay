import { motion, useTransform } from 'motion/react'
import type { ReactNode } from 'react'
import { useSceneParallaxContext } from './sceneParallax'

interface ParallaxLayerProps {
  /** How strongly the layer follows the mouse (≈ px × 14 at the window edge). */
  pointer?: number
  /** How far the layer lags (+) or leads (−) while the scene scrolls away (× 160 px). */
  scroll?: number
  className?: string
  children: ReactNode
}

/** A layer of the scene that drifts with the mouse and scroll to suggest depth. */
export function ParallaxLayer({ pointer = 0, scroll = 0, className, children }: ParallaxLayerProps) {
  const { pointerX, pointerY, scroll: progress, enabled } = useSceneParallaxContext()
  const x = useTransform(pointerX, (v) => v * pointer * 14)
  const y = useTransform([pointerY, progress], ([py, s]: number[]) => py * pointer * 10 + s * scroll * 160)

  return (
    <motion.div className={className} style={enabled ? { x, y } : undefined}>
      {children}
    </motion.div>
  )
}
