import { NILA } from '../identity'
import type { MouthShape } from '../types'

interface MouthProps {
  shape: MouthShape
  uid: string
}

/** Corner tucks that make a smile read as genuine rather than polite. */
function Corners({ spread = 0 }: { spread?: number }) {
  const { lips } = NILA
  return (
    <g fill="none" stroke={lips.dark} strokeWidth={1.4} strokeLinecap="round">
      <path d={`M${178.5 - spread},264.5 Q${180 - spread},267.5 ${182.5 - spread},268`} />
      <path d={`M${221.5 + spread},264.5 Q${220 + spread},267.5 ${217.5 + spread},268`} />
    </g>
  )
}

export function Mouth({ shape, uid }: MouthProps) {
  const { lips } = NILA
  const clipId = `${uid}-mouth`

  if (shape === 'softSmile') {
    return (
      <g strokeLinecap="round">
        <path
          d="M185,268.5 C191,265 196,265 200,266.8 C204,265 209,265 215,268.5 C208,272.5 192,272.5 185,268.5 Z"
          fill={lips.base}
          opacity={0.75}
        />
        <path d="M188,273 C195,281.5 205,281.5 212,273 C205,276 195,276 188,273 Z" fill={lips.base} opacity={0.65} />
        <path d="M183,268 C192,275 208,275 217,268" fill="none" stroke={lips.dark} strokeWidth={2} />
        <Corners />
      </g>
    )
  }

  if (shape === 'parted') {
    return (
      <g strokeLinecap="round">
        <path d="M192,270 C196,266.5 204,266.5 208,270 C206.5,278 193.5,278 192,270 Z" fill={lips.mouth} />
        <path d="M193,281 C197,283 203,283 207,281" fill="none" stroke={lips.base} strokeWidth={2.4} opacity={0.5} />
      </g>
    )
  }

  const laugh = shape === 'laugh'
  const opening = laugh
    ? 'M180,265 C191,270 209,270 220,265 C215,288 185,288 180,265 Z'
    : 'M183,268 C192,274.5 208,274.5 217,268 C210,281 190,281 183,268 Z'

  return (
    <g strokeLinecap="round">
      <defs>
        <clipPath id={clipId}>
          <path d={opening} />
        </clipPath>
      </defs>
      <path d={opening} fill={lips.mouth} />
      <g clipPath={`url(#${clipId})`}>
        <rect x={176} y={laugh ? 262 : 265} width={48} height={laugh ? 9 : 8.5} fill={lips.teeth} />
        {laugh && <ellipse cx={200} cy={285} rx={12} ry={5.5} fill={lips.tongue} />}
      </g>
      <path
        d={laugh ? 'M178,264.5 C190,269.5 210,269.5 222,264.5' : 'M181,267 C191,271.5 209,271.5 219,267'}
        fill="none"
        stroke={lips.dark}
        strokeWidth={1.6}
      />
      <path
        d={laugh ? 'M187,287.5 C195,291.5 205,291.5 213,287.5' : 'M188,279.5 C195,284 205,284 212,279.5'}
        fill="none"
        stroke={lips.base}
        strokeWidth={3}
        opacity={0.55}
      />
      <Corners spread={laugh ? 2 : 0} />
    </g>
  )
}
