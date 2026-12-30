/**
 * Where Chapter 05's pictures live.
 *
 * Masters: public/images/she_he/<file>.png (16:9, 2688×1512; the concert
 * overlay is a transparent cut-out). Browsers load the WebP copies. After
 * adding or replacing a picture run
 *   python3 scripts/webp.py public/images/she_he/<file>.png 640 960 1280 1600
 * and, if the scene changed, re-measure its live layer in PartnerScenes.tsx.
 */
const dir = `${import.meta.env.BASE_URL}images/she_he/`

/** Widths of the WebP copies. */
const WIDTHS = [640, 960, 1280, 1600] as const

/** The pictures' proportions (16:9). */
export const PARTNER_ART_SIZE = { width: 2688, height: 1512 } as const

/** The concert and getaway cards: up to 48rem wide, less the card's edge and frame; on phones, the screen less the margins. */
export const WIDE_ART_SIZES = '(min-width: 800px) 45rem, calc(100vw - 4.5rem)'

/** The two day cards, side by side from `md`, stacked on phones. */
export const PAIR_ART_SIZES = '(min-width: 1024px) 25rem, (min-width: 768px) calc(50vw - 4.5rem), calc(100vw - 4.5rem)'

export function partnerSources(file: string) {
  return {
    webp: `${dir}${file}-1280.webp`,
    srcSet: WIDTHS.map((w) => `${dir}${file}-${w}.webp ${w}w`).join(', '),
    png: `${dir}${file}.png`,
  }
}
