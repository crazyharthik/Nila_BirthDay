/**
 * Where Chapter 02's little illustrations live.
 *
 * Masters: public/images/her_char/<file>.png (square cut-outs on a
 * transparent background, e.g. 2048×2048). Browsers load the WebP copies.
 * After adding or replacing one run
 *   python3 scripts/webp.py public/images/her_char/<file>.png 320 480 640
 *
 * Her portrait in this chapter is registered as NILA_PROFILE in
 * src/character/artwork.ts.
 */
const dir = `${import.meta.env.BASE_URL}images/her_char/`

/** Widths of the WebP copies. */
const WIDTHS = [320, 480, 640] as const

/** The pictures' proportions (square). */
export const VIGNETTE_SIZE = { width: 2048, height: 2048 } as const

export function vignetteSources(file: string) {
  return {
    webp: `${dir}${file}-${WIDTHS[WIDTHS.length - 1]}.webp`,
    srcSet: WIDTHS.map((w) => `${dir}${file}-${w}.webp ${w}w`).join(', '),
    png: `${dir}${file}.png`,
  }
}
