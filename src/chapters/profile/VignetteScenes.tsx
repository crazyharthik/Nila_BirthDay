import { memo } from 'react'
import { Glow, RisingNotes, SceneLayer, Steam, Twinkles } from '@/components/story/sceneEffects'
import type { ProfileVignette as Vignette } from '@/content/types'
import { palette } from '@/theme/palette'

/**
 * The live layers on Chapter 02's little scenes. Each vignette is a
 * cut-out drawing on a round wash, so a scene has two layers: one behind
 * the drawing, clipped to the wash (positions % of the wash), and one in
 * front, clipped to the square picture (positions % of the picture).
 * Tuned to the drawings in public/images/her_char/.
 */

/** Behind her: a calm glow on the wash, for music and for the film. */
export const VignetteBack = memo(function VignetteBack({ id }: { id: Vignette['id'] }) {
  if (id === 'music') {
    return (
      <SceneLayer className="rounded-full" style={{ inset: '9%' }}>
        <Glow x={50} y={38} w={90} h={90} color="230 216 250" rim="200 180 240" opacity={[0.25, 0.6, 0.25]} dur={5.6} blend="normal" />
      </SceneLayer>
    )
  }
  if (id === 'movies') {
    // A mystery spotlight: amber at the heart, a red edge, pulsing slowly.
    return (
      <SceneLayer className="rounded-full" style={{ inset: '9%' }}>
        <Glow x={56} y={44} w={95} h={95} color="255 200 130" rim="230 92 76" opacity={[0.25, 0.55, 0.25]} dur={4.8} blend="normal" />
      </SceneLayer>
    )
  }
  return null
})

/** In front of her: steam, notes or sparkles (the film has only its spotlight, behind her). */
export const VignetteFront = memo(function VignetteFront({ id }: { id: Vignette['id'] }) {
  switch (id) {
    case 'momos':
      // From the top of the dumplings in the bamboo steamer.
      return (
        <SceneLayer>
          <Steam x={68} y={64} width={9} rise={30} dur={4.6} peak={0.6} shade="176 140 118" />
        </SceneLayer>
      )
    case 'music':
      // Up from her headphones, in step with the glow behind her.
      return (
        <SceneLayer>
          <RisingNotes notes={NOTES} color={palette.gold[500]} dur={5.6} />
        </SceneLayer>
      )
    case 'books':
      return (
        <SceneLayer>
          <Twinkles spots={BOOK_STARS} color="#f2c55e" peak={0.75} dur={3.4} />
        </SceneLayer>
      )
    case 'movies':
      return null
  }
})

const NOTES = [
  { x: 24, y: 50, size: 7, rise: 24, sway: 3, tilt: 12, delay: 0 },
  { x: 80, y: 46, size: 8, rise: 26, sway: -3, tilt: -10, delay: 1.9, beamed: true },
  { x: 70, y: 30, size: 6, rise: 18, sway: 2.5, tilt: 8, delay: 3.7 },
] as const

const BOOK_STARS = [
  { x: 82, y: 56, size: 6, delay: 0 },
  { x: 88, y: 73, size: 5, delay: 1.1 },
  { x: 44, y: 60, size: 5, delay: 2.2 },
  { x: 56, y: 93, size: 5.5, delay: 0.5 },
  { x: 79, y: 90, size: 5, delay: 1.7 },
  { x: 91, y: 47, size: 4.5, delay: 2.8 },
] as const
