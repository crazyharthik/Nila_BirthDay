import type { ChapterContent } from '@/content/types'

/** Props every chapter scene receives from the story. */
export interface ChapterSceneProps {
  chapter: ChapterContent
  index: number
  /** Id of the following chapter, for "turn the page" links. */
  nextId?: string
}
