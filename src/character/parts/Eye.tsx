import { NILA } from '../identity'
import type { EyeShape } from '../types'

interface EyeProps {
  side: 'left' | 'right'
  shape: EyeShape
  /** Iris direction, −1…1. */
  gaze: readonly [number, number]
  uid: string
  animated: boolean
}

/**
 * One almond-shaped eye with natural proportions. Drawn for the
 * viewer's left and mirrored for the right, so both eyes always match.
 */
export function Eye({ side, shape, gaze, uid, animated }: EyeProps) {
  const x = (v: number) => (side === 'left' ? v : 400 - v)
  const { skin, eyes } = NILA

  if (shape === 'happy') {
    return (
      <g fill="none" strokeLinecap="round">
        <path d={`M${x(147)},205 C${x(156)},196 ${x(177)},196 ${x(187)},205`} stroke={eyes.lash} strokeWidth={3} />
        <path d={`M${x(147)},204 Q${x(142)},202 ${x(140)},199`} stroke={eyes.lash} strokeWidth={2} />
        <path
          d={`M${x(151)},211 C${x(160)},214 ${x(174)},214 ${x(183)},211`}
          stroke={skin.shadow}
          strokeWidth={1.2}
          opacity={0.6}
        />
      </g>
    )
  }

  if (shape === 'closed') {
    return (
      <g fill="none" strokeLinecap="round">
        <path
          d={`M${x(149)},195 C${x(158)},190 ${x(175)},190 ${x(186)},196`}
          stroke={skin.shadow}
          strokeWidth={1.1}
          opacity={0.6}
        />
        <path d={`M${x(146)},201 C${x(157)},209.5 ${x(176)},209.5 ${x(188)},202`} stroke={eyes.lash} strokeWidth={2.8} />
        {[
          [151, 205, 148, 209.5],
          [155.5, 207, 153.5, 211.5],
          [160, 208, 159, 212.5],
        ].map(([x1, y1, x2, y2]) => (
          <path key={x1} d={`M${x(x1)},${y1} L${x(x2)},${y2}`} stroke={eyes.lash} strokeWidth={1.3} />
        ))}
      </g>
    )
  }

  const clipId = `${uid}-eye-${side}`
  const outline = `M${x(145)},200.5 C${x(151)},191.5 ${x(171)},188.5 ${x(187)},204 C${x(177)},210.5 ${x(157)},211 ${x(145)},200.5 Z`
  const cx = x(167) + gaze[0] * 3.6
  const cy = 201.8 + gaze[1] * 2.2

  return (
    <g className={animated ? 'nila-blink' : undefined}>
      <defs>
        <clipPath id={clipId}>
          <path d={outline} />
        </clipPath>
      </defs>
      <path d={outline} fill={eyes.sclera} />
      <g clipPath={`url(#${clipId})`}>
        <ellipse cx={x(166)} cy={192} rx={24} ry={8} fill={skin.shadow} opacity={0.28} />
        <circle cx={cx} cy={cy} r={9.8} fill={`url(#${uid}-iris)`} stroke={eyes.pupil} strokeWidth={1} strokeOpacity={0.6} />
        <circle cx={cx} cy={cy} r={4.3} fill={eyes.pupil} />
        {/* Light comes from the upper left for both eyes. */}
        <circle cx={cx - 3.2} cy={cy - 3.6} r={2.8} fill="#fff" />
        <circle cx={cx + 3.4} cy={cy + 3.4} r={1.3} fill="#fff" opacity={0.75} />
      </g>
      <g fill="none" strokeLinecap="round">
        <path
          d={`M${x(149)},192 C${x(158)},185.5 ${x(175)},185 ${x(186)},193`}
          stroke={skin.shadow}
          strokeWidth={1.2}
          opacity={0.7}
        />
        <path
          d={`M${x(143)},200 C${x(150)},190 ${x(171)},186.5 ${x(188.5)},203.5`}
          stroke={eyes.lash}
          strokeWidth={3.4}
        />
        <path d={`M${x(145)},199 Q${x(140)},197.5 ${x(137.5)},194.5`} stroke={eyes.lash} strokeWidth={2.4} />
        <path d={`M${x(150.5)},194.5 L${x(147.5)},190.5`} stroke={eyes.lash} strokeWidth={1.3} />
        <path d={`M${x(155.5)},191.8 L${x(153.5)},187.6`} stroke={eyes.lash} strokeWidth={1.2} />
        <path
          d={`M${x(149)},206.5 C${x(159)},211.5 ${x(176)},211 ${x(186)},205.5`}
          stroke={skin.deep}
          strokeWidth={1}
          opacity={0.45}
        />
      </g>
    </g>
  )
}
