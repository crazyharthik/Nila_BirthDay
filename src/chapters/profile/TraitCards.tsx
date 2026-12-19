import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from 'motion/react'
import type { PointerEvent } from 'react'
import { Sparkle } from '@/components/decor/Ornaments'
import type { ProfileTrait, TraitIcon as TraitIconName } from '@/content/types'
import { palette } from '@/theme/palette'
import { TraitIcon } from './TraitIcon'

const EASE = [0.22, 1, 0.36, 1] as const

const LIST: Variants = { shown: { transition: { staggerChildren: 0.15 } } }
const CARD: Variants = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

/** Each card's watercolour tint, from its drawing. */
const TINT: Record<TraitIconName, string> = {
  bookStar: 'rgb(241 215 156 / 0.5)',
  anchorLeaves: 'rgb(214 230 200 / 0.6)',
  momoNote: 'rgb(246 211 187 / 0.55)',
  heartHands: 'rgb(249 207 215 / 0.6)',
}

/**
 * The four storybook cards: one column on phones, two by two from `md`.
 * They rise in one after another as the list scrolls into view.
 */
export function TraitCards({ traits, label }: { traits: readonly ProfileTrait[]; label: string }) {
  const reduced = useReducedMotion()
  return (
    <motion.ul
      aria-label={label}
      variants={LIST}
      initial={reduced ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto grid max-w-4xl gap-5 px-5 sm:px-8 md:grid-cols-2 md:gap-7"
    >
      {traits.map((trait) => (
        <TraitCard key={trait.id} trait={trait} still={!!reduced} />
      ))}
    </motion.ul>
  )
}

/**
 * One card: cream paper with a fine gold double edge and a wash of colour.
 * Under a mouse it tilts toward the pointer with a soft sheen following
 * it, and its medallion lifts; on touch screens it simply sits still.
 */
function TraitCard({ trait, still }: { trait: ProfileTrait; still: boolean }) {
  const tiltX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (still || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    tiltY.set((x - 0.5) * 7)
    tiltX.set((0.5 - y) * 7)
    event.currentTarget.style.setProperty('--mx', `${Math.round(x * 100)}%`)
    event.currentTarget.style.setProperty('--my', `${Math.round(y * 100)}%`)
  }
  const onPointerLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <motion.li variants={CARD} className="[perspective:900px]">
      <motion.div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{ rotateX: tiltX, rotateY: tiltY, backgroundImage: `radial-gradient(130% 90% at 0% 0%, ${TINT[trait.icon]}, transparent 62%)` }}
        className="group relative flex h-full flex-col items-center overflow-hidden rounded-[1.75rem] bg-cream-50 px-6 pt-8 pb-7 text-center shadow-[0_18px_40px_-24px_rgb(90_61_38/0.55),0_2px_6px_rgb(90_61_38/0.06)] ring-1 ring-gold-300/90 transition-shadow duration-500 hover:shadow-[0_26px_50px_-22px_rgb(90_61_38/0.6),0_2px_6px_rgb(90_61_38/0.08)] sm:px-8 md:flex-row md:items-start md:gap-5 md:text-left"
      >
        {/* The inner gold line of the double edge. */}
        <div aria-hidden className="pointer-events-none absolute inset-[6px] rounded-[1.4rem] border border-gold-300/70" />
        {/* A sheen that follows the pointer. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(16rem_circle_at_var(--mx,50%)_var(--my,0%),rgb(255_255_255/0.6),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <Sparkle
          className="absolute top-4 right-5 w-3 scale-50 opacity-0 transition-[opacity,scale] duration-500 group-hover:scale-100 group-hover:opacity-100"
          color={palette.gold[500]}
        />

        <span className="relative flex size-[4.25rem] shrink-0 items-center justify-center rounded-full bg-cream-50 shadow-[0_10px_20px_-12px_rgb(90_61_38/0.6)] ring-2 ring-gold-300 transition-[scale,rotate] duration-500 ease-story group-hover:scale-110 group-hover:rotate-[-5deg] motion-reduce:transition-none">
          <span aria-hidden className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle at 50% 40%, #fffdf8, ${TINT[trait.icon]})` }} />
          <TraitIcon icon={trait.icon} className="relative size-12" />
        </span>

        <div className="relative mt-4 md:mt-1">
          <h3 className="font-display text-[1.32rem] leading-snug font-semibold text-ink-800 md:text-[1.4rem]">
            {trait.title}
            {trait.titleAside && (
              <>
                {' '}
                <span className="font-hand text-[1.5rem] font-bold whitespace-nowrap text-gold-700">{trait.titleAside}</span>
              </>
            )}
          </h3>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-600 md:text-[1.02rem]">{trait.text}</p>
        </div>
      </motion.div>
    </motion.li>
  )
}
