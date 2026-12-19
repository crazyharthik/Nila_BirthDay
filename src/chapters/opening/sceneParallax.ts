import {
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { createContext, type RefObject, useContext, useEffect, useMemo } from 'react'

export interface SceneParallax {
  /** Pointer position across the window, −1…1, eased. */
  pointerX: MotionValue<number>
  pointerY: MotionValue<number>
  /** 0 when the scene's top is at the top of the window, 1 once it has scrolled away. */
  scroll: MotionValue<number>
  enabled: boolean
}

export const SceneParallaxContext = createContext<SceneParallax | null>(null)

export function useSceneParallaxContext(): SceneParallax {
  const value = useContext(SceneParallaxContext)
  if (!value) throw new Error('ParallaxLayer must be inside a SceneParallaxContext provider')
  return value
}

/**
 * Depth sources for a scene: scroll position everywhere, plus mouse
 * position on devices with a fine pointer. Off for reduced motion.
 */
export function useSceneParallax(target: RefObject<HTMLElement | null>): SceneParallax {
  const reduced = useReducedMotion() ?? false
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 45, damping: 18, mass: 0.6 })
  const pointerY = useSpring(rawY, { stiffness: 45, damping: 18, mass: 0.6 })
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })

  useEffect(() => {
    if (reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, rawX, rawY])

  return useMemo(
    () => ({ pointerX, pointerY, scroll: scrollYProgress, enabled: !reduced }),
    [pointerX, pointerY, scrollYProgress, reduced],
  )
}
