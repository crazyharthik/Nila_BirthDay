import { motion } from 'motion/react'
import { type CSSProperties, memo, type ReactNode, useId, useMemo } from 'react'
import { Butterfly, type ButterflyTone } from '@/components/ambient/Butterfly'
import { NoteGlyph } from '@/components/ambient/MusicNotes'
import { cn } from '@/lib/cn'
import { between, mulberry32 } from '@/lib/random'
import { wrapLoop } from '@/lib/wrapLoop'

/**
 * The small, calm living things that bring a painting to life without
 * covering it: butterflies, birds, rain on the glass, steam, rising
 * notes, sparkles and breeze. Each picture's scene (MilestoneScenes,
 * VignetteScenes, DreamScenes, PostcardSkies) places a few of these over
 * the background parts of the painting they belong to; the picture
 * itself never moves or scales, so it stays sharp.
 *
 * - Positions are % of the picture: x and widths of its width, y and
 *   heights of its height. Inside a <SceneLayer>, which is a size
 *   container, travel and sizes use cqw/cqh (1% of the picture's width or
 *   height), so everything scales with the frame from 360 px phones up.
 * - Every moving part animates only `transform` (as one whole string)
 *   and `opacity`, which motion hands to the browser's own animation
 *   engine: they run off the main thread.
 * - They stay small and subtle, and are only mounted while the picture is
 *   on screen and motion is allowed (see <LivingSceneFrame>).
 */

/** An area of the picture: x and w are % of its width, y and h % of its height. */
export interface Area {
  x: number
  y: number
  w: number
  h: number
}

type Blend = 'normal' | 'screen' | 'soft-light' | 'multiply'

/** A colour as space-separated RGB channels ('255 236 190'), so effects can set their own alpha. */
const rgb = (channels: string, alpha: number) => `rgb(${channels} / ${alpha})`

const areaStyle = (a: Area): CSSProperties => ({ left: `${a.x}%`, top: `${a.y}%`, width: `${a.w}%`, height: `${a.h}%` })

/** The root of a scene's live layer: covers the picture, clips to it, ignores the pointer and is a size container. */
export function SceneLayer({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute inset-0 overflow-hidden [container-type:size]', className)} style={style}>
      {children}
    </div>
  )
}

/* ── Glow (behind a cut-out) ─────────────────────────────────── */

export interface GlowProps {
  /** Centre and size, % of the picture. */
  x: number
  y: number
  w: number
  h: number
  /** Colour at the centre, and (optionally) the colour it fades through. */
  color: string
  rim?: string
  /** Opacity keyframes, looped: a slow breath ([0.25, 0.5, 0.25]) or a gentle lamp flicker. */
  opacity: readonly number[]
  dur: number
  delay?: number
  blend?: Blend
}

/** A soft pool of light that breathes, such as a spotlight or an aura on the wash behind a cut-out drawing. */
export function Glow({ x, y, w, h, color, rim = color, opacity, dur, delay = 0, blend = 'screen' }: GlowProps) {
  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${w}%`,
        height: `${h}%`,
        mixBlendMode: blend,
        background: `radial-gradient(closest-side, ${rgb(color, 1)}, ${rgb(rim, 0.42)} 48%, ${rgb(rim, 0)} 100%)`,
      }}
      initial={{ opacity: opacity[0] }}
      animate={{ opacity: [...opacity] }}
      transition={{ duration: dur, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

/* ── Sparkles ─────────────────────────────────────────────────── */

/** A four-point sparkle. */
const SPARKLE = 'M12 0 C12.8 8 16 11.2 24 12 C16 12.8 12.8 16 12 24 C11.2 16 8 12.8 0 12 C8 11.2 11.2 8 12 0 Z'

export interface TwinkleSpot {
  /** Centre, % of the picture; size, cqw. */
  x: number
  y: number
  size: number
  delay: number
}

/** Little four-point stars blooming open and fading, each on its own beat. */
export function Twinkles({
  spots,
  color = '#ffe3a0',
  peak = 0.65,
  dur = 3.4,
}: {
  spots: readonly TwinkleSpot[]
  color?: string
  peak?: number
  dur?: number
}) {
  return (
    <>
      {spots.map((s, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.size}cqw` }}>
          <motion.svg
            viewBox="0 0 24 24"
            className="block h-auto w-full overflow-visible"
            style={{ filter: `drop-shadow(0 0 2px ${color})` }}
            initial={{ opacity: 0, transform: 'scale(0.2) rotate(0deg)' }}
            animate={{ opacity: [0, peak, 0], transform: ['scale(0.2) rotate(0deg)', 'scale(1) rotate(30deg)', 'scale(0.2) rotate(60deg)'] }}
            transition={{ duration: dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d={SPARKLE} fill={color} />
          </motion.svg>
        </div>
      ))}
    </>
  )
}

