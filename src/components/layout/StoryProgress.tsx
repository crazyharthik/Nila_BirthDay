import { motion, useScroll, useSpring } from 'motion/react'
import { cn } from '@/lib/cn'
import { useStoryState } from '@/story/storyContext'
import { useGoToChapter } from '@/story/useGoToChapter'

/**
 * Reading progress. Phones get a thin bar along the top and the current
 * chapter's name; larger screens get a vertical rail of chapter links.
 */
export function StoryProgress() {
  const { chapters, activeIndex, active } = useStoryState()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const goTo = useGoToChapter()

  return (
    <>
      <div aria-hidden className="fixed inset-x-0 top-0 z-30 h-[3px] bg-cream-50/10 md:hidden">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-lavender-300 via-blush-300 to-gold-300"
          style={{ scaleX: progress }}
        />
      </div>
      {/* The opening introduces itself; the label starts from Chapter 01. */}
      <p
        aria-hidden
        hidden={activeIndex === 0}
        className="fixed top-3 left-4 z-30 rounded-full bg-midnight-900/40 px-3 py-1 text-[0.65rem] font-bold tracking-[0.3em] text-cream-100/80 uppercase backdrop-blur-sm md:hidden"
      >
        {active.kicker}
      </p>

      <nav aria-label="Chapters" className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 md:block lg:right-8">
        <div className="relative">
          <div aria-hidden className="absolute top-3 bottom-3 left-1/2 w-px -translate-x-1/2 bg-cream-50/15">
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-lavender-300 via-blush-300 to-gold-300"
              style={{ scaleY: progress }}
            />
          </div>
          <ol className="relative flex flex-col gap-6">
            {chapters.map((chapter, i) => {
              const current = i === activeIndex
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    onClick={(e) => goTo(e, chapter.id)}
                    aria-current={current ? 'step' : undefined}
                    className="group relative flex size-6 items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'block rounded-full border transition-all duration-500 ease-story',
                        current
                          ? 'size-3 border-gold-300 bg-gold-300 shadow-[0_0_12px_2px_rgb(241_215_156/0.6)]'
                          : 'size-2 border-cream-100/60 bg-midnight-800 group-hover:border-cream-50',
                      )}
                    />
                    <span
                      className={cn(
                        'pointer-events-none absolute right-9 rounded-full bg-midnight-800/85 px-3 py-1 text-xs whitespace-nowrap text-cream-50 backdrop-blur-sm',
                        'translate-x-1 opacity-0 transition-all duration-300',
                        'group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100',
                      )}
                    >
                      {chapter.kicker}: {chapter.title}
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </nav>
    </>
  )
}
