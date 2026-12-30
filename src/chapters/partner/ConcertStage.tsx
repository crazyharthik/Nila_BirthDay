import { motion } from 'motion/react'
import { memo, useMemo } from 'react'
import { RisingNotes, SceneLayer } from '@/components/story/sceneEffects'
import { between, mulberry32 } from '@/lib/random'
import { palette } from '@/theme/palette'

/**
 * A concert stage at night, drawn in CSS: warm spotlights sweeping slowly
 * from the rig above, out-of-focus lights twinkling in the crowd, and
 * gold notes drifting up. It fills the concert card until a video is
 * added (see PARTNER.concert.video). Everything moving animates only
 * `transform` or `opacity`, and only while `live` (on screen, motion
 * allowed); otherwise the stage holds still, lights on.
 */

const BEAMS = [
  // x: where it hangs, % of the width; angle: resting direction (0 = straight down, negative leans right);
  // width: at the floor, cqw; color: RGB; dur: s per sweep.
  { x: 10, angle: -18, width: 30, color: '255 212 146', dur: 8, delay: 0 },
  { x: 31, angle: -7, width: 24, color: '246 178 204', dur: 9.5, delay: 1.2 },
  { x: 50, angle: 0, width: 30, color: '255 228 172', dur: 7.5, delay: 0.6 },
  { x: 69, angle: 7, width: 24, color: '204 188 246', dur: 10, delay: 2 },
  { x: 90, angle: 18, width: 30, color: '255 212 146', dur: 8.5, delay: 0.9 },
] as const

const SWING = 7

const CROWD_COLORS = ['255 214 150', '255 190 120', '255 236 196', '246 186 206'] as const

const NOTES = [
  { x: 13, y: 62, size: 4.2, rise: 30, sway: 3, tilt: 12, delay: 0 },
  { x: 86, y: 58, size: 4.6, rise: 32, sway: -3, tilt: -10, delay: 2, beamed: true },
  { x: 22, y: 44, size: 3.4, rise: 24, sway: 2, tilt: 8, delay: 3.6 },
  { x: 78, y: 42, size: 3.6, rise: 22, sway: -2, tilt: -8, delay: 1.1 },
] as const

export const ConcertStage = memo(function ConcertStage({ live }: { live: boolean }) {
  const crowd = useMemo(() => {
    const rng = mulberry32(0xc0c7)
    return Array.from({ length: 18 }, (_, i) => {
      const dur = between(rng, 3.5, 7)
      return {
        x: between(rng, 2, 98),
        y: between(rng, 70, 97),
        d: between(rng, 2, 5.5),
        color: CROWD_COLORS[i % CROWD_COLORS.length],
        dur,
        delay: rng() * dur,
        peak: between(rng, 0.45, 0.85),
      }
    })
  }, [])

  return (
    <SceneLayer className="bg-[radial-gradient(120%_85%_at_50%_108%,#8d4c2e_0%,#4f2643_40%,#22163a_72%,#160f28_100%)]">
      {/* The glow of the stage floor. */}
      <div className="absolute inset-x-[10%] bottom-[-18%] h-[45%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(255_190_120/0.55),rgb(255_160_100/0.18)_60%,transparent)]" />

      {/* Spotlights from the rig, sweeping slowly. */}
      {BEAMS.map((b, i) => {
        const rest = `rotate(${b.angle}deg)`
        return (
          <div key={i} className="absolute top-[-6%] size-0" style={{ left: `${b.x}%` }}>
            <motion.div
              className="absolute top-0 left-0 origin-top"
              style={{
                width: `${b.width}cqw`,
                height: '125cqh',
                marginLeft: `${-b.width / 2}cqw`,
                transform: rest,
                mixBlendMode: 'screen',
                background: `linear-gradient(to bottom, rgb(${b.color} / 0.6), rgb(${b.color} / 0.2) 55%, rgb(${b.color} / 0) 92%)`,
                clipPath: 'polygon(45% 0, 55% 0, 100% 100%, 0 100%)',
                maskImage: 'linear-gradient(to right, transparent, #000 30%, #000 70%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, #000 30%, #000 70%, transparent)',
                opacity: 0.75,
              }}
              animate={
                live
                  ? {
                      transform: [`rotate(${b.angle - SWING}deg)`, `rotate(${b.angle + SWING}deg)`, `rotate(${b.angle - SWING}deg)`],
                      opacity: [0.6, 0.9, 0.6],
                    }
                  : { transform: rest, opacity: 0.75 }
              }
              transition={live ? { duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.8 }}
            />
          </div>
        )
      })}

      {/* The rig's lamps. */}
      {BEAMS.map((b, i) => (
        <div
          key={i}
          className="absolute top-[-1.5%] aspect-square w-[3.2%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fff6e0_0%,rgb(255_220_160/0.8)_35%,rgb(255_200_140/0)_70%)]"
          style={{ left: `${b.x}%` }}
        />
      ))}

      {/* Lights in the crowd, out of focus. */}
      {crowd.map((c, i) => (
        <motion.div
          key={i}
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${c.x}%`,
            top: `${c.y}%`,
            width: `${c.d}cqw`,
            mixBlendMode: 'screen',
            background: `radial-gradient(circle, rgb(${c.color} / 0.85) 0%, rgb(${c.color} / 0.6) 50%, rgb(${c.color} / 0.2) 64%, rgb(${c.color} / 0) 71%)`,
            opacity: c.peak * 0.7,
          }}
          animate={live ? { opacity: [c.peak * 0.35, c.peak, c.peak * 0.35] } : { opacity: c.peak * 0.7 }}
          transition={live ? { duration: c.dur, delay: c.delay, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.8 }}
        />
      ))}

      {live && <RisingNotes notes={NOTES} color={palette.gold[300]} dur={6} peak={0.75} />}
    </SceneLayer>
  )
})