/* ── Weather ──────────────────────────────────────────────────── */

interface RainProps {
  /** Where it's raining (e.g. the window glass): nothing shows outside it. */
  area: Area
  count: number
  seed: number
  /** Tilt of the rain, degrees (positive leans toward the left as it falls). */
  slant?: number
  /** Seconds to fall through the area. */
  dur?: readonly [number, number]
  /** Streak length, % of the area's height. */
  length?: readonly [number, number]
  opacity?: number
  color?: string
}

/** Fine streaks of rain falling steadily, seen through a window. */
export const Rain = memo(function Rain({ area, count, seed, slant = 10, dur = [0.8, 1.3], length = [8, 16], opacity = 0.5, color = '255 255 255' }: RainProps) {
  const drops = useMemo(() => {
    const rng = mulberry32(seed)
    return Array.from({ length: count }, () => ({
      left: between(rng, -5, 105),
      len: between(rng, length[0], length[1]),
      dur: between(rng, dur[0], dur[1]),
      phase: rng(),
      alpha: between(rng, 0.45, 1),
    }))
  }, [count, seed, dur, length])

  return (
    <div className="absolute overflow-hidden" style={{ ...areaStyle(area), opacity }}>
      <div className="absolute -inset-[15%]" style={{ transform: `rotate(${slant}deg)` }}>
        {drops.map((d, i) => {
          const loop = wrapLoop(0, 1, d.phase)
          const path = loop.values.map((t) => `translate3d(0, ${-10 + t * 125}%, 0)`)
          return (
            <motion.div
              key={i}
              className="absolute inset-y-0 w-0"
              style={{ left: `${d.left}%` }}
              initial={{ transform: path[0] }}
              animate={{ transform: path }}
              transition={{ duration: d.dur, times: loop.times, ease: 'linear', repeat: Infinity }}
            >
              <div
                className="absolute top-0 left-0 w-px -translate-y-full"
                style={{ height: `${d.len}%`, opacity: d.alpha, background: `linear-gradient(to bottom, ${rgb(color, 0)}, ${rgb(color, 0.95)})` }}
              />
            </motion.div>
          )
        })}
      </div>
    </div>
  )
})

/** One S-curl of steam, and its mirror image, drawn rising from the bottom (viewBox 0 0 24 80). */
const WISPS = ['M12 80 C4 66 20 56 12 42 S4 18 12 3', 'M12 80 C20 66 4 56 12 42 S20 18 12 3'] as const

interface SteamProps {
  /** Where it rises from (the rim of a cup, a steamer), % of the picture. */
  x: number
  y: number
  /** Width of a curl, cqw, and how high the steam climbs, cqh. */
  width: number
  rise: number
  wisps?: number
  /** Seconds for one curl to rise and fade. */
  dur?: number
  peak?: number
  color?: string
  /** A faint darker edge, so steam still reads over a pale background. */
  shade?: string
}

