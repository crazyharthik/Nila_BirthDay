/**
 * NILA — character identity.
 *
 * Colours and proportions for the drawn (SVG) Nila. The canonical look
 * is the reference illustration (docs/reference/nila-reference.png);
 * these colours are sampled from it. The written spec lives in
 * docs/CHARACTER_BIBLE.md; keep all three in step.
 */
import type { EyeShape, MouthShape, NilaExpression, NilaOutfit, NilaPose } from './types'

export const NILA = {
  skin: {
    base: '#d9a06f', // warm golden tan
    light: '#e9b98a',
    shadow: '#b87a4e',
    deep: '#94583a',
    blush: '#de8a72',
  },
  hair: {
    base: '#1d1815', // soft black with warm brown highlights
    mid: '#2b221c',
    sheen: '#5a4536',
    shine: '#8a6a52',
  },
  eyes: {
    iris: '#472c1c', // warm brown
    irisLight: '#8a5a36',
    pupil: '#1c130c',
    sclera: '#fbf3ea',
    lash: '#1f150f',
  },
  brows: '#402c21',
  lips: { base: '#c17455', dark: '#8a4434', mouth: '#6b2a2a', teeth: '#fbf3ee', tongue: '#d9807a' },
  bindi: '#8a362e',
  gold: { base: '#d4a24c', light: '#f1d79c', dark: '#a8792e' },
} as const

/**
 * Proportions in the shared 400 × 500 drawing space. Natural human
 * proportions: eyes sit at the vertical middle of the head, and the
 * eyes are about one eye-width apart.
 */
export const FRAME = {
  width: 400,
  height: 500,
  /** Rotation pivot for head tilts: the base of the skull. */
  neckPivot: [200, 300] as const,
} as const

export interface PoseSpec {
  /** Head tilt in degrees. Positive tilts toward her left (viewer's right). */
  tilt: number
  /** Shift of the facial features, −1…1 on each axis, to suggest a turn of the head. */
  look: readonly [number, number]
  /** Iris direction, −1…1 on each axis. */
  gaze: readonly [number, number]
}

export const POSES: Record<NilaPose, PoseSpec> = {
  portrait: { tilt: -3, look: [0, 0], gaze: [0, 0] },
  sideGlance: { tilt: 4, look: [0.7, 0.05], gaze: [1, 0] },
  lookingUp: { tilt: -5, look: [-0.15, -0.8], gaze: [-0.2, -1] },
  shy: { tilt: -8, look: [-0.3, 0.55], gaze: [-0.6, 0.8] },
}

export interface ExpressionSpec {
  eyes: EyeShape
  mouth: MouthShape
  /** Brow lift in px (negative raises). */
  brow: number
}

export const EXPRESSIONS: Record<NilaExpression, ExpressionSpec> = {
  smile: { eyes: 'open', mouth: 'smile', brow: 0 },
  softSmile: { eyes: 'open', mouth: 'softSmile', brow: 0 },
  laugh: { eyes: 'happy', mouth: 'laugh', brow: -2 },
  dreamy: { eyes: 'closed', mouth: 'softSmile', brow: 1 },
  wonder: { eyes: 'open', mouth: 'parted', brow: -3 },
}

export interface OutfitColors {
  base: string
  shade: string
  trim: string
}

export const OUTFITS: Record<NilaOutfit, OutfitColors> = {
  lavenderKurti: { base: '#b9a6e3', shade: '#8f7bc4', trim: '#fdf4e6' },
  blushTop: { base: '#f2b3c0', shade: '#d98798', trim: '#fffaf3' },
  midnightDress: { base: '#2c2f6b', shade: '#1c1e47', trim: '#f1d79c' },
  kasavu: { base: '#fbf3e2', shade: '#e6d6b8', trim: '#d4a24c' },
}
