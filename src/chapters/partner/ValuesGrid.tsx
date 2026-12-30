import { Handshake, Heart, type LucideIcon, MessageCircleHeart, Music, Scale, ShieldCheck, Sparkles } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { PARTNER } from '@/content/story'
import type { PartnerValue } from '@/content/types'
import { cn } from '@/lib/cn'

const ICONS: Record<PartnerValue['icon'], LucideIcon> = {
  music: Music,
  respect: ShieldCheck,
  loyalty: Heart,
  maturity: Scale,
  communication: MessageCircleHeart,
  equality: Handshake,
  honesty: Sparkles,
}

const EASE = [0.22, 1, 0.36, 1] as const
const GRID: Variants = { shown: { transition: { staggerChildren: 0.08 } } }
const CARD: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

/**
 * How her life partner should be: a short header (eyebrow, title, intro),
 * then small frosted-glass cards, each with a gold drawing, arriving one
 * after another as the grid scrolls into view. One column on phones, two
 * on tablets, three on desktops; a card left alone on the last row is
 * centred, at the same width as the rest.
 */
export function ValuesGrid() {
  const reduced = useReducedMotion()
  const { eyebrow, heading, intro, items } = PARTNER.values
  const titleId = 'partner-values-title'

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full max-w-4xl">
      <header className="mb-6 text-center">
        {/* amber-800, like the chapter's eyebrow, so the small capitals read clearly (WCAG AA). */}
        <p className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">{eyebrow}</p>
        {/* At 24 px and up this is large text, so #9A6F32 (3.9:1 on the page) passes WCAG AA. */}
        <h3 id={titleId} className="mt-2 font-display text-2xl leading-snug text-balance text-[#9A6F32] italic md:text-3xl">
          {heading}
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-balance text-[#5C401F]/85 md:text-base">{intro}</p>
      </header>
      <motion.ul
        variants={GRID}
        initial={reduced ? false : 'hidden'}
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
      >
        {items.map((value, i) => {
          const Icon = ICONS[value.icon]
          const last = i === items.length - 1
          return (
            <motion.li
              key={value.id}
              variants={CARD}
              className={cn(
                'flex items-start gap-3 rounded-xl border border-[#C8A464]/45 bg-white/75 p-4 shadow-sm backdrop-blur-md transition-[translate,box-shadow] duration-300 ease-story hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                // Alone on the last row of two columns: centred, as wide as one column.
                last && items.length % 2 === 1 && 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]',
                // Alone on the last row of three: in the middle column.
                last && items.length % 3 === 1 && 'md:col-span-1 md:col-start-2 md:mx-0 md:w-auto',
              )}
            >
              <span aria-hidden className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FFF6E5] ring-1 ring-[#C8A464]/45">
                <Icon className="size-[1.1rem] text-[#9A6F32]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h4 className="font-display text-[1.05rem] leading-snug font-semibold text-[#4A3319]">{value.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-ink-600">{value.text}</p>
              </div>
            </motion.li>
          )
        })}
      </motion.ul>
    </section>
  )
}
