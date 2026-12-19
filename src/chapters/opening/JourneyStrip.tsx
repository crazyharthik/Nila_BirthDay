import type { JourneyStep } from '@/content/types'
import { cn } from '@/lib/cn'

/** Past: a filled point — what has already happened. */
function PastNode() {
  return <span className="block size-2.5 rounded-full bg-cream-100 shadow-[0_0_8px_2px_rgb(255_240_210/0.55)]" />
}

/** Present: a softly glowing, breathing point — where she is now. */
function PresentNode() {
  return (
    <span className="relative grid size-3.5 place-items-center">
      <span className="soft-breathe absolute -inset-1.5 rounded-full bg-[radial-gradient(closest-side,rgb(255_226_170/0.85),transparent)]" />
      <span className="relative block size-3 rounded-full bg-gold-300 ring-2 ring-cream-50/70" />
    </span>
  )
}

/** Future: a tiny compass star — still to be explored. */
function FutureNode() {
  return (
    <svg viewBox="0 0 16 16" className="block size-4 overflow-visible drop-shadow-[0_0_5px_rgb(255_232_190/0.7)]">
      <circle cx={8} cy={8} r={6.4} fill="#2a2140" stroke="#fbf0d6" strokeWidth={1.1} />
      <path d="M8 3.2 L9 7 L12.8 8 L9 9 L8 12.8 L7 9 L3.2 8 L7 7 Z" fill="#f1d79c" />
    </svg>
  )
}

const NODES = { past: PastNode, present: PresentNode, future: FutureNode } as const

interface JourneyStripProps {
  steps: readonly JourneyStep[]
  className?: string
}

/**
 * Past • Present • Future: three labels over a delicate glowing dotted
 * path, with a milestone under each. A quiet preview of the story's shape.
 * Labels take their size from the surrounding text (set font-size on a parent).
 */
export function JourneyStrip({ steps, className }: JourneyStripProps) {
  return (
    <div className={cn('relative mx-auto w-full max-w-[17rem] sm:max-w-[19rem]', className)}>
      {/* Path between the first and last milestones (column centres), level with the nodes. */}
      <div aria-hidden className="pointer-events-none absolute right-[16.67%] bottom-[7px] left-[16.67%] h-[2px]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--color-cream-100),var(--color-gold-300),var(--color-cream-100))] opacity-80 shadow-[0_0_6px_rgb(255_236_200/0.7)] [mask-image:repeating-linear-gradient(90deg,black_0_3px,transparent_3px_7px)]" />
        <div className="journey-light absolute inset-0">
          <span className="absolute -top-[3px] -left-1 size-2 rounded-full bg-cream-50 shadow-[0_0_10px_3px_rgb(255_232_190/0.75)]" />
        </div>
      </div>

      {/* Bullets between the labels, as in "Past • Present • Future". */}
      {['33.33%', '66.67%'].map((left) => (
        <span
          key={left}
          aria-hidden
          className="absolute top-[0.75em] -translate-x-1/2 -translate-y-1/2 text-[0.8em] leading-none text-gold-300/80"
          style={{ left }}
        >
          •
        </span>
      ))}

      <ol aria-label="Her story: past, present and future" className="relative grid grid-cols-3">
        {steps.map((step) => {
          const Node = NODES[step.id]
          return (
            <li key={step.id} className="flex flex-col items-center gap-2">
              <span className="text-[1em] leading-[1.5] font-semibold tracking-[0.04em] text-cream-50/95 [text-shadow:0_1px_8px_rgb(20_12_32/0.9)]">
                {step.label}
              </span>
              <span aria-hidden className="grid h-4 place-items-center">
                <Node />
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
