import { Chapter } from '@/components/story/Chapter'
import type { ChapterSceneProps } from './types'

/**
 * An empty, full-screen anchor for a chapter that isn't written yet
 * (e.g. #chapter-01, where the opening's button leads). Readers see
 * only the sky; in development a faint label marks the spot.
 */
export function ChapterPlaceholder({ chapter }: ChapterSceneProps) {
  return (
    <Chapter chapter={chapter}>
      <h2 id={`${chapter.id}-title`} className="sr-only">
        {chapter.kicker}: {chapter.title}
      </h2>
      {import.meta.env.DEV && (
        <p
          aria-hidden
          className="m-auto rounded-full border border-dashed border-cream-50/25 px-4 py-1.5 text-[0.65rem] font-bold tracking-[0.3em] text-cream-100/45 uppercase"
        >
          {chapter.kicker} · placeholder
        </p>
      )}
    </Chapter>
  )
}
