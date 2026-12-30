import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Sparkle } from '@/components/decor/Ornaments'
import { CHAPTERS, LETTER } from '@/content/story'
import { cn } from '@/lib/cn'
import { ScrollTrigger } from '@/lib/gsap'
import { palette } from '@/theme/palette'
import { WaxSeal } from './WaxSeal'

/** The flap's swing: slow at both ends, like paper lifting. */
const SWING = [0.65, 0, 0.35, 1] as const

const PILL =
  'inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#C8A464]/50 bg-white/70 px-5 text-sm font-semibold text-[#4A3319] shadow-sm backdrop-blur-sm transition-[translate,box-shadow,background-color] duration-300 ease-story hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0'

/**
 * A cream envelope sealed with golden wax, with gold dust and soft
 * lavender light round it. Tapping the seal (or anywhere on the envelope)
 * lifts the flap open and slides the letter out over the envelope, with
 * a way back to the start of the story and a way to seal it up again
 * beneath it. Keyboard focus follows: to the letter when it opens, back to
 * the seal when it closes.
 *
 * Moves only `transform` and `opacity`; with reduced motion it opens and
 * closes at once, and the seal holds still.
 */
export function WaxSealEnvelope() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const envelope = useRef<HTMLDivElement>(null)
  const seal = useRef<HTMLButtonElement>(null)
  const letter = useRef<HTMLElement>(null)
  const greetingId = useId()
  const onScreen = useInView(wrap, { margin: '10% 0px' })
  // Where keyboard focus goes after the next change.
  const focusNext = useRef<'letter' | 'seal' | null>(null)

  useEffect(() => {
    const target = focusNext.current === 'letter' ? letter.current : focusNext.current === 'seal' ? seal.current : null
    if (!target) return
    focusNext.current = null
    target.focus({ preventScroll: true })
  }, [open])

  const openLetter = () => {
    if (open) return
    focusNext.current = 'letter'
    setOpen(true)
  }

  /** Bring the envelope into view, centred. */
  const showEnvelope = () => envelope.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })

  const closeLetter = () => {
    focusNext.current = 'seal'
    setOpen(false)
    // Start back up to the envelope as the letter folds away...
    showEnvelope()
  }

  // ...and once it's gone (the page is shorter now, which can cut that scroll short), make sure the envelope is in full view.
  const settle = () => {
    ScrollTrigger.refresh()
    const box = envelope.current?.getBoundingClientRect()
    if (box && (box.top < 0 || box.bottom > window.innerHeight)) showEnvelope()
  }

  const replay = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    document.getElementById(CHAPTERS[0].id)?.focus({ preventScroll: true })
  }

  return (
    <div ref={wrap} className="relative mx-auto w-full max-w-lg">
      {/* Room above for the flap once it lifts open (half the envelope's height; 16:10 makes that 31% of its width). */}
      <div className="relative pt-[31%]">
        <EnvelopeGlow />

        <div
          ref={envelope}
          onClick={openLetter}
          className={cn(
            'relative aspect-[16/10] rounded-2xl border border-[#C8A464]/50 bg-[#FFFBF2] shadow-xl [perspective:1400px]',
            !open && 'cursor-pointer',
          )}
        >
          <EnvelopeBody />

          {/* The flap: its outside shows while sealed; lifted open, its lavender-lined inside. */}
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1/2 origin-top [transform-style:preserve-3d]"
            initial={false}
            animate={{ transform: open ? 'rotateX(180deg)' : 'rotateX(0deg)' }}
            transition={reduced ? { duration: 0 } : { duration: open ? 0.75 : 0.6, ease: SWING, delay: open ? 0.15 : 0.3 }}
          >
            <FlapFace side="outside" />
            <FlapFace side="inside" />
          </motion.div>

          <AnimatePresence initial={false}>
            {!open && (
              <motion.button
                key="seal"
                ref={seal}
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  openLetter()
                }}
                initial={{ opacity: 0, transform: 'scale(0.8)' }}
                animate={{ opacity: 1, transform: 'scale(1)' }}
                exit={{ opacity: 0, transform: 'scale(0.7)' }}
                transition={reduced ? { duration: 0 } : { duration: 0.35, ease: 'easeOut', delay: 0.75 }}
                // The seal's centre sits on the flap's tip, at the middle of the envelope.
                className="group absolute top-1/2 left-1/2 z-10 flex -translate-x-1/2 -translate-y-[2.75rem] flex-col items-center gap-2 rounded-3xl p-1.5 sm:-translate-y-[3.125rem]"
              >
                <WaxSeal
                  initial={LETTER.sealInitial}
                  live={onScreen && !reduced}
                  className="size-[4.5rem] transition-[translate] duration-300 ease-story group-hover:-translate-y-0.5 motion-reduce:transition-none sm:size-20"
                />
                <span className="rounded-full border border-[#C8A464]/50 bg-white/80 px-3 py-1 text-xs font-semibold whitespace-nowrap text-[#4A3319] shadow-sm backdrop-blur-sm">
                  <span aria-hidden className="mr-1">
                    {LETTER.sealLabel.emoji}
                  </span>
                  {LETTER.sealLabel.text}
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Refresh scroll-linked effects once the page has grown or shrunk. */}
      <AnimatePresence onExitComplete={settle}>
        {open && (
          <motion.article
            key="letter"
            ref={letter}
            tabIndex={-1}
            aria-labelledby={greetingId}
            initial={reduced ? false : { opacity: 0, transform: 'translateY(40px) scale(0.96)' }}
            animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
            exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, transform: 'translateY(24px) scale(0.98)', transition: { duration: 0.35, ease: 'easeIn' } }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.55 }}
            onAnimationComplete={() => ScrollTrigger.refresh()}
            // Laid over the envelope, as if just drawn out of it: its top edge sits a little below the open mouth.
            className="relative z-10 mx-auto -mt-[44%] w-[94%] rounded-xl border border-[#C8A464]/45 bg-[linear-gradient(180deg,#FFF9EC,#FBF0DA)] px-6 pt-8 pb-7 shadow-[0_22px_44px_-20px_rgb(90_61_38/0.5)] focus:outline-none sm:px-10 sm:pt-10 sm:pb-9"
          >
            <span aria-hidden className="pointer-events-none absolute inset-2 rounded-lg border border-[#C8A464]/30" />
            <p id={greetingId} className="font-hand text-[2.1rem] leading-none text-[#7A4D14] sm:text-[2.4rem]">
              {LETTER.greeting}
            </p>
            <div className="mt-5 space-y-4 font-display text-[1.02rem] leading-[1.75] text-[#5C401F] italic sm:text-[1.08rem]">
              {LETTER.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-7 text-right font-hand text-[1.55rem] leading-snug text-[#7A4D14] sm:text-[1.75rem]">
              {LETTER.signOff.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </motion.article>
        )}
        {open && (
          <motion.div
            key="actions"
            initial={reduced ? false : { opacity: 0, transform: 'translateY(12px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.2 } }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 1.1 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button type="button" onClick={replay} className={PILL}>
              {LETTER.replay}
              <span aria-hidden>↑</span>
            </button>
            <button type="button" onClick={closeLetter} className={PILL}>
              {LETTER.close}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Soft lavender light and drifting gold dust round the envelope, with a few sparkles. */
function EnvelopeGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute -inset-x-6 -top-2 -bottom-10 -z-10 sm:-inset-x-14">
      <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_62%,rgb(220_209_244/0.55),transparent_72%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(38%_32%_at_22%_30%,rgb(241_215_156/0.28),transparent_70%),radial-gradient(34%_30%_at_80%_78%,rgb(232_196_224/0.3),transparent_70%)]" />
      <Fireflies tone="day" count={12} mobileCount={8} sizeRange={[4, 10]} wander={22} yRange={[6, 94]} seed={0x5ea1} />
      <Sparkle className="sparkle-twinkle absolute top-[18%] left-[4%] w-3 [--delay:-0.8s]" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute top-[8%] right-[10%] w-3.5 [--delay:-2s]" color={palette.gold[500]} />
      <Sparkle className="sparkle-twinkle absolute right-[2%] bottom-[16%] w-3 [--delay:-1.3s]" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute bottom-[6%] left-[12%] w-2.5 [--delay:-2.7s]" color={palette.lavender[300]} />
    </div>
  )
}

/**
 * The envelope's back: side and bottom flaps folded in, gold fold lines,
 * and the lavender lining inside, seen once the top flap lifts.
 */
function EnvelopeBody() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden rounded-2xl">
      <svg viewBox="0 0 160 100" preserveAspectRatio="none" className="size-full">
        <defs>
          <linearGradient id="envelope-lining" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E9DDF4" />
            <stop offset="1" stopColor="#F6EEF8" />
          </linearGradient>
          <linearGradient id="envelope-side-l" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F8ECD6" />
            <stop offset="1" stopColor="#FCF4E4" />
          </linearGradient>
          <linearGradient id="envelope-side-r" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#F8ECD6" />
            <stop offset="1" stopColor="#FCF4E4" />
          </linearGradient>
          <linearGradient id="envelope-bottom" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FFF9EE" />
            <stop offset="1" stopColor="#FDF3E2" />
          </linearGradient>
        </defs>
        <polygon points="0,0 160,0 80,50" fill="url(#envelope-lining)" />
        <polygon points="0,0 80,50 0,100" fill="url(#envelope-side-l)" />
        <polygon points="160,0 80,50 160,100" fill="url(#envelope-side-r)" />
        <polygon points="0,100 80,52 160,100" fill="url(#envelope-bottom)" />
        <g fill="none" stroke="#C8A464" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <polyline points="0,0 80,50 160,0" vectorEffect="non-scaling-stroke" />
          <polyline points="0,100 80,52 160,100" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
    </div>
  )
}

