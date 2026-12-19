/**
 * Nila's hair: long, thick, naturally curly, black.
 *
 * Built once when the module loads, from fixed seeds, so the curls are
 * exactly the same in every chapter and on every device. Poses move and
 * tilt this geometry; they never regenerate it.
 */
import { mulberry32 } from '@/lib/random'
import {
  beadsAlong,
  lockOutline,
  type Pt,
  ringlet,
  scallopClosed,
  scallopSegments,
  smoothPath,
  smoothSegments,
} from './geometry'

const rng = mulberry32(0x4e494c41) // "NILA"

/** A ringlet clump: a curly-edged lock plus the S-curl that runs down it. */
export interface Clump {
  outline: string
  curl: string
  /** Stroke width of the curl, proportional to the clump. */
  curlWidth: number
}

function clump(line: Pt[], width: [number, number, number], waves = 2.5): Clump {
  return {
    outline: scallopClosed(lockOutline(line, { width, waves, waveAmp: 7, rng }), { size: 17, amp: 7, rng }),
    curl: ringlet(line.slice(1), { pitch: 30, radius: width[1] * 0.2, rng, loop: 0.55 }),
    curlWidth: width[1] * 0.2,
  }
}

/* ── Back hair: the big curly mass behind head and shoulders ── */
const BACK_OUTLINE: Pt[] = [
  [34, 470],
  [36, 404],
  [46, 344],
  [62, 288],
  [74, 232],
  [82, 180],
  [96, 134],
  [124, 96],
  [162, 72],
  [204, 64],
  [244, 74],
  [278, 98],
  [304, 136],
  [318, 182],
  [326, 234],
  [338, 290],
  [354, 346],
  [364, 404],
  [366, 470],
]

const back = `M30,520 L34,470${scallopSegments(BACK_OUTLINE, { size: 24, amp: 14, rng })} L370,520 Z`

/** S-curls running down the visible parts of the back hair. */
const BACK_CURL_LINES: Pt[][] = [
  [[98, 150], [84, 220], [68, 290], [54, 360], [44, 440], [40, 520]],
  [[114, 200], [100, 270], [84, 340], [70, 420], [62, 520]],
  [[302, 150], [316, 220], [332, 290], [346, 360], [356, 440], [360, 520]],
  [[290, 214], [302, 280], [318, 350], [332, 430], [340, 520]],
  [[132, 104], [110, 136], [96, 180]],
  [[268, 104], [292, 138], [306, 184]],
  [[174, 78], [146, 92], [122, 118]],
  [[226, 76], [256, 88], [280, 112]],
]
const backCurls = BACK_CURL_LINES.map((line) => ringlet(line, { pitch: 30, radius: 8, rng, loop: 0.55 }))

/* ── Crown: the hair over the top of the head, with a side part ── */
const CROWN_OUTER: Pt[] = [
  [112, 250],
  [100, 200],
  [102, 150],
  [124, 106],
  [162, 80],
  [206, 72],
  [248, 82],
  [280, 110],
  [296, 150],
  [300, 194],
  [292, 230],
]
// Hairline, walked from her left temple (viewer's right) back across the
// forehead. The part sits at about x = 222; the fringe sweeps to the left.
const HAIRLINE: Pt[] = [
  [292, 230],
  [279, 214],
  [275, 186],
  [266, 156],
  [247, 136],
  [222, 128],
  [198, 134],
  [176, 146],
  [157, 165],
  [142, 192],
  [133, 222],
  [126, 250],
  [112, 250],
]
const crown = `M112,250${scallopSegments(CROWN_OUTER, { size: 20, amp: 9, rng })}${smoothSegments(HAIRLINE)} Z`

/** Fine strands that show the sweep of the fringe and the crown's volume. */
const CROWN_STRAND_LINES: Pt[][] = [
  [[222, 130], [196, 136], [172, 150], [154, 172], [142, 204]],
  [[224, 120], [192, 122], [162, 136], [140, 162], [126, 200]],
  [[226, 110], [190, 104], [152, 118], [126, 148], [112, 190]],
  [[224, 126], [246, 134], [262, 152], [272, 182]],
  [[226, 114], [254, 120], [278, 146], [288, 180]],
]
const crownStrands = CROWN_STRAND_LINES.map((line) => ringlet(line, { pitch: 36, radius: 2.6, rng, loop: 0.15 }))
const partLine = smoothPath([
  [222, 127],
  [221, 108],
  [218, 90],
])

/* ── Front cascade: ringlet clumps falling over her right shoulder (viewer's left) ── */
const frontClumps: Clump[] = [
  clump(
    [
      [126, 176],
      [100, 240],
      [88, 318],
      [92, 396],
      [102, 466],
      [106, 532],
    ],
    [24, 46, 30],
    3,
  ),
  clump(
    [
      [146, 140],
      [118, 196],
      [104, 262],
      [110, 334],
      [124, 404],
      [136, 470],
      [144, 530],
    ],
    [30, 52, 36],
  ),
  clump(
    [
      [136, 180],
      [124, 236],
      [128, 298],
      [140, 350],
      [148, 398],
    ],
    [18, 32, 14],
    3,
  ),
]

/* ── A loose baby curl in front of her left ear (viewer's right) ── */
const babyCurl = ringlet(
  [
    [268, 150],
    [275, 178],
    [279, 206],
    [283, 234],
  ],
  { pitch: 12, radius: 3.6, rng },
)

/** The hair tucked behind her ear passes over its top edge. */
const tuck = smoothPath([
  [266, 170],
  [278, 190],
  [290, 204],
  [300, 216],
])

/* ── Jasmine string, worn at the back and falling down her left side ── */
const jasmine = beadsAlong(
  [
    [292, 132],
    [310, 176],
    [322, 230],
    [330, 290],
    [334, 336],
  ],
  8.5,
)

export const HAIR = {
  back,
  backCurls,
  crown,
  crownStrands,
  partLine,
  frontClumps,
  babyCurl,
  tuck,
  jasmine,
} as const
