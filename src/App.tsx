import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { ChapterScene } from '@/chapters/ChapterScene'
import { AmbientSky } from '@/components/ambient/AmbientSky'
import { MusicToggle } from '@/components/layout/MusicToggle'
import { SkipLink } from '@/components/layout/SkipLink'
import { StoryFooter } from '@/components/layout/StoryFooter'
import { StoryProgress } from '@/components/layout/StoryProgress'
import { CHAPTERS } from '@/content/story'
import { ScrollTrigger } from '@/lib/gsap'
import { StoryProvider } from '@/story/StoryProvider'

export default function App() {
  // Web fonts change text metrics after first paint; re-measure triggers once they're in.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <StoryProvider chapters={CHAPTERS}>
        <SkipLink />
        <AmbientSky />
        <StoryProgress />
        <MusicToggle />
        <main id="story" tabIndex={-1} className="relative z-10 focus:outline-none">
          {CHAPTERS.map((chapter, index) => (
            <ChapterScene key={chapter.id} chapter={chapter} index={index} nextId={CHAPTERS[index + 1]?.id} />
          ))}
        </main>
        <StoryFooter />
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-40 opacity-[0.05]" />
      </StoryProvider>
    </MotionConfig>
  )
}
