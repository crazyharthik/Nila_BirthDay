import { memo, useId, useMemo } from 'react'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'
import { between, mulberry32 } from '@/lib/random'
import { palette } from '@/theme/palette'

const STAR_COLORS = [palette.cream[50], palette.cream[50], palette.lavender[200], palette.blush[200], palette.gold[300]]
const GLINT_COLORS = [palette.gold[300], '#fbe7bd', palette.cream[50]]
const GLINT = 'M12 0C12.8 8 16 11.2 24 12C16 12.8 12.8 16 12 24C11.2 16 8 12.8 0 12C8 11.2 11.2 8 12 0Z'

interface StarfieldSkyProps {
  /** Faint stars, drawn once and never animated. */
  faintCount?: number
  /** Stars that twinkle, each on its own rhythm. */
  twinkleCount?: number
  /** Golden four-pointed glints that bloom and fade. */
  glintCount?: number
  /** Where the stars fade out, as a fraction of the height (1 = all the way down). */
  horizon?: number
  /** A faint diagonal band of cosmic dust, like a far-off Milky Way. */
  dust?: boolean
  seed?: number
  className?: string
}

function gaussian(rng: () => number) {
  return (rng() + rng() + rng() - 1.5) / 1.5
}

function buildSky(faint: number, twinkle: number, glints: number, horizon: number, dust: boolean, seed: number) {
  const rng = mulberry32(seed)
  const pick = <T,>(list: readonly T[]) => list[Math.floor(rng() * list.length)]
  return {
    faint: Array.from({ length: faint }, () => ({
      x: rng() * 1000,
      y: rng() * 1000,
      r: 0.8 + rng() ** 2 * 1.6,
      alpha: 0.25 + rng() * 0.45,
      color: pick(STAR_COLORS),
    })),
    dust: dust
      ? Array.from({ length: 260 }, () => {
          const t = rng()
          return {
            x: t * 1000,
            y: 140 + t * 330 + gaussian(rng) * 85,
            r: 0.4 + rng() * 0.8,
            alpha: 0.12 + rng() * 0.35,
          }
        })
      : [],
    twinkle: Array.from({ length: twinkle }, () => ({
      x: rng() * 100,
      y: rng() ** 1.3 * horizon * 92,
      size: between(rng, 1.5, 3.2),
      max: between(rng, 0.6, 1),
      dur: between(rng, 2.6, 6.5),
      delay: rng() * 6,
      color: pick(STAR_COLORS),
    })),
    glints: Array.from({ length: glints }, () => ({
      x: 4 + rng() * 92,
      y: 3 + rng() * horizon * 70,
      size: between(rng, 9, 17),
      dur: between(rng, 3.5, 6),
      delay: rng() * 5,
      color: pick(GLINT_COLORS),
    })),
  }
}

/**
 * A night sky without a canvas loop. Faint stars and cosmic dust are one
 * static SVG; twinkling stars and golden glints are tiny elements that
 * animate only opacity and transform, which browsers run on the
 * compositor. With reduced motion, the stars simply hold still.
 */
export const StarfieldSky = memo(function StarfieldSky({
  faintCount = 120,
  twinkleCount = 36,
  glintCount = 5,
  horizon = 1,
  dust = false,
  seed = 0x5354,
  className,
}: StarfieldSkyProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const sky = useMemo(
    () => buildSky(faintCount, twinkleCount, glintCount, horizon, dust, seed),
    [faintCount, twinkleCount, glintCount, horizon, dust, seed],
  )
  const fade =
    horizon < 1
      ? `linear-gradient(to bottom, black 0%, black ${Math.round(horizon * 55)}%, transparent ${Math.round(horizon * 100)}%)`
      : undefined

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
      style={fade ? { maskImage: fade, WebkitMaskImage: fade } : undefined}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        {dust && (
          <>
            <defs>
              <radialGradient id={`d${id}`}>
                <stop offset="0" stopColor={palette.lavender[200]} stopOpacity="0.2" />
                <stop offset="0.6" stopColor={palette.blush[200]} stopOpacity="0.07" />
                <stop offset="1" stopColor={palette.blush[200]} stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse cx={500} cy={305} rx={640} ry={120} transform="rotate(18 500 305)" fill={`url(#d${id})`} />
            {sky.dust.map((s, i) => (
              <circle key={`d${i}`} cx={s.x} cy={s.y} r={s.r} fill={palette.cream[50]} opacity={s.alpha} />
            ))}
          </>
        )}
        {sky.faint.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.color} opacity={s.alpha} />
        ))}
      </svg>
      {sky.twinkle.map((s, i) => (
        <span
          key={i}
          className="star-twinkle absolute rounded-full"
          style={cssVars(
            { '--dur': `${s.dur}s`, '--delay': `${-s.delay}s`, '--star-max': s.max },
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              background: s.color,
              boxShadow: s.size > 2.4 ? `0 0 ${s.size * 2.5}px ${s.color}` : undefined,
            },
          )}
        />
      ))}
      {sky.glints.map((g, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="sparkle-twinkle absolute"
          style={cssVars(
            { '--dur': `${g.dur}s`, '--delay': `${-g.delay}s` },
            { left: `${g.x}%`, top: `${g.y}%`, width: g.size, filter: `drop-shadow(0 0 4px ${g.color})` },
          )}
        >
          <path d={GLINT} fill={g.color} />
        </svg>
      ))}
    </div>
  )
})
