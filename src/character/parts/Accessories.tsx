import { HAIR } from '../hairGeometry'
import { NILA } from '../identity'

/** A small gold jhumka hanging from her visible ear lobe. */
export function Jhumka() {
  const { gold } = NILA
  return (
    <g>
      <path d="M279,240 L279,245" stroke={gold.dark} strokeWidth={1} />
      <circle cx={279} cy={240} r={2} fill={gold.light} />
      <path d="M273.5,251 Q279,240.5 284.5,251 Z" fill={gold.base} />
      <path d="M273,251 L285,251" stroke={gold.dark} strokeWidth={1} />
      {[274.5, 277.5, 280.5, 283.5].map((cx) => (
        <circle key={cx} cx={cx} cy={253.2} r={1.1} fill={gold.light} />
      ))}
    </g>
  )
}

/** A string of jasmine buds falling behind her left side (viewer's right). */
export function Jasmine() {
  return (
    <g>
      {HAIR.jasmine.map(({ x, y, angle }, i) => {
        const offset = i % 2 === 0 ? 3 : -3
        return (
          <ellipse
            key={i}
            cx={x + offset}
            cy={y}
            rx={4.6}
            ry={3}
            transform={`rotate(${angle + (i % 2 ? 24 : -24)} ${x + offset} ${y})`}
            fill="#fffdf6"
            stroke="#e8dcc4"
            strokeWidth={0.8}
          />
        )
      })}
    </g>
  )
}
