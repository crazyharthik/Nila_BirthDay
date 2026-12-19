import { type ReactNode, useRef } from 'react'
import type { ChapterContent } from '@/content/types'
import { cn } from '@/lib/cn'
import { FULL_MOTION, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { useStoryActions } from '@/story/storyContext'
import { MOODS } from '@/theme/moods'

interface ChapterProps {
  chapter: ChapterContent
  children: ReactNode
  className?: string
  /** Height of the scene. Use a taller value, e.g. 'min-h-[180svh]', for long scroll-driven scenes. */
  heightClass?: string
  /**
   * Ease the scene back (fade, shrink) as the reader scrolls past. Turn it
   * off for a chapter whose page flows straight into the next chapter's, so
   * no strip of sky opens between them.
   */
  recede?: boolean
}

/**
 * A full-screen story section. It:
 *  - tells the story which chapter is in view (sky, progress rail);
 *  - plays the chapter's entrance transition, scrubbed to scroll;
 *  - eases the scene back as the reader moves on (unless `recede` is off);
 *  - gives every descendant with `data-depth` scroll parallax (see <Parallax>).
 * All motion is skipped for reduced-motion users; content is fully
 * visible by default and only hidden by GSAP once it has taken over.
 */
export function Chapter({ chapter, children, className, heightClass = 'min-h-svh', recede = true }: ChapterProps) {
  const ref = useRef<HTMLElement>(null)
  const { setActive } = useStoryActions()

  useGSAP(
    () => {
      const section = ref.current
      if (!section) return

      ScrollTrigger.create({
        trigger: section,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && setActive(chapter.id),
      })

      const mm = gsap.matchMedia()
      mm.add(FULL_MOTION, () => {
        const stage = section.querySelector('[data-chapter-stage]')
        const exit = section.querySelector('[data-chapter-exit]')
        const veil = section.querySelector('[data-chapter-veil]')
        const backdrop = section.querySelector('[data-chapter-backdrop]')
        const scrub = { trigger: section, scrub: 0.6 }

        switch (chapter.transition) {
          case 'fade-rise':
            gsap.fromTo(
              stage,
              { autoAlpha: 0, y: 80 },
              { autoAlpha: 1, y: 0, ease: 'none', scrollTrigger: { ...scrub, start: 'top 85%', end: 'top 35%' } },
            )
            break
          case 'iris':
            // The circle opens onto the chapter's own sky, which then fades
            // away once the shared sky behind the story has caught up.
            gsap.set(backdrop, { display: 'block' })
            gsap
              .timeline({ scrollTrigger: { ...scrub, start: 'top bottom', end: 'top -25%' } })
              .fromTo(
                stage,
                { clipPath: 'circle(5% at 50% 55%)' },
                { clipPath: 'circle(75% at 50% 50%)', ease: 'power1.in', duration: 0.7 },
              )
              .to(backdrop, { autoAlpha: 0, ease: 'none', duration: 0.3 })
            break
          case 'veil':
            // A mist over the chapter that sinks and dissolves. Its top edge
            // is always transparent, so it never draws a seam against the
            // chapter above.
            gsap.set(veil, { display: 'block' })
            gsap.fromTo(
              veil,
              { autoAlpha: 1, yPercent: 0 },
              { autoAlpha: 0, yPercent: 30, ease: 'none', scrollTrigger: { ...scrub, start: 'top 95%', end: 'top 15%' } },
            )
            break
          case 'none':
            break
        }

        if (recede) {
          gsap.to(exit, {
            autoAlpha: 0.2,
            scale: 0.97,
            yPercent: -3,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'bottom 70%', end: 'bottom top', scrub: true },
          })
        }

        gsap.utils.toArray<HTMLElement>('[data-depth]', section).forEach((el) => {
          const depth = Number(el.dataset.depth) || 0
          gsap.fromTo(
            el,
            { y: depth * 120 },
            {
              y: depth * -120,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: ref, dependencies: [chapter.id, chapter.transition, recede, setActive] },
  )

  return (
    <section
      ref={ref}
      id={chapter.id}
      tabIndex={-1}
      aria-labelledby={`${chapter.id}-title`}
      className={cn('relative isolate flex overflow-hidden focus:outline-none', heightClass, className)}
    >
      <div data-chapter-exit className="relative flex w-full flex-1 origin-top">
        <div data-chapter-stage className="relative isolate flex w-full flex-1">
          {chapter.transition === 'iris' && (
            <div
              data-chapter-backdrop
              aria-hidden
              className="absolute inset-0 -z-10 hidden"
              style={{ background: MOODS[chapter.mood].sky }}
            />
          )}
          {children}
        </div>
      </div>
      {chapter.transition === 'veil' && (
        <div
          data-chapter-veil
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 hidden bg-[linear-gradient(to_bottom,transparent,rgb(13_14_38/0.92)_28%,rgb(28_30_71/0.95))]"
        />
      )}
    </section>
  )
}
