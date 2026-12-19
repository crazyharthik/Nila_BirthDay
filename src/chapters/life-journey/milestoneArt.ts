/**
 * Where each milestone's illustration lives.
 *
 * Masters: public/images/her_life/<file>.png (3:4 portrait, e.g. 1728×2304).
 * Browsers load the WebP copies. After adding or replacing a picture run
 *   python3 scripts/webp.py public/images/her_life/<file>.png 480 720 1080
 *
 * The frame tries the WebP copies first, then the PNG, and only if both
 * are missing shows a styled placeholder frame, so a new picture shows up
 * as soon as its PNG is dropped in.
 */
const dir = `${import.meta.env.BASE_URL}images/her_life/`

/** Widths of the WebP copies. */
const WIDTHS = [480, 720, 1080] as const

/** The pictures' proportions (3:4 portrait). */
export const MILESTONE_ART_SIZE = { width: 1728, height: 2304 } as const

export function milestoneArtSources(file: string) {
  return {
    webp: `${dir}${file}-${WIDTHS[WIDTHS.length - 1]}.webp`,
    srcSet: WIDTHS.map((w) => `${dir}${file}-${w}.webp ${w}w`).join(', '),
    png: `${dir}${file}.png`,
    /** For the development hint on a missing picture. */
    path: `public/images/her_life/${file}.png`,
  }
}
