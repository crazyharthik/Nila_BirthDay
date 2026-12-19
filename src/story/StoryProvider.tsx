import { type ReactNode, useMemo, useState } from 'react'
import type { ChapterContent } from '@/content/types'
import { type StoryActions, StoryActionsContext, StoryStateContext } from './storyContext'

interface StoryProviderProps {
  chapters: readonly ChapterContent[]
  children: ReactNode
}

/** Knows which chapter is in view; the sky, progress rail and chapters share it. */
export function StoryProvider({ chapters, children }: StoryProviderProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '')

  const actions = useMemo<StoryActions>(() => ({ setActive: setActiveId }), [])

  const state = useMemo(() => {
    const activeIndex = Math.max(
      0,
      chapters.findIndex((c) => c.id === activeId),
    )
    return { chapters, activeIndex, active: chapters[activeIndex] }
  }, [chapters, activeId])

  return (
    <StoryActionsContext.Provider value={actions}>
      <StoryStateContext.Provider value={state}>{children}</StoryStateContext.Provider>
    </StoryActionsContext.Provider>
  )
}
