import { HAIR } from '../hairGeometry'
import { NILA } from '../identity'

const { hair } = NILA

/** Broken highlights read as glints on curls rather than continuous springs. */
const GLINT = '10 26'

/** The curly mass behind her head and shoulders. */
export function HairBack() {
  return (
    <g>
      <path d={HAIR.back} fill={hair.base} />
      <g fill="none" strokeLinecap="round">
        {HAIR.backCurls.map((d, i) => (
          <path key={i} d={d} stroke={hair.mid} strokeWidth={9} />
        ))}
        {HAIR.backCurls.map((d, i) => (
          <path
            key={`s${i}`}
            d={d}
            stroke={hair.sheen}
            strokeWidth={1.6}
            strokeDasharray={GLINT}
            strokeDashoffset={i * 7}
            opacity={0.7}
          />
        ))}
      </g>
    </g>
  )
}

/** Ringlet clumps falling forward over her right shoulder (viewer's left). */
export function HairFrontLock({ animated }: { animated: boolean }) {
  return (
    <g className={animated ? 'nila-sway' : undefined}>
      {HAIR.frontClumps.map((c, i) => (
        <g key={i}>
          <path d={c.outline} fill={hair.base} stroke={hair.mid} strokeWidth={1.4} />
          <path d={c.curl} fill="none" stroke={hair.mid} strokeWidth={c.curlWidth} strokeLinecap="round" />
          <path
            d={c.curl}
            fill="none"
            stroke={hair.sheen}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeDasharray={GLINT}
            strokeDashoffset={i * 11}
            opacity={0.8}
          />
        </g>
      ))}
    </g>
  )
}

/** Hair over the top of the head: the side part and the swept fringe. */
export function HairCrown({ uid }: { uid: string }) {
  return (
    <g>
      <path d={HAIR.crown} fill={`url(#${uid}-crown)`} />
      <g fill="none" strokeLinecap="round">
        {HAIR.crownStrands.map((d, i) => (
          <path key={i} d={d} stroke={hair.sheen} strokeWidth={1.6} opacity={0.5} />
        ))}
        <path d={HAIR.partLine} stroke={hair.shine} strokeWidth={1.2} opacity={0.5} />
      </g>
    </g>
  )
}

/** The strand tucked over her ear and the loose baby curl in front of it. */
export function HairTuck() {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={HAIR.tuck} stroke={hair.base} strokeWidth={7} />
      <path d={HAIR.babyCurl} stroke={hair.base} strokeWidth={3} />
      <path d={HAIR.babyCurl} stroke={hair.sheen} strokeWidth={1} opacity={0.6} />
    </g>
  )
}
