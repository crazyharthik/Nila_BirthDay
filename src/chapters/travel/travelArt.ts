/**
 * Where Chapter 04's pictures live.
 *
 * Masters: public/images/travel/<file>.png (16:9, 2688×1512). Browsers
 * load the WebP copies. After adding or replacing one run
 *   python3 scripts/webp.py public/images/travel/<file>.png 640 960 1280 1600
 *
 * The live animation over each picture is placed on the painting (birds in
 * its sky, the plane behind its window bars), so a replacement picture may
 * need the positions in PostcardSkies.tsx adjusted.
 */
const dir = `${import.meta.env.BASE_URL}images/travel/`

/** Widths of the WebP copies. */
const WIDTHS = [640, 960, 1280, 1600] as const

/** The pictures' proportions (16:9). */
export const TRAVEL_ART_SIZE = { width: 2688, height: 1512 } as const

/**
 * How wide a picture shows: on phones, the screen less the page margins
 * and the postcard's edge; on tablets, the 36rem column; on desktops,
 * just under half the 72rem row.
 */
export const TRAVEL_ART_SIZES = '(min-width: 1024px) min(33rem, 45vw), (min-width: 640px) 34.5rem, calc(100vw - 4rem)'

export function travelSources(file: string) {
  return {
    webp: `${dir}${file}-1280.webp`,
    srcSet: WIDTHS.map((w) => `${dir}${file}-${w}.webp ${w}w`).join(', '),
    png: `${dir}${file}.png`,
  }
}
