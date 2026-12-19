import type { DecoratedText } from '@/content/types'
import { cn } from '@/lib/cn'
import { useGoToChapter } from '@/story/useGoToChapter'

interface BeginButtonProps {
  label: DecoratedText
  /** Anchor to scroll to, e.g. "chapter-01". */
  targetId: string
  /** Optional override: run this instead of scrolling (e.g. to unlock chapters). */
  onBegin?: () => void
  className?: string
}

/**
 * The opening's call to action: a warm cream-to-gold pill with an outer
 * glow that breathes gently. It is a real link to the next chapter, so it
 * works by keyboard and without JavaScript; with JavaScript it scrolls
 * smoothly (instantly for reduced motion) and moves focus there.
 */
export function BeginButton({ label, targetId, onBegin, className }: BeginButtonProps) {
  const goTo = useGoToChapter()

  return (
    <a
      href={`#${targetId}`}
      onClick={(event) => {
        if (onBegin) {
          event.preventDefault()
          onBegin()
        } else {
          goTo(event, targetId)
        }
      }}
      className={cn(
        'group relative inline-flex rounded-full transition-transform duration-300 ease-story',
        'hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',
        className,
      )}
    >
      {/* Outer glow */}
      <span
        aria-hidden
        className="soft-breathe absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgb(255_220_150/0.75),rgb(255_220_150/0))] blur-sm"
      />
      <span className="cta-breathe relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-9 py-3 text-[1.05rem] font-extrabold tracking-[0.01em] text-[#6b4519]">
        {/* Face, with a shimmer sweeping across it now and then */}
        <span
          aria-hidden
          className="absolute inset-0 overflow-hidden rounded-full bg-[linear-gradient(180deg,#fffaf0,#f8e6bd_55%,#eecb85)] shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_-2px_6px_rgb(214_160_80/0.35),0_10px_30px_-10px_rgb(240_180_100/0.85)] ring-1 ring-gold-400/80"
        >
          <span className="cta-shimmer absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.9),transparent)]" />
        </span>
        <span className="relative">{label.text}</span>
        {label.emoji && (
          <span aria-hidden className="relative">
            {label.emoji}
          </span>
        )}
      </span>
    </a>
  )
}