/**
 * One face of the top flap. The outside is cream with a gold edge; the
 * inside, lined in lavender, faces back and shows once the flap has
 * swung up over the top edge (so it's drawn point-up, and turned over).
 */
function FlapFace({ side }: { side: 'outside' | 'inside' }) {
  const inside = side === 'inside'
  return (
    <div
      className={cn('absolute inset-0 overflow-hidden [backface-visibility:hidden]', inside ? 'rounded-b-2xl' : 'rounded-t-2xl')}
      style={inside ? { transform: 'rotateX(180deg)' } : undefined}
    >
      <svg viewBox="0 0 160 50" preserveAspectRatio="none" className="size-full drop-shadow-[0_3px_3px_rgb(90_61_38/0.12)]">
        <defs>
          <linearGradient id={`flap-${side}`} x1="0" y1={inside ? '1' : '0'} x2="0" y2={inside ? '0' : '1'}>
            <stop offset="0" stopColor={inside ? '#EFE5F7' : '#FFF8EA'} />
            <stop offset="1" stopColor={inside ? '#E4D6F1' : '#F7E8CC'} />
          </linearGradient>
        </defs>
        <polygon points={inside ? '0,50 160,50 80,0' : '0,0 160,0 80,50'} fill={`url(#flap-${side})`} />
        <polyline
          points={inside ? '0,50 80,0 160,50' : '0,0 80,50 160,0'}
          fill="none"
          stroke="#C8A464"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
