import { motion } from 'motion/react'
import { memo, useMemo } from 'react'
import { Breeze, type BreezeLane, type GullLane, Gulls, SceneLayer } from '@/components/story/sceneEffects'
import type { PostcardSky as SkyKind } from '@/content/types'
import { between, mulberry32 } from '@/lib/random'
import { wrapLoop } from '@/lib/wrapLoop'
import { PLANE } from './TravelDecor'

/**
 * The live animations over Chapter 04's postcards: gulls over the island
 * sea, snow over the lake, snow and mountain air on the balcony, and a
 * plane climbing past the airport window into a golden evening.
 *
 * Every moving part animates only `transform` (as a whole string) and
 * `opacity`, which motion hands to the browser's own animation engine, so
 * they run off the main thread. Each overlay is a size container, so
 * travel is measured in cqw/cqh (1% of the picture's width/height) and
 * scales with the postcard; elsewhere, wrappers that travel the frame are
 * full width with no height (or full height with no width), so
 * percentages in their translate are percentages of the picture. Either
 * way their layers stay small. <LivingSceneFrame> mounts these only while
 * the postcard is on screen and motion is allowed; the picture under
 * them stays sharp and still. Positions are tuned to these
 * pictures (see travelArt.ts); the shared parts are in sceneEffects.tsx.
 */

/* ── Lakshadweep: gulls ───────────────────────────────────────── */

const GULLS: readonly GullLane[] = [
  // from/to: height (% of the picture) at the left and right edges, climbing over
  // the left palms and up through the sky, clear above her head by the middle;
  // size: % of width; dur: s per crossing; phase: how far along at first; flap: s per wingbeat.
  { from: 22, to: -8, size: 6.2, dur: 17, phase: 0.12, flap: 1.05 },
  { from: 17, to: -2, size: 4.6, dur: 22, phase: 0.55, flap: 0.85 },
  { from: 26, to: -12, size: 5.4, dur: 19, phase: 0.8, flap: 0.95 },
  { from: 12, to: 1, size: 3.8, dur: 25, phase: 0.33, flap: 0.75 },
  { from: 19, to: -6, size: 4.2, dur: 21, phase: 0.95, flap: 0.8 },
]

/** Four or five gulls gliding up and across the sky from left to right, flapping as they go. */
const IslandSky = memo(function IslandSky() {
  return (
    <SceneLayer className="opacity-70">
      <Gulls lanes={GULLS} />
    </SceneLayer>
  )
})

/* ── Snow (Kashmir, Manali) ───────────────────────────────────── */

interface SnowOptions {
  count: number
  seed: number
  /** Seconds to fall the height of the picture. */
  fall: readonly [number, number]
  /** Flake diameter, px. */
  size: readonly [number, number]
  /** How far a flake is carried sideways by the wind over one fall, px. */
  drift?: number
  /** Scale of the side-to-side sway (1 = 15 px out, 10 px back). */
  sway?: number
}

/** Soft, translucent snowflakes drifting down, each swaying gently on its way. */
const Snowfall = memo(function Snowfall({ count, seed, fall, size, drift = 0, sway = 1 }: SnowOptions) {
  const flakes = useMemo(() => {
    const rng = mulberry32(seed)
    return Array.from({ length: count }, () => ({
      left: between(rng, 1, 99),
      size: between(rng, size[0], size[1]),
      opacity: between(rng, 0.5, 0.92),
      dur: between(rng, fall[0], fall[1]),
      phase: rng(),
      swayScale: sway * between(rng, 0.6, 1.2),
    }))
  }, [count, seed, fall, size, sway])

  return (
    <>
      {flakes.map((f, i) => {
        const loop = wrapLoop(0, 1, f.phase)
        const path = loop.values.map((t) => `translate3d(${t * drift}px, ${t * 104}%, 0)`)
        const s = f.swayScale
        return (
          <motion.div
            key={i}
            className="absolute inset-y-0 w-0"
            style={{ left: `${f.left}%` }}
            initial={{ transform: path[0] }}
            animate={{ transform: path }}
            transition={{ duration: f.dur, times: loop.times, ease: 'linear', repeat: Infinity }}
          >
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-full" style={{ width: f.size, height: f.size }}>
              <motion.div
                className="size-full rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.98)_0%,rgb(255_255_255/0.75)_38%,rgb(176_190_214/0.32)_58%,rgb(176_190_214/0)_74%)]"
                style={{ opacity: f.opacity }}
                animate={{ transform: [0, 15, -10, 0].map((x) => `translateX(${x * s}px)`) }}
                transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        )
      })}
    </>
  )
})

