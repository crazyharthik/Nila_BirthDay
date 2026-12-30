import { cn } from '@/lib/cn'

/** The wax's uneven edge: a circle with a gentle, irregular ripple, as poured wax spreads. */
const EDGE = (() => {
  const points = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * Math.PI * 2
    const r = 46 + 1.5 * Math.sin(7 * a) + 0.9 * Math.sin(11 * a + 0.8) + 0.6 * Math.sin(17 * a + 2.1)
    return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`
  })
  return `M ${points.join(' L ')} Z`
})()

/**
 * A glossy golden wax seal with an initial pressed into it: an uneven wax
 * edge, a pressed ring, an embossed letter and a soft gloss. While `live`,
 * a halo breathes out round it and a glint passes over it now and then
 * (CSS, transform and opacity only; still for reduced-motion users).
 * Decorative: the button that holds it carries the words.
 */
export function WaxSeal({ initial, live, className }: { initial: string; live: boolean; className?: string }) {
  return (
    <span aria-hidden className={cn('relative block', className)}>
      {live && <span className="seal-halo absolute inset-[4%] rounded-full bg-[radial-gradient(circle,rgb(233_196_106/0.55),rgb(233_196_106/0)_70%)]" />}
      <svg viewBox="0 0 100 100" className="relative size-full drop-shadow-[0_6px_9px_rgb(90_61_38/0.38)]">
        <defs>
          <radialGradient id="wax-seal-wax" cx="38%" cy="32%" r="78%">
            <stop offset="0" stopColor="#F7DE96" />
            <stop offset="0.34" stopColor="#DAA747" />
            <stop offset="0.72" stopColor="#B27B28" />
            <stop offset="1" stopColor="#8A5A1A" />
          </radialGradient>
          <radialGradient id="wax-seal-face" cx="44%" cy="40%" r="70%">
            <stop offset="0" stopColor="#E2B65A" />
            <stop offset="1" stopColor="#B98329" />
          </radialGradient>
        </defs>
        <path d={EDGE} fill="url(#wax-seal-wax)" />
        {/* The stamp's ring: a shadow above, a highlight below, so it reads as pressed in. */}
        <circle cx="50" cy="49.2" r="32.5" fill="none" stroke="#7E5117" strokeOpacity="0.6" strokeWidth="2.4" />
        <circle cx="50" cy="50.9" r="32.5" fill="none" stroke="#FBE6AA" strokeOpacity="0.6" strokeWidth="1.1" />
        <circle cx="50" cy="50" r="30" fill="url(#wax-seal-face)" />
        <circle cx="50" cy="50" r="25.5" fill="none" stroke="#8A5A1A" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="1.2 2.4" />
        {/* The initial: a light edge below and right, the letter itself darker, pressed into the wax. */}
        <text
          x="50.9"
          y="51.9"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="34"
          fontWeight="700"
          fill="#FCEBB8"
          fillOpacity="0.7"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          {initial}
        </text>
        <text
          x="50"
          y="50.8"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="34"
          fontWeight="700"
          fill="#7A4D14"
          style={{ fontFamily: 'var(--font-title)' }}
        >
          {initial}
        </text>
        {/* Gloss. */}
        <ellipse cx="35" cy="27" rx="15" ry="6.5" fill="#fff" fillOpacity="0.32" transform="rotate(-32 35 27)" />
      </svg>
      {live && (
        <span className="absolute inset-[8%] overflow-hidden rounded-full">
          <span className="seal-glint absolute inset-y-[-25%] left-0 w-2/5 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
        </span>
      )}
    </span>
  )
}