/** Translucent curls of steam rising, swaying and thinning out, one after another. */
export const Steam = memo(function Steam({ x, y, width, rise, wisps = 3, dur = 4.5, peak = 0.55, color = '255 255 255', shade }: SteamProps) {
  const id = `st${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const stops = (c: string, a: number) => (
    <>
      <stop offset="0" stopColor={`rgb(${c})`} stopOpacity={0} />
      <stop offset="0.25" stopColor={`rgb(${c})`} stopOpacity={a} />
      <stop offset="0.65" stopColor={`rgb(${c})`} stopOpacity={a * 0.6} />
      <stop offset="1" stopColor={`rgb(${c})`} stopOpacity={0} />
    </>
  )
  return (
    <div className="absolute size-0" style={{ left: `${x}%`, top: `${y}%` }}>
      <svg aria-hidden className="absolute size-0">
        <defs>
          <linearGradient id={`${id}c`} x1="0" x2="0" y1="1" y2="0">
            {stops(color, 0.95)}
          </linearGradient>
          {shade && (
            <linearGradient id={`${id}s`} x1="0" x2="0" y1="1" y2="0">
              {stops(shade, 0.5)}
            </linearGradient>
          )}
        </defs>
      </svg>
      {Array.from({ length: wisps }, (_, i) => {
        const side = i % 2 ? -1 : 1
        const off = (i - (wisps - 1) / 2) * width * 0.28
        const at = (dx: number, dy: number, sx: number, sy: number) =>
          `translate3d(${(off + dx * width).toFixed(2)}cqw, ${(dy * rise).toFixed(2)}cqh, 0) scale(${sx}, ${sy})`
        const frames = [at(0, 0.1, 0.7, 0.5), at(0.15 * side, -0.12, 0.9, 0.8), at(-0.1 * side, -0.3, 1.05, 1), at(0.12 * side, -0.45, 1.2, 1.1)]
        return (
          <motion.div
            key={i}
            className="absolute bottom-0 left-0 origin-bottom"
            style={{ width: `${width}cqw`, height: `${rise * 0.62}cqh`, marginLeft: `${-width / 2}cqw` }}
            initial={{ opacity: 0, transform: frames[0] }}
            animate={{ opacity: [0, peak, peak * 0.6, 0], transform: frames }}
            transition={{ duration: dur, delay: (i * dur) / wisps, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 24 80" preserveAspectRatio="none" className="block size-full overflow-visible" style={{ filter: 'blur(0.6px)' }}>
              {shade && (
                <path d={WISPS[i % 2]} fill="none" stroke={`url(#${id}s)`} strokeWidth={4.5} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              )}
              <path d={WISPS[i % 2]} fill="none" stroke={`url(#${id}c)`} strokeWidth={2.4} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </motion.div>
        )
      })}
    </div>
  )
})

export interface BreezeLane {
  /** Height in the picture, %; width of the streak, % of the picture; seconds per pass and before the first. */
  top: number
  width: number
  dur: number
  delay: number
}

/** Soft curved streaks of air gliding left to right, fading in and out as they pass. */
export function Breeze({ lanes, peak = 0.45 }: { lanes: readonly BreezeLane[]; peak?: number }) {
  const id = `br${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <>
      <svg aria-hidden className="absolute size-0">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      {lanes.map((b, i) => (
        <motion.div
          key={i}
          className="absolute inset-x-0 h-0"
          style={{ top: `${b.top}%` }}
          initial={{ transform: 'translate3d(-50%, 0, 0)', opacity: 0 }}
          animate={{ transform: ['translate3d(-50%, 0, 0)', 'translate3d(105%, 0, 0)'], opacity: [0, peak, 0] }}
          transition={{
            transform: { duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'linear' },
            opacity: { duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <svg viewBox="0 0 200 28" className="absolute top-0 left-0 h-auto -translate-y-1/2 overflow-visible" style={{ width: `${b.width}%` }}>
            <path d="M4 15 C40 4 70 24 110 13 S170 6 196 13" fill="none" stroke={`url(#${id})`} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M34 21 C62 15 92 26 132 19 S174 15 188 18" fill="none" stroke={`url(#${id})`} strokeWidth={1.6} strokeLinecap="round" />
          </svg>
        </motion.div>
      ))}
    </>
  )
}

/* ── Creatures ────────────────────────────────────────────────── */

export interface GullLane {
  /** Height (% of the picture) at the left and right edges. */
  from: number
  to: number
  /** Wingspan, % of the picture's width. */
  size: number
  /** Seconds per crossing; how far along at first (0–1); seconds per wingbeat. */
  dur: number
  phase: number
  flap: number
}

