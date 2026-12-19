const base = import.meta.env.BASE_URL
const image = (file: string) => `${base}images/${file}`

export interface LandingArt {
  /** Fallback file (browsers use srcSet). */
  src: string
  srcSet: string
  /** `sizes` for srcSet: the painting is always as wide as 56.25% of the screen's height. */
  sizes: string
  /** Tiny blurred copy: placeholder while loading, and the side fill on wide screens. */
  blur: string
  width: number
  height: number
  alt: string
  /**
   * True when Nila is painted into the background itself. When false,
   * the opening layers the separate cut-out (NILA_OPENING) over it.
   */
  hasEmbeddedCharacter: boolean
}

/**
 * The opening's full-bleed painting: a Kerala evening between sunset and
 * night (starry sky, crescent moon, coconut palms, banana leaves and
 * foliage). Nila is not in it: she is her own layer (NILA_OPENING).
 *
 * Master: public/images/nila-landing-bg.png (1512×2688, 9:16). Browsers
 * load the WebP copies, so after replacing the PNG run
 *   python3 scripts/webp.py public/images/nila-landing-bg.png 720 1080 1512 --blur
 * and keep the preload in index.html in step with srcSet and sizes.
 */
export const LANDING_ART: LandingArt = {
  src: image('nila-landing-bg-1080.webp'),
  srcSet: [720, 1080, 1512].map((w) => `${image(`nila-landing-bg-${w}.webp`)} ${w}w`).join(', '),
  sizes: '56.25vh',
  blur: image('nila-landing-bg-blur.webp'),
  width: 1512,
  height: 2688,
  alt: 'A Kerala evening: a starry sky with a crescent moon fading into a peach sunset glow, with coconut palms, banana leaves and foliage below.',
  hasEmbeddedCharacter: false,
}
