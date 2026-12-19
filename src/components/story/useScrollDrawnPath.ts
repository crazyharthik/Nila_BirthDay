import { type MotionValue, useMotionValue, useMotionValueEvent, useSpring } from 'motion/react'
import { type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { heightToLength } from '@/chapters/life-journey/timelinePath'

/** A box inside the container, in px. */
export interface Box {
  left: number
  top: number
  width: number
  height: number
}

/** Position and size of `el` inside `container` (which must be positioned), ignoring transforms. */
export function boxWithin(el: HTMLElement, container: HTMLElement): Box {
  let left = 0
  let top = 0
  let node: HTMLElement | null = el
  while (node && node !== container) {
    left += node.offsetLeft
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { left, top, width: el.offsetWidth, height: el.offsetHeight }
}

/**
 * Builds the path from the boxes of the marked elements (top to bottom)
 * and the container's width. Keep it a stable (module-level) function.
 */
export type PathBuilder<G extends { d: string }> = (boxes: Box[], width: number) => G | null

interface Options<G extends { d: string }> {
  /** The positioned element holding the marked elements. */
  containerRef: RefObject<HTMLElement | null>
  /** Scroll progress through the container: 0 as its top reaches the reading line, 1 as its bottom does. */
  progress: MotionValue<number>
  /** Selector for the elements the path is shaped around, e.g. '[data-dream-card]'. */
  selector: string
  build: PathBuilder<G>
}

/**
 * The working parts of a path that draws itself as the page scrolls:
 *
 *  - measures the marked elements and rebuilds the path whenever the
 *    layout changes size (fonts arriving, rotating the phone);
 *  - turns scroll progress into how much of the path is drawn, so its
 *    tip stays level with the reading line however far it swings
 *    sideways, eased by a soft spring;
 *  - tracks the tip: where it is and which way it's heading (degrees).
 *
 * Attach `lineRef` to the drawn <path> (its `d` is `geo.d`); drive a
 * mask's `pathLength` with `drawn`.
 */
export function useScrollDrawnPath<G extends { d: string }>({ containerRef, progress, selector, build }: Options<G>) {
  const [geo, setGeo] = useState<(G & { width: number; height: number }) | null>(null)
  const lineRef = useRef<SVGPathElement>(null)
  const tableRef = useRef<ReturnType<typeof heightToLength> | null>(null)

  // A passive effect, not a layout one: the container is usually the
  // caller's parent, and React attaches a parent's ref only after its
  // children's layout effects have run.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const measure = () => {
      const boxes = Array.from(container.querySelectorAll<HTMLElement>(selector), (el) => boxWithin(el, container))
      const width = container.offsetWidth
      const height = container.offsetHeight
      const next = build(boxes, width)
      setGeo((prev) =>
        next && prev && prev.d === next.d && prev.width === width && prev.height === height ? prev : next && { ...next, width, height },
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [containerRef, selector, build])

  const target = useMotionValue(0)
  const drawn = useSpring(target, { stiffness: 140, damping: 28, restDelta: 0.0005 })
  const tipX = useMotionValue(0)
  const tipY = useMotionValue(0)
  const tipAngle = useMotionValue(0)

  /** Where the path should be drawn to for the current scroll position. */
  const follow = useCallback(() => {
    const table = tableRef.current
    const container = containerRef.current
    if (!table || !container) return
    target.set(table.at(progress.get() * container.offsetHeight) / table.total)
  }, [containerRef, progress, target])

  const placeTip = useCallback(
    (fraction: number) => {
      const line = lineRef.current
      const table = tableRef.current
      if (!line || !table) return
      const len = fraction * table.total
      const at = line.getPointAtLength(len)
      const back = line.getPointAtLength(Math.max(0, len - 2))
      const ahead = line.getPointAtLength(Math.min(table.total, len + 2))
      tipX.set(at.x)
      tipY.set(at.y)
      tipAngle.set((Math.atan2(ahead.y - back.y, ahead.x - back.x) * 180) / Math.PI)
    },
    [tipX, tipY, tipAngle],
  )

  useMotionValueEvent(progress, 'change', follow)
  useMotionValueEvent(drawn, 'change', placeTip)

  // A new layout: rebuild the height table and settle straight onto the
  // new path (a resize shouldn't replay the drawing).
  useEffect(() => {
    if (!geo || !lineRef.current) return
    tableRef.current = heightToLength(lineRef.current)
    follow()
    drawn.jump(target.get())
    placeTip(target.get())
  }, [geo, follow, placeTip, drawn, target])

  return { geo, lineRef, drawn, tip: { x: tipX, y: tipY, angle: tipAngle } }
}