/** Seagulls gliding across the sky from left to right, flapping as they go: two curved strokes each. */
export const Gulls = memo(function Gulls({ lanes, color = '#2f3d4f', stroke = 1.9 }: { lanes: readonly GullLane[]; color?: string; stroke?: number }) {
  return (
    <>
      {lanes.map((g, i) => {
        const loop = wrapLoop(0, 1, g.phase)
        const path = loop.values.map((t) => `translate3d(${-2 + t * 108}cqw, ${g.from + (g.to - g.from) * t}cqh, 0)`)
        return (
          <motion.div
            key={i}
            className="absolute top-0 left-0"
            initial={{ transform: path[0] }}
            animate={{ transform: path }}
            transition={{ duration: g.dur, times: loop.times, ease: 'linear', repeat: Infinity }}
          >
            <div className="absolute top-0 left-0 -translate-x-full -translate-y-1/2" style={{ width: `${g.size}cqw` }}>
              <motion.div
                animate={{ transform: ['scaleY(1)', 'scaleY(0.45)', 'scaleY(1)'] }}
                transition={{ duration: g.flap, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg viewBox="0 0 24 10" className="block h-auto w-full overflow-visible">
                  <path d="M1 8 Q5.5 1.5 12 7 Q18.5 1.5 23 8" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        )
      })}
    </>
  )
})

/** A butterfly's route: a lazy figure-of-eight round a spot, or a wavering line across the picture. */
export type Flight =
  | { kind: 'loop'; cx: number; cy: number; rx: number; ry: number }
  | { kind: 'cross'; from: readonly [number, number]; to: readonly [number, number]; wave: number }

export interface FlutterSpec {
  flight: Flight
  /** Wingspan: cqw (a number), or any CSS length (a string, such as '2rem', for a layer that covers a whole screen). */
  size: number | string
  /** Seconds per loop or crossing (a crossing waits `delay` off-picture first). */
  dur: number
  delay?: number
  tone: ButterflyTone
}

function flightKeyframes(f: Flight, steps = 32) {
  return Array.from({ length: steps + 1 }, (_, k) => {
    const t = k / steps
    const [x, y] =
      f.kind === 'loop'
        ? [f.cx + f.rx * Math.sin(2 * Math.PI * t), f.cy + f.ry * Math.sin(4 * Math.PI * t) * 0.6 + f.ry * 0.4 * Math.cos(2 * Math.PI * t)]
        : [f.from[0] + (f.to[0] - f.from[0]) * t, f.from[1] + (f.to[1] - f.from[1]) * t + f.wave * Math.sin(5 * Math.PI * t)]
    return `translate3d(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqh, 0)`
  })
}

/** Small butterflies fluttering along gentle routes, bobbing and tilting as their wings beat. */
export function Flutters({ flights }: { flights: readonly FlutterSpec[] }) {
  return (
    <>
      {flights.map((b, i) => {
        const path = flightKeyframes(b.flight)
        const heading = b.flight.kind === 'cross' ? (b.flight.to[0] > b.flight.from[0] ? 70 : -70) : 0
        return (
          <motion.div
            key={i}
            className="absolute top-0 left-0"
            initial={{ transform: path[0] }}
            animate={{ transform: path }}
            transition={{ duration: b.dur, delay: b.delay ?? 0, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2" style={{ width: typeof b.size === 'number' ? `${b.size}cqw` : b.size }}>
              <motion.div
                initial={{ transform: `translate3d(0, 0, 0) rotate(${heading - 12}deg)` }}
                animate={{
                  transform: [
                    `translate3d(0, 0, 0) rotate(${heading - 12}deg)`,
                    `translate3d(0, -18%, 0) rotate(${heading + 12}deg)`,
                    `translate3d(0, 0, 0) rotate(${heading - 12}deg)`,
                  ],
                }}
                transition={{ duration: 1.7 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Butterfly tone={b.tone} flapDelay={i * -0.13} className="w-full" />
              </motion.div>
            </div>
          </motion.div>
        )
      })}
    </>
  )
}

export interface RisingNote {
  /** Where it appears, %; its size, cqw; how high it floats, cqh; how far it sways, cqw; how far it tilts, degrees. */
  x: number
  y: number
  size: number
  rise: number
  sway: number
  tilt: number
  delay: number
  beamed?: boolean
}

/** Music notes drifting up from the music, swaying and fading as they go. */
export function RisingNotes({ notes, color, dur = 5.6, peak = 0.7 }: { notes: readonly RisingNote[]; color: string; dur?: number; peak?: number }) {
  return (
    <>
      {notes.map((n, i) => {
        const at = (dx: number, dy: number, r: number, s: number) =>
          `translate3d(${(dx * n.sway).toFixed(2)}cqw, ${(dy * n.rise).toFixed(2)}cqh, 0) rotate(${(r * n.tilt).toFixed(1)}deg) scale(${s})`
        const frames = [at(0, 0, -1, 0.8), at(1, -0.35, 1, 1), at(-0.4, -0.7, -0.5, 1), at(0.3, -1, 0.3, 0.95)]
        return (
          <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${n.size}cqw` }}>
            <motion.div
              className="drop-shadow-[0_0_4px_rgb(241_215_156/0.9)]"
              initial={{ opacity: 0, transform: frames[0] }}
              animate={{ opacity: [0, peak, peak, 0], transform: frames }}
              transition={{ duration: dur, delay: n.delay, repeat: Infinity, ease: 'linear' }}
            >
              <NoteGlyph beamed={n.beamed} color={color} />
            </motion.div>
          </div>
        )
      })}
    </>
  )
}
