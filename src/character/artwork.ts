import type { NilaOutfit, NilaPose } from './types'

export interface NilaArtwork {
  /** Largest file; also what browsers without srcset load. */
  src: string
  /** Responsive sizes, e.g. "a.webp 640w, b.webp 960w". */
  srcSet?: string
  width: number
  height: number
  /** Describes what this picture actually shows. */
  alt: string
  /** CSS object-position that keeps her face in frame when the art is cropped. */
  focus?: string
  /**
   * True for a cut-out figure on a transparent background. Rectangular
   * pictures (false) get their edges softened when shown without a frame.
   */
  cutout?: boolean
}

const base = import.meta.env.BASE_URL
const art = (file: string) => `${base}art/nila/${file}`

/**
 * The reference illustration. This picture defines how Nila looks
 * (see docs/CHARACTER_BIBLE.md); every other illustration must match it.
 * Master file: docs/reference/nila-reference.png.
 */
export const NILA_REFERENCE: NilaArtwork = {
  src: art('nila-reference-1280.webp'),
  srcSet: [640, 960, 1280].map((w) => `${art(`nila-reference-${w}.webp`)} ${w}w`).join(', '),
  width: 1280,
  height: 1707,
  alt: 'Illustration of Nila smiling softly in a sunlit Kerala garden, with long curly black hair, a small red bindi, gold jhumka earrings and a cream-and-gold blouse.',
  focus: '55% 28%',
}

/**
 * Nila for the opening screen: a transparent cut-out (her full figure in a
 * kasavu saree, one hand lifted to her hair). The scene fades her out at
 * the bottom so she melts into the foliage.
 *
 * The master is public/images/nila-char.png. The WebP copies are what
 * browsers actually load, so after replacing the PNG run
 *   python3 scripts/webp.py public/images/nila-char.png 720 1080 1440
 * (and update width/height below if the new picture has another size).
 */
export const NILA_OPENING: NilaArtwork = {
  src: `${base}images/nila-char.png`,
  srcSet: [720, 1080, 1440].map((w) => `${base}images/nila-char-${w}.webp ${w}w`).join(', '),
  width: 1728,
  height: 2304,
  alt: 'Illustration of Nila smiling, one hand lifted to her long curly black hair, wearing a cream Kerala kasavu saree with a gold border and peacock-feather and flute motifs over an orange blouse, with a small red bindi and gold jhumka earrings.',
  cutout: true,
}

/**
 * Nila for Chapter 02 (Who She Is): a transparent cut-out in a soft peach
 * chudithar with a pink dupatta, one hand lifted to her hair. The chapter
 * fades her out at the bottom, where the picture ends.
 *
 * The master is public/images/her_char/nila-profile-chudithar.png. After
 * replacing it run
 *   python3 scripts/webp.py public/images/her_char/nila-profile-chudithar.png 720 1080 1440
 */
export const NILA_PROFILE: NilaArtwork = {
  src: `${base}images/her_char/nila-profile-chudithar.png`,
  srcSet: [720, 1080, 1440].map((w) => `${base}images/her_char/nila-profile-chudithar-${w}.webp ${w}w`).join(', '),
  width: 1728,
  height: 2304,
  alt: 'Illustration of Nila smiling, one hand lifted to her long curly black hair, wearing a soft peach chudithar with gold embroidery and a pink dupatta, with a small red bindi and gold jhumka earrings.',
  cutout: true,
}

/**
 * Illustrations for a specific pose and outfit. Add new art here
 * (files go in public/art/nila/) as it is made; chapters pick it up
 * automatically through <NilaFigure>.
 */
export const NILA_ARTWORK: Partial<Record<`${NilaPose}/${NilaOutfit}`, NilaArtwork>> = {
  'portrait/kasavu': NILA_REFERENCE,
}

/**
 * The art to show for a pose and outfit: a matching illustration if
 * one exists, otherwise the reference illustration.
 */
export function resolveNilaArtwork(pose: NilaPose, outfit: NilaOutfit): NilaArtwork {
  return NILA_ARTWORK[`${pose}/${outfit}`] ?? NILA_REFERENCE
}
