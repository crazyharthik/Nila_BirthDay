/**
 * Where Chapter 03's pictures live.
 *
 * Masters: public/images/study/<file>.png (16:9, 2688×1512). Browsers
 * load the WebP copies. After adding or replacing one run
 *   python3 scripts/webp.py public/images/study/<file>.png 640 960 1280 1600
 */
const dir = `${import.meta.env.BASE_URL}images/study/`

/** Widths of the WebP copies. */
const WIDTHS = [640, 960, 1280, 1600] as const

/** The pictures' proportions (16:9). */
export const DREAM_ART_SIZE = { width: 2688, height: 1512 } as const

/**
 * How wide a picture shows: the card is at most 36rem, less its paper
 * edge and gold frame; on phones, the screen less the page margins.
 */
export const DREAM_ART_SIZES = '(min-width: 640px) 34rem, calc(100vw - 4.75rem)'

export function dreamSources(file: string) {
  return {
    webp: `${dir}${file}-1280.webp`,
    srcSet: WIDTHS.map((w) => `${dir}${file}-${w}.webp ${w}w`).join(', '),
    png: `${dir}${file}.png`,
  }
}
