import { Eye, EyeOff } from 'lucide-react'
import { AnimatePresence, MotionConfig, motion, useAnimate, useReducedMotion, type Variants } from 'motion/react'
import { type FormEvent, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { Sparkle } from '@/components/decor/Ornaments'
import { Flutters, type FlutterSpec, SceneLayer } from '@/components/story/sceneEffects'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

// ── Settings: change these ───────────────────────────────────────────────

/** The secret password. Capital letters and spaces don't matter. She types it one letter per box (4 boxes for "nila"). */
const SECRET_PASSWORD = 'nila'

/** When the storybook opens: an exact moment in Indian Standard Time, the same instant on every device in every time zone. */
const UNLOCK_TIME = new Date('2027-01-08T00:00:00+05:30').getTime()

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE

/** The password boxes only appear for the last 10 minutes before UNLOCK_TIME (from 11:50 PM IST on January 7). */
const ENTRY_OPENS = UNLOCK_TIME - 10 * MINUTE

// ── Words ────────────────────────────────────────────────────────────────

const TITLE = 'For Your Eyes Only'

/** The line under the countdown, which changes as the moment comes closer (see subtitleFor). */
const SUBTITLES = {
  days: 'The countdown has begun — just a few more days until your birthday.',
  hours: 'Almost there — just a few more hours until your birthday.',
  minutes: 'Getting so close — just a few more minutes until your day begins.',
  seconds: 'Hold on — just a few more seconds until your birthday.',
  now: 'It’s time! Enter the password to step into your birthday surprise.',
}
const WRONG = 'Hmm, that doesn’t seem right. Try again ✨'
const ACCEPTED = 'Password accepted! Just a little more patience — her birthday surprise opens on Jan 8, 2027 at 12:00 AM IST ✨'

// ─────────────────────────────────────────────────────────────────────────

/** Remembers, for this browser tab, that she has already opened it, so a refresh doesn't ask again. */
const STORAGE_KEY = 'nila-unlocked'

/** Development only: /?nogate skips the gate, to work on the story. The check is removed from production builds. */
const DEV_BYPASS = import.meta.env.DEV && new URLSearchParams(window.location.search).has('nogate')

/** Spaces and capital letters don't count. */
const normalise = (text: string) => text.replace(/\s/g, '').toLowerCase()

/** One box per letter of the password. */
const LENGTH = [...normalise(SECRET_PASSWORD)].length
const EMPTY: readonly string[] = Array.from({ length: LENGTH }, () => '')

function wasUnlocked() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false // storage blocked (some private modes)
  }
}

function rememberUnlocked() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // storage blocked: she'll just be asked again after a refresh
  }
}

/**
 * The subtitle for the time left: more than 24 hours, the days line; from
 * 24 hours down to 1 hour, the hours line; then the minutes line for the
 * last hour, the seconds line for the last minute, and from 12:00 AM on,
 * "It's time!". Each change lands as the countdown shows it (01:00:00
 * still reads hours, 00:59:59 minutes).
 */
function subtitleFor(remainingMs: number) {
  if (remainingMs > 24 * HOUR) return SUBTITLES.days
  if (remainingMs >= HOUR) return SUBTITLES.hours
  if (remainingMs >= MINUTE) return SUBTITLES.minutes
  if (remainingMs > 0) return SUBTITLES.seconds
  return SUBTITLES.now
}

/** Whole days, hours, minutes and seconds left (never below zero). */
function timeLeft(now: number) {
  const s = Math.max(0, Math.floor((UNLOCK_TIME - now) / 1000))
  return [
    { label: 'Days', value: Math.floor(s / 86400) },
    { label: 'Hours', value: Math.floor((s % 86400) / 3600) },
    { label: 'Minutes', value: Math.floor((s % 3600) / 60) },
    { label: 'Seconds', value: s % 60 },
  ]
}