const KASHMIR_SNOW = { count: 20, seed: 0x5e0a, fall: [5, 9], size: [4, 8.5] } as const
const MANALI_SNOW = { count: 13, seed: 0x3a11, fall: [6, 10], size: [3, 6.5], drift: 46, sway: 0.5 } as const

/* ── Manali: mountain air ─────────────────────────────────────── */

const BREEZES: readonly BreezeLane[] = [
  // top: % of height (clear of her face); width: % of the picture; dur, delay: s.
  { top: 12, width: 44, dur: 11, delay: 0 },
  { top: 52, width: 52, dur: 13, delay: 3.6 },
  { top: 71, width: 40, dur: 10, delay: 7.2 },
]

/* ── International: a plane into the golden evening ──────────── */

/**
 * The airport window's frame bars, as gaps in a mask (left edges and
 * widths measured on the painting), so the plane and the glow pass
 * behind them, as if seen through the glass.
 */
const WINDOW_BARS =
  'linear-gradient(to right, #000 0 8.4%, transparent 8.8% 11.3%, #000 11.7% 35.7%, transparent 36.1% 38.4%, #000 38.8% 49.8%, transparent 50.2%)'

const WISPS = [
  // top/left/width: % of the picture; drift: % of width each way; dur: s per drift; pulse: s per glow.
  { top: 37, left: 1, width: 22, drift: 7, dur: 26, pulse: 8 },
  { top: 43, left: 16, width: 25, drift: -6, dur: 31, pulse: 9.5 },
  { top: 30.5, left: 25, width: 17, drift: 5, dur: 23, pulse: 7 },
] as const

/** A small plane climbing slowly across the evening sky beyond the glass, and golden wisps of cloud drifting along the horizon. */
const SunsetFlight = memo(function SunsetFlight() {
  return (
    <SceneLayer style={{ maskImage: WINDOW_BARS, WebkitMaskImage: WINDOW_BARS }}>
      {WISPS.map((w, i) => (
        <motion.div
          key={i}
          className="absolute inset-x-0 h-0"
          style={{ top: `${w.top}%` }}
          animate={{
            transform: ['translate3d(0%, 0, 0)', `translate3d(${w.drift}%, 0, 0)`, 'translate3d(0%, 0, 0)'],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            transform: { duration: w.dur, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: w.pulse, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <div
            className="absolute top-0 aspect-[6/1] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgb(255_236_186/1)_0%,rgb(255_204_128/0.62)_40%,rgb(255_190_120/0)_70%)]"
            style={{ left: `${w.left}%`, width: `${w.width}%` }}
          />
        </motion.div>
      ))}

      {/* Climbing from low on the left, below the painted plane, and gone before the middle bar. */}
      <motion.div
        className="absolute inset-0"
        initial={{ transform: 'translate3d(-4%, 0%, 0)', opacity: 0 }}
        animate={{ transform: ['translate3d(-4%, 0%, 0)', 'translate3d(37%, -6%, 0)'], opacity: [0, 0.62, 0.62, 0] }}
        transition={{
          transform: { duration: 18, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 18, repeat: Infinity, ease: 'linear', times: [0, 0.12, 0.82, 1] },
        }}
      >
        <div className="absolute top-[35%] left-0 w-[3%] -translate-y-1/2 rotate-[-9deg]">
          <span className="absolute top-1/2 right-[85%] h-px w-[260%] -translate-y-1/2 bg-[linear-gradient(to_left,rgb(255_255_255/0.75),rgb(255_255_255/0))]" />
          <svg viewBox="-11 -10 22 20" className="relative block h-auto w-full overflow-visible">
            <path d={PLANE} fill="#6a5a72" />
          </svg>
        </div>
      </motion.div>
    </SceneLayer>
  )
})

/** The live animation for one postcard. */
export function PostcardSky({ kind }: { kind: SkyKind }) {
  switch (kind) {
    case 'seagulls':
      return <IslandSky />
    case 'snow':
      return (
        <SceneLayer>
          <Snowfall {...KASHMIR_SNOW} />
        </SceneLayer>
      )
    case 'mountainAir':
      return (
        <SceneLayer>
          <Snowfall {...MANALI_SNOW} />
          <Breeze lanes={BREEZES} />
        </SceneLayer>
      )
    case 'sunsetFlight':
      return <SunsetFlight />
  }
}
