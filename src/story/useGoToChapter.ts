import { useReducedMotion } from 'motion/react'
import type { MouseEvent } from 'react'

/**
 * Click handler for links to a chapter: scrolls there (smoothly unless
 * the reader prefers reduced motion) and moves keyboard focus to it.
 */
export function useGoToChapter() {
  const reduced = useReducedMotion()
  return (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    target.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }
}