const SHAKE = ['translateX(0px)', 'translateX(-10px)', 'translateX(10px)', 'translateX(-7px)', 'translateX(7px)', 'translateX(-3px)', 'translateX(0px)']

const EASE = [0.22, 1, 0.36, 1] as const
const STACK: Variants = { shown: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }
const RISE: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
/** How the boxes and the accepted message swap places. */
const SWAP = {
  initial: { opacity: 0, transform: 'translateY(10px)' },
  animate: { opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, transform: 'translateY(-8px)', transition: { duration: 0.25 } },
}

/**
 * Keeps the storybook locked behind a full-screen gate until two things
 * are both true: the moment in UNLOCK_TIME has come (counted down live,
 * in IST) and the secret password has been entered. The story isn't even
 * rendered until then.
 *
 * - Until 10 minutes before, there is only the title and the countdown.
 * - Then the password boxes appear, one per letter. Wrong password: they shake,
 *   empty, and a soft message asks her to try again.
 * - Right password, too early: a warm message says so, and the countdown
 *   keeps ticking; when it reaches zero the gate opens by itself.
 * - Right password, on time: the gate fades away and the story appears.
 *
 * Once opened, a refresh in the same tab skips the gate (sessionStorage).
 */
export function UnlockGate({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const [now, setNow] = useState(() => Date.now())
  const [unlocked, setUnlocked] = useState(() => DEV_BYPASS || (wasUnlocked() && Date.now() >= UNLOCK_TIME))
  const [accepted, setAccepted] = useState(false)
  const [letters, setLetters] = useState(EMPTY)
  const [visible, setVisible] = useState(false)
  const [wrong, setWrong] = useState(false)
  const [form, animate] = useAnimate<HTMLFormElement>()
  const boxes = useRef<(HTMLInputElement | null)[]>([])
  const ids = useId()
  const timeUp = now >= UNLOCK_TIME
  const entryOpen = now >= ENTRY_OPENS
  const subtitle = subtitleFor(UNLOCK_TIME - now)
  // Right password given early, and the moment has now come while she waited: open.
  const open = unlocked || (accepted && timeUp)

  // The countdown: re-read the clock every second, and at once when the tab comes back into view.
  useEffect(() => {
    if (open) return
    const tick = () => setNow(Date.now())
    const timer = window.setInterval(tick, 1000)
    document.addEventListener('visibilitychange', tick)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [open])

  // (Not when the development bypass opened it.)
  useEffect(() => {
    if (open && !DEV_BYPASS) rememberUnlocked()
  }, [open])

  const focusBox = (index: number) => {
    const box = boxes.current[Math.min(Math.max(index, 0), LENGTH - 1)]
    box?.focus()
    box?.select()
  }

  const check = (word: string) => {
    if (normalise(word) !== normalise(SECRET_PASSWORD)) {
      setWrong(true)
      setLetters(EMPTY)
      focusBox(0)
      if (!reduced && form.current) animate(form.current, { transform: SHAKE }, { duration: 0.5, ease: 'easeInOut' })
      return
    }
    setWrong(false)
    // The countdown's clock is at most a second old: if the moment passed within that second, the next tick opens the gate.
    if (timeUp) setUnlocked(true)
    else setAccepted(true)
  }

  /** Puts typed or pasted letters into the boxes from `start` on (a whole pasted password from the first box), then moves on or checks. */
  const fill = (start: number, text: string) => {
    const chars = [...text.replace(/\s/g, '')]
    if (!chars.length) return
    const next = [...letters]
    let at = chars.length >= LENGTH ? 0 : start
    for (const char of chars) {
      if (at >= LENGTH) break
      next[at++] = char
    }
    setLetters(next)
    setWrong(false)
    if (next.every(Boolean)) check(next.join(''))
    else focusBox(at)
  }

  const change = (index: number, value: string) => {
    const old = letters[index]
    // Typing into a box that already holds a letter: keep only the new one.
    const typed = old && value.length > 1 ? value.replace(old, '') : value
    if (typed) return fill(index, typed)
    setLetters(letters.map((letter, k) => (k === index ? '' : letter)))
    setWrong(false)
  }

  const keyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !letters[index] && index > 0) {
      // Backspace in an empty box: step back and clear the one before.
      event.preventDefault()
      setLetters(letters.map((letter, k) => (k === index - 1 ? '' : letter)))
      focusBox(index - 1)
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      focusBox(index - 1)
    } else if (event.key === 'ArrowRight' && index < LENGTH - 1) {
      event.preventDefault()
      focusBox(index + 1)
    }
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    check(letters.join(''))
  }


  return (
    <>
      {open && children}
      {/* The story has its own MotionConfig; this one makes the gate, outside it, respect reduced motion too. */}
      <MotionConfig reducedMotion="user">
        <AnimatePresence onExitComplete={() => document.getElementById('story')?.focus({ preventScroll: true })}>
          {!open && (
            <motion.div
              key="gate"
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.2 : 1, ease: 'easeInOut' }}
              className="fixed inset-0 z-[100] overflow-x-hidden overflow-y-auto bg-gradient-to-b from-[#FDF9F2] via-[#FAF3F9] to-[#F2E9F7] text-ink-800"
            >
              <GateBackdrop live={!reduced} />

              <motion.main
                aria-labelledby={`${ids}-title`}
                variants={STACK}
                initial={reduced ? false : 'hidden'}
                animate="shown"
                className="relative mx-auto flex min-h-full w-full max-w-xl flex-col items-center justify-center px-5 py-14 text-center sm:px-8"
              >
                <motion.h1
                  variants={RISE}
                  id={`${ids}-title`}
                  className="font-display text-[2.1rem] leading-[1.12] font-bold text-balance text-[#9A6F32] drop-shadow-[0_0_18px_rgb(241_215_156/0.7)] sm:text-5xl"
                >
                  {TITLE}
                </motion.h1>

                {/* role="timer" is never announced on each tick; it's there to be read when reached. */}
                <motion.div variants={RISE} role="timer" className="mt-8 grid w-full max-w-md grid-cols-4 gap-2 sm:gap-3">
                  {timeLeft(now).map(({ label, value }) => (
                    <div key={label} className="rounded-2xl border border-[#C8A464]/50 bg-white/75 px-1 pt-3 pb-2.5 shadow-sm backdrop-blur-md sm:pt-4 sm:pb-3">
                      {/* Each new number rolls down into place. */}
                      <span className="block overflow-hidden font-display text-[1.9rem] leading-[1.1] font-semibold text-[#7A4D14] tabular-nums sm:text-4xl">
                        <motion.span
                          key={value}
                          className="inline-block"
                          initial={reduced ? false : { opacity: 0, transform: 'translateY(-55%)' }}
                          animate={{ opacity: 1, transform: 'translateY(0%)' }}
                          transition={{ duration: 0.4, ease: EASE }}
                        >
                          {String(value).padStart(2, '0')}
                        </motion.span>
                      </span>
                      <span className="mt-1 block text-[0.62rem] font-semibold tracking-[0.16em] text-ink-600 uppercase sm:text-xs">{label}</span>
                    </div>
                  ))}
                </motion.div>

                {/* Read out when it changes (aria-live), not on every tick. */}
                <motion.p variants={RISE} aria-live="polite" className="mt-5 min-h-[3.25em] font-display text-base leading-relaxed text-balance text-[#5C401F] italic sm:text-lg">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={subtitle}
                      className="inline-block"
                      initial={reduced ? false : { opacity: 0, transform: 'translateY(6px)' }}
                      animate={{ opacity: 1, transform: 'translateY(0px)' }}
                      exit={reduced ? undefined : { opacity: 0, transform: 'translateY(-6px)' }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {subtitle}
                    </motion.span>
                  </AnimatePresence>
                </motion.p>

                {/* The password boxes: only in the last 10 minutes (ENTRY_OPENS). They rise into place when that moment comes. */}
                {entryOpen && (
                  <motion.div variants={RISE} className="mt-8 w-full max-w-md">
                    <AnimatePresence mode="wait" initial={false}>
                      {accepted && (
                        <motion.p
                          key="accepted"
                          // Focus moves here as it appears (the boxes it replaces had it).
                          ref={(note) => note?.focus({ preventScroll: true })}
                          tabIndex={-1}
                          role="status"
                          {...(reduced ? {} : SWAP)}
                          className="rounded-2xl border border-[#C8A464]/55 bg-[#FFF8E6]/90 px-5 py-4 font-display text-[1.02rem] leading-relaxed text-balance text-[#5C401F] shadow-[0_0_30px_rgb(241_215_156/0.75)] focus:outline-none sm:px-7"
                        >
                          {ACCEPTED}
                        </motion.p>
                      )}

                      {!accepted && (
                        <motion.form key="form" ref={form} onSubmit={submit} noValidate {...(reduced ? {} : SWAP)} className="flex flex-col items-center">
                          <p id={`${ids}-label`} className="text-xs font-semibold tracking-[0.2em] text-amber-800 uppercase">
                            Secret password
                          </p>
                          <div role="group" aria-labelledby={`${ids}-label`} className="mt-3 flex justify-center gap-2.5 sm:gap-3">
                            {letters.map((letter, index) => (
                              <input
                                key={index}
                                ref={(box) => {
                                  boxes.current[index] = box
                                }}
                                type={visible ? 'text' : 'password'}
                                value={letter}
                                onChange={(event) => change(index, event.target.value)}
                                onKeyDown={(event) => keyDown(index, event)}
                                onPaste={(event) => {
                                  event.preventDefault()
                                  fill(index, event.clipboardData.getData('text'))
                                }}
                                onFocus={(event) => event.target.select()}
                                aria-label={`Letter ${index + 1} of ${LENGTH}`}
                                aria-invalid={wrong}
                                aria-describedby={`${ids}-message`}
                                autoComplete="off"
                                autoCapitalize="none"
                                autoCorrect="off"
                                spellCheck={false}
                                enterKeyHint={index === LENGTH - 1 ? 'go' : 'next'}
                                className={cn(
                                  'h-16 w-14 rounded-2xl border bg-white/85 text-center font-display text-3xl font-semibold text-[#4A3319] caret-[#B27B28] shadow-sm backdrop-blur-sm transition-[border-color,box-shadow] duration-300 focus:border-[#B27B28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B04F]/70 sm:h-[4.5rem] sm:w-16',
                                  letter ? 'gate-box-filled border-[#B27B28]/70 shadow-[0_0_18px_rgb(241_215_156/0.85)]' : 'border-[#C8A464]/60',
                                )}
                              />
                            ))}
                          </div>
                          <div className="mt-5 flex items-center justify-center gap-3">
                            <button
                              type="button"
                              onClick={() => setVisible(!visible)}
                              aria-label={visible ? 'Hide password' : 'Show password'}
                              aria-pressed={visible}
                              className="flex size-12 items-center justify-center rounded-full border border-[#C8A464]/50 bg-white/75 text-[#7A4D14] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#FFF3D6]"
                            >
                              {visible ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
                            </button>
                            {/* Light gold with dark brown words: white on gold would fall short of WCAG AA. */}
                            <button
                              type="submit"
                              className="h-12 rounded-full border border-[#B27B28]/40 bg-[linear-gradient(135deg,#F7DE95,#E8B954_55%,#D9A143)] px-8 font-semibold text-[#3B2A12] shadow-[0_10px_24px_-12px_rgb(178_123_40/0.85)] transition-[translate,box-shadow] duration-300 ease-story hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgb(178_123_40/0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                              Unlock <span aria-hidden>✨</span>
                            </button>
                          </div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                    {/* Room kept for the message, so nothing shifts when it appears. */}
                    <p id={`${ids}-message`} aria-live="polite" className="mt-3 min-h-6 text-sm text-[#8B4A2B]">
                      {wrong && !accepted ? WRONG : ''}
                    </p>
                  </motion.div>
                )}
              </motion.main>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </>
  )
}

/*
 * Butterflies over the gate. Routes are % of the screen; wingspans are
 * fixed sizes so they look the same on every screen. On phones, where the
 * words fill the width, they keep to the top and bottom edges; on wider
 * screens two more loop in the open space either side.
 */
const PHONE_FLIGHTS: readonly FlutterSpec[] = [
  { flight: { kind: 'cross', from: [-12, 5], to: [112, 3], wave: 1.5 }, size: '2.4rem', dur: 14, delay: 0.4, tone: 'gold' },
  { flight: { kind: 'loop', cx: 15, cy: 89, rx: 8, ry: 3 }, size: '2.1rem', dur: 12, tone: 'lavender' },
  { flight: { kind: 'cross', from: [112, 96], to: [-12, 93], wave: 1.5 }, size: '2.3rem', dur: 17, delay: 3.5, tone: 'blush' },
]
const WIDE_FLIGHTS: readonly FlutterSpec[] = [
  { flight: { kind: 'cross', from: [-6, 13], to: [106, 7], wave: 3 }, size: '3.2rem', dur: 18, delay: 0.5, tone: 'gold' },
  { flight: { kind: 'loop', cx: 88, cy: 32, rx: 5, ry: 7 }, size: '2.8rem', dur: 13, tone: 'lavender' },
  { flight: { kind: 'loop', cx: 11, cy: 63, rx: 6, ry: 7 }, size: '3rem', dur: 15, tone: 'blush' },
  { flight: { kind: 'cross', from: [106, 88], to: [-6, 82], wave: 3 }, size: '3rem', dur: 22, delay: 4, tone: 'gold' },
  { flight: { kind: 'loop', cx: 85, cy: 78, rx: 5, ry: 4 }, size: '2.4rem', dur: 12, tone: 'blush' },
]

/** Soft lavender and cream light, drifting gold dust, twinkling sparkles and fluttering butterflies behind the gate. */
function GateBackdrop({ live }: { live: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(40rem_30rem_at_18%_22%,rgb(241_215_156/0.28),transparent_70%),radial-gradient(38rem_30rem_at_84%_70%,rgb(220_209_244/0.45),transparent_70%),radial-gradient(28rem_22rem_at_70%_12%,rgb(246_200_196/0.22),transparent_70%)]" />
      <Fireflies tone="day" count={16} mobileCount={10} sizeRange={[4, 11]} wander={34} yRange={[4, 96]} seed={0x6a7e} />
      <Sparkle className="sparkle-twinkle absolute top-[14%] left-[12%] w-3.5 [--delay:-0.6s]" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute top-[9%] right-[16%] w-3 [--delay:-1.8s]" color={palette.gold[500]} />
      <Sparkle className="sparkle-twinkle absolute top-[46%] left-[5%] w-3 [--delay:-2.4s]" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute right-[7%] bottom-[30%] w-4 [--delay:-1.1s]" color={palette.gold[400]} />
      <Sparkle className="sparkle-twinkle absolute bottom-[12%] left-[22%] w-3 [--delay:-2.9s]" color={palette.lavender[300]} />
      <Sparkle className="sparkle-twinkle absolute right-[28%] bottom-[8%] w-2.5 [--delay:-0.3s]" color={palette.gold[500]} />
      {/* With reduced motion they'd only hang in the air, so they stay away. */}
      {live && (
        <>
          <SceneLayer className="sm:hidden">
            <Flutters flights={PHONE_FLIGHTS} />
          </SceneLayer>
          <SceneLayer className="hidden sm:block">
            <Flutters flights={WIDE_FLIGHTS} />
          </SceneLayer>
        </>
      )}
    </div>
  )
}
