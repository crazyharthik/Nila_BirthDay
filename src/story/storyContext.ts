import { createContext, useContext } from 'react'
import type { ChapterContent } from '@/content/types'

export interface StoryState {
  chapters: readonly ChapterContent[]
  activeIndex: number
  active: ChapterContent
}

export interface StoryActions {
  /** Called by a chapter when it becomes the one in view. */
  setActive: (id: string) => void
}

/** Changes as the reader scrolls. Only subscribe where you need it. */
export const StoryStateContext = createContext<StoryState | null>(null)

/** Stable: never changes, so chapters using it don't re-render on scroll. */
export const StoryActionsContext = createContext<StoryActions | null>(null)

export function useStoryState(): StoryState {
  const value = useContext(StoryStateContext)
  if (!value) throw new Error('useStoryState must be used inside <StoryProvider>')
  return value
}

export function useStoryActions(): StoryActions {
  const value = useContext(StoryActionsContext)
  if (!value) throw new Error('useStoryActions must be used inside <StoryProvider>')
  return value
}
