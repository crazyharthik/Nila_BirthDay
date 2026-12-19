/**
 * Sky moods. Each chapter names one; the fixed backdrop cross-fades
 * between them as the reader moves through the story.
 */
export type MoodId = 'nightfall' | 'dusk' | 'twilight' | 'midnight' | 'starlight' | 'celebration'

export interface Mood {
  /** CSS background for the sky layer. */
  sky: string
  /** 0–1, how strongly the starfield shows. */
  stars: number
  /** Soft glow colour used behind the character. */
  glow: string
}

export const MOODS: Record<MoodId, Mood> = {
  /**
   * The opening sky: midnight indigo above, lavender twilight in the
   * middle, a warm dusty peach glow at the horizon. Sampled from the
   * opening design (docs/reference/opening-mockup.png).
   */
  nightfall: {
    sky: 'linear-gradient(180deg, #121730 0%, #191d3d 16%, #262a52 27%, #3a3766 37%, #564c78 46%, #6f6087 54%, #8c6f8f 62%, #ad8392 70%, #c9958c 79%, #dcab90 89%, #e6b996 100%)',
    stars: 1,
    glow: 'rgb(196 179 234 / 0.45)',
  },
  dusk: {
    sky: 'linear-gradient(180deg, #1c1e47 0%, #3d3a7a 38%, #8a6fb8 72%, #e9b3c4 100%)',
    stars: 0.45,
    glow: 'rgb(242 173 187 / 0.45)',
  },
  twilight: {
    sky: 'linear-gradient(180deg, #141535 0%, #2c2e66 45%, #6a5aa3 80%, #c9a6d8 100%)',
    stars: 0.7,
    glow: 'rgb(196 179 234 / 0.45)',
  },
  midnight: {
    sky: 'linear-gradient(180deg, #08081a 0%, #0d0e26 40%, #1c1e47 75%, #2c2e66 100%)',
    stars: 1,
    glow: 'rgb(124 128 184 / 0.4)',
  },
  starlight: {
    sky: 'radial-gradient(120% 80% at 50% 100%, #4b3f8a 0%, #1c1e47 45%, #08081a 100%)',
    stars: 1,
    glow: 'rgb(168 147 220 / 0.5)',
  },
  celebration: {
    sky: 'linear-gradient(180deg, #1c1e47 0%, #4a3b86 35%, #b583c0 70%, #f4c7a6 100%)',
    stars: 0.6,
    glow: 'rgb(241 215 156 / 0.5)',
  },
}
