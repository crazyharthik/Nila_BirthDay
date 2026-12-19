import { STORY } from '@/content/story'
import { Sparkle } from '../decor/Ornaments'

export function StoryFooter() {
  return (
    <footer className="relative z-10 flex flex-col items-center gap-3 px-6 pt-10 pb-14 text-center">
      <Sparkle className="w-4 opacity-70" />
      <p className="font-display text-lg text-cream-100/80">
        {STORY.title} · {STORY.subtitle}
      </p>
      <p className="text-xs tracking-[0.3em] text-cream-100/50 uppercase">The end, and a new beginning</p>
    </footer>
  )
}
