import type { ReactNode } from 'react'

interface ParallaxProps {
  /**
   * How far the layer drifts while its chapter scrolls past. Positive
   * values lag behind (feel far away); negative values lead (feel close).
   * Around ±0.1–0.4 reads well.
   */
  depth: number
  children: ReactNode
  className?: string
}

/**
 * Marks a layer for scroll parallax. The enclosing <Chapter> animates
 * every `data-depth` element, so there is one set of triggers per chapter.
 */
export function Parallax({ depth, children, className }: ParallaxProps) {
  return (
    <div data-depth={depth} className={className}>
      {children}
    </div>
  )
}
