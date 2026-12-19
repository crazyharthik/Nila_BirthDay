import type { ChapterContent } from '@/content/types'
import { cn } from '@/lib/cn'
import { Flourish } from '../decor/Ornaments'
import { RevealText } from './RevealText'

interface ChapterHeadingProps {
  chapter: ChapterContent
  align?: 'left' | 'center'
  className?: string
}

/** Kicker, title (the chapter's accessible name), flourish and intro line. */
export function ChapterHeading({ chapter, align = 'left', className }: ChapterHeadingProps) {
  const centered = align === 'center'
  return (
    <header className={cn(centered && 'text-center', className)}>
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold-300">{chapter.kicker}</p>
      <h2
        id={`${chapter.id}-title`}
        className="mt-3 font-display text-[clamp(2.6rem,9vw,5.5rem)] font-semibold leading-[0.95] text-balance text-cream-50"
      >
        <RevealText text={chapter.title} />
      </h2>
      <Flourish className={cn('mt-5 w-36', centered && 'mx-auto')} />
      {chapter.intro && (
        <p className={cn('mt-5 max-w-md text-lg leading-relaxed text-cream-100/85', centered && 'mx-auto')}>
          {chapter.intro}
        </p>
      )}
    </header>
  )
}
