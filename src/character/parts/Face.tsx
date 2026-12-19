import { HAIR } from '../hairGeometry'
import { NILA, type ExpressionSpec, type PoseSpec } from '../identity'
import { Eye } from './Eye'
import { Mouth } from './Mouth'

/** A natural oval face with a soft, slightly tapered chin. */
export const FACE_PATH =
  'M200,110 C243,110 272,144 273,192 C274,236 262,268 241,289 C227,303 213,311 200,311 C187,311 173,303 159,289 C138,268 126,236 127,192 C128,144 157,110 200,110 Z'

const EAR_PATH = 'M274,198 C283,192 291,203 289,218 C288,230 283,240 274,241 Z'

/** Face shape, skin shading and the shadow the hair casts on the forehead. */
export function FaceBase({ uid }: { uid: string }) {
  const { skin } = NILA
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-face`}>
          <path d={FACE_PATH} />
        </clipPath>
      </defs>
      <path d={FACE_PATH} fill={`url(#${uid}-skin)`} />
      <g clipPath={`url(#${uid}-face)`}>
        <rect x={120} y={100} width={160} height={215} fill={`url(#${uid}-jaw)`} />
        <path d={HAIR.crown} transform="translate(3 8)" fill={skin.deep} opacity={0.32} />
        <ellipse cx={168} cy={222} rx={26} ry={12} fill={skin.light} opacity={0.35} />
      </g>
    </g>
  )
}

/** Her left ear (viewer's right), visible because that side is tucked back. */
export function Ear() {
  const { skin } = NILA
  return (
    <g>
      <path d={EAR_PATH} fill={skin.base} />
      <path
        d="M278,204 C285,207 285,221 280,231"
        fill="none"
        stroke={skin.shadow}
        strokeWidth={1.6}
        strokeLinecap="round"
        opacity={0.8}
      />
    </g>
  )
}

interface FeaturesProps {
  uid: string
  pose: PoseSpec
  expression: ExpressionSpec
  animated: boolean
}

/** Brows, eyes, nose, mouth and blush; shifted together to suggest a head turn. */
export function Features({ uid, pose, expression, animated }: FeaturesProps) {
  const { skin, brows, bindi } = NILA
  const [lx, ly] = pose.look
  const b = expression.brow

  return (
    <g transform={`translate(${lx * 7} ${ly * 6})`}>
      <g fill={`url(#${uid}-blush)`}>
        <ellipse cx={150} cy={237} rx={21} ry={11} />
        <ellipse cx={250} cy={237} rx={21} ry={11} />
      </g>

      <g transform={`translate(0 ${b})`} fill="none" stroke={brows} strokeLinecap="round">
        <path d="M157,177.5 C166,173 176,173 186,178" strokeWidth={3.3} />
        <path d="M144,185 C148.5,180.5 152.5,178.4 158,177.6" strokeWidth={2.1} />
        <path d="M243,177.5 C234,173 224,173 214,178" strokeWidth={3.3} />
        <path d="M256,185 C251.5,180.5 247.5,178.4 242,177.6" strokeWidth={2.1} />
      </g>

      {/* Soft lid shadow gives the eyes depth. */}
      <g fill={skin.deep} opacity={0.1}>
        <ellipse cx={166} cy={190} rx={22} ry={6} />
        <ellipse cx={234} cy={190} rx={22} ry={6} />
      </g>

      <Eye side="left" shape={expression.eyes} gaze={pose.gaze} uid={uid} animated={animated} />
      <Eye side="right" shape={expression.eyes} gaze={pose.gaze} uid={uid} animated={animated} />

      <g fill="none" strokeLinecap="round">
        <path d="M205,214 C208,228 211,238 209,246" stroke={skin.shadow} strokeWidth={2.4} opacity={0.35} />
        <path d="M192.5,247 C190.5,250.5 193,253 196,252.5" stroke={skin.deep} strokeWidth={1.5} opacity={0.7} />
        <path d="M207.5,247 C209.5,250.5 207,253 204,252.5" stroke={skin.deep} strokeWidth={1.5} opacity={0.7} />
        <path d="M196.5,253 C198.5,254 201.5,254 203.5,253" stroke={skin.deep} strokeWidth={1.2} opacity={0.5} />
      </g>
      <circle cx={199} cy={243} r={2.6} fill={skin.light} opacity={0.75} />

      {/* Small red bindi, and the beauty mark on her right cheek. */}
      <circle cx={200} cy={163} r={3.2} fill={bindi} />
      <circle cx={156} cy={266} r={1.5} fill={skin.deep} opacity={0.55} />

      <Mouth shape={expression.mouth} uid={uid} />
    </g>
  )
}
