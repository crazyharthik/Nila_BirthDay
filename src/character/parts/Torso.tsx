import { NILA, OUTFITS } from '../identity'
import type { NilaOutfit } from '../types'

/** Neck, shoulders and upper chest. Every outfit is clipped to this. */
export const TORSO_PATH =
  'M174,318 C170,338 156,350 128,358 C96,366 70,380 60,412 C54,432 50,470 48,520 L352,520 C350,470 346,432 340,412 C330,380 304,366 272,358 C244,350 230,338 226,318 Z'

const NECK_PATH = 'M177,262 L174,336 L226,336 L223,262 Z'

interface TorsoProps {
  outfit: NilaOutfit
  uid: string
}

export function Torso({ outfit, uid }: TorsoProps) {
  const { skin } = NILA
  const clip = `url(#${uid}-torso)`

  return (
    <g>
      <defs>
        <clipPath id={`${uid}-torso`}>
          <path d={TORSO_PATH} />
        </clipPath>
      </defs>

      <path d={NECK_PATH} fill={skin.base} />
      <path d={TORSO_PATH} fill={skin.base} />
      {/* Shadow under the jaw, and a soft fall-off on her left side. */}
      <path d="M176,262 L224,262 L225,300 C212,312 188,312 175,300 Z" fill={skin.shadow} opacity={0.55} />
      <g fill="none" stroke={skin.shadow} strokeWidth={1.6} strokeLinecap="round" opacity={0.45}>
        <path d="M150,370 C166,374 180,376 192,373" />
        <path d="M250,370 C234,374 220,376 208,373" />
      </g>

      <g clipPath={clip}>
        <Outfit outfit={outfit} uid={uid} />
        <rect x={40} y={330} width={320} height={200} fill={`url(#${uid}-cloth-shade)`} />
      </g>
      {outfit === 'midnightDress' && <PuffSleeves />}
    </g>
  )
}

function Outfit({ outfit, uid }: TorsoProps) {
  const c = OUTFITS[outfit]

  switch (outfit) {
    case 'lavenderKurti':
      return (
        <g>
          <path d="M30,530 L30,340 L169,340 C176,374 224,374 231,340 L370,340 L370,530 Z" fill={c.base} />
          <path
            d="M169,343 C176,379 224,379 231,343"
            fill="none"
            stroke={c.trim}
            strokeWidth={2.4}
            strokeDasharray="0.1 7"
            strokeLinecap="round"
          />
          <path d="M200,375 L200,430" stroke={c.shade} strokeWidth={1.4} />
          {[392, 410].map((cy) => (
            <circle key={cy} cx={200} cy={cy} r={2.2} fill={c.trim} />
          ))}
          <g fill="none" stroke={c.shade} strokeWidth={1.6} strokeLinecap="round" opacity={0.7}>
            <path d="M96,420 C104,450 108,480 106,520" />
            <path d="M304,420 C296,450 292,480 294,520" />
          </g>
        </g>
      )

    case 'blushTop':
      return (
        <g>
          <path d="M30,530 L30,336 L172,336 C178,358 222,358 228,336 L370,336 L370,530 Z" fill={c.base} />
          <g fill={c.trim} stroke={c.shade} strokeWidth={1}>
            <path d="M199,352 C186,353 162,345 152,352 C142,360 148,383 170,385 C188,387 198,372 199,356 Z" />
            <path d="M201,352 C214,353 238,345 248,352 C258,360 252,383 230,385 C212,387 202,372 201,356 Z" />
          </g>
          <g fill="none" stroke={c.shade} strokeWidth={1.6} strokeLinecap="round" opacity={0.7}>
            <path d="M100,420 C108,450 110,480 108,520" />
            <path d="M300,420 C292,450 290,480 292,520" />
          </g>
        </g>
      )

    case 'midnightDress':
      return (
        <g>
          <defs>
            <pattern id={`${uid}-stars`} width={26} height={26} patternUnits="userSpaceOnUse">
              <path d="M7,4 L8,7 L11,8 L8,9 L7,12 L6,9 L3,8 L6,7 Z" fill={c.trim} opacity={0.8} />
              <circle cx={20} cy={19} r={1.1} fill={c.trim} opacity={0.6} />
            </pattern>
          </defs>
          <path d="M30,530 L30,350 L160,350 L164,394 L236,394 L240,350 L370,350 L370,530 Z" fill={c.base} />
          <path d="M30,530 L30,350 L160,350 L164,394 L236,394 L240,350 L370,350 L370,530 Z" fill={`url(#${uid}-stars)`} />
          <path d="M160,350 L164,394 L236,394 L240,350" fill="none" stroke={c.trim} strokeWidth={1.4} opacity={0.7} />
        </g>
      )

    case 'kasavu': {
      const { gold } = NILA
      return (
        <g>
          {/* Blouse */}
          <path d="M30,530 L30,342 L168,342 C176,376 224,376 232,342 L370,342 L370,530 Z" fill={gold.light} />
          <path d="M168,345 C176,380 224,380 232,345" fill="none" stroke={gold.dark} strokeWidth={1.4} />
          {/* Pallu across the chest and over her left shoulder, with a gold kasavu border */}
          <path d="M226,334 L380,380 L380,540 L236,540 L96,540 Z" fill={c.base} />
          <g fill="none" strokeLinecap="butt">
            <path d="M226,334 L96,540" stroke={gold.base} strokeWidth={9} />
            <path d="M232,346 L106,546" stroke={gold.dark} strokeWidth={1.2} />
            <path d="M252,342 L138,540" stroke={c.shade} strokeWidth={1.4} opacity={0.8} />
            <path d="M282,350 L184,540" stroke={c.shade} strokeWidth={1.4} opacity={0.6} />
          </g>
        </g>
      )
    }
  }
}

function PuffSleeves() {
  const c = OUTFITS.midnightDress
  return (
    <g>
      {[
        [76, 392, -18],
        [324, 392, 18],
      ].map(([cx, cy, rot]) => (
        <g key={cx} transform={`rotate(${rot} ${cx} ${cy})`}>
          <ellipse cx={cx} cy={cy} rx={30} ry={24} fill={c.base} />
          <path
            d={`M${cx - 18},${cy - 12} C${cx - 8},${cy - 2} ${cx - 8},${cy + 10} ${cx - 14},${cy + 18} M${cx},${cy - 20} C${cx + 4},${cy - 4} ${cx + 4},${cy + 8} ${cx},${cy + 22}`}
            fill="none"
            stroke={c.shade}
            strokeWidth={1.4}
          />
        </g>
      ))}
    </g>
  )
}
