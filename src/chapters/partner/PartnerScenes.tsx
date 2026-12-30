import { memo, type ReactNode } from 'react'
import { Fireflies } from '@/components/ambient/Fireflies'
import { RisingNotes, SceneLayer, Steam } from '@/components/story/sceneEffects'
import { palette } from '@/theme/palette'

/**
 * The small living things over each Chapter 05 picture, matched to its
 * scene: steam from the pans and the tea, fireflies among the balcony
 * plants, notes from his song. The pictures themselves stay sharp and still. Positions are %
 * of the 16:9 painting (see partnerArt.ts); if a picture is replaced,
 * these need re-measuring.
 */
/** Notes from his song, drifting up through the open sky between their heads (clear of both faces). */
const SONG_NOTES = [
  { x: 55, y: 38, size: 2.6, rise: 16, sway: 1.6, tilt: 10, delay: 0 },
  { x: 49, y: 42, size: 2.2, rise: 14, sway: -1.4, tilt: -8, delay: 2.2, beamed: true },
  { x: 58, y: 31, size: 2.4, rise: 13, sway: -1.2, tilt: 8, delay: 4.1 },
] as const

const SCENES: Record<string, () => ReactNode> = {
  // Day 1: from the pan he's stirring, and from the tea in her hands (curling up beside her, clear of her face).
  'he-cooks': () => (
    <>
      <Steam x={17} y={68} width={6} rise={30} dur={4.6} peak={0.55} />
      <Steam x={64} y={47.5} width={2.6} rise={10} dur={3.8} peak={0.5} />
    </>
  ),
  // Day 2: from the pot she's stirring.
  'she-cooks': () => <Steam x={27} y={73} width={6} rise={30} dur={4.6} peak={0.55} />,
  // The getaway: fireflies among the plants at either end of the balcony, and a wisp from the bowl on the table.
  getaway: () => (
    <>
      <div className="absolute top-[40%] left-0 h-[36%] w-[17%]">
        <Fireflies tone="night" count={5} mobileCount={4} sizeRange={[4, 8]} wander={12} yRange={[5, 90]} seed={0x5e7a} />
      </div>
      <div className="absolute top-[55%] right-0 h-[36%] w-[15%]">
        <Fireflies tone="night" count={5} mobileCount={4} sizeRange={[4, 8]} wander={12} yRange={[5, 90]} seed={0x5e7b} />
      </div>
      <Steam x={48.5} y={88} width={3} rise={10} dur={4} peak={0.45} />
    </>
  ),
  // Melodies & honest talks: from both cups of tea, and notes rising from his song.
  'singing-talks': () => (
    <>
      <Steam x={44.4} y={70.5} width={2.8} rise={12} dur={4.4} peak={0.5} />
      <Steam x={51.7} y={69} width={2.8} rise={12} dur={4.9} peak={0.5} />
      <RisingNotes notes={SONG_NOTES} color={palette.gold[300]} dur={6.4} peak={0.8} />
    </>
  ),
}

/** The live layer for one moment's picture (none for an unknown one). */
export const PartnerScene = memo(function PartnerScene({ id }: { id: string }) {
  const Scene = SCENES[id]
  return Scene ? (
    <SceneLayer>
      <Scene />
    </SceneLayer>
  ) : null
})
