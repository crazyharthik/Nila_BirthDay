import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

/** A quiet "keep scrolling" hint with a softly bobbing chevron. Decorative. */
export function ScrollHint({ label, className }: { label: string; className?: string }) {
  return (
    <p aria-hidden className={cn('flex flex-col items-center gap-0.5 text-cream-100/75', className)}>
      <span className="text-[0.82rem] font-medium tracking-[0.02em] [text-shadow:0_1px_6px_rgb(20_12_32/0.8)]">
        {label}
      </span>
      <ChevronDown className="scroll-cue size-4" strokeWidth={1.75} />
    </p>
  )
}
