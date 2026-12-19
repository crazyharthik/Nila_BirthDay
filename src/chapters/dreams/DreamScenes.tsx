import { memo, type ReactNode } from 'react'
import { Flutters, type FlutterSpec, SceneLayer, Steam } from '@/components/story/sceneEffects'

/**
 * The small living things over each Chapter 03 picture, matched to its
 * background. The pictures themselves stay sharp and still. Positions
 * are % of the 16:9 painting (see dreamArt.ts); if a picture is
 * replaced, these need re-measuring.
 */

/** Studying: a butterfly outside the window, among the plants. */
const STUDY_WINDOW: readonly FlutterSpec[] = [{ flight: { kind: 'loop', cx: 13, cy: 20, rx: 7, ry: 6 }, size: 2.8, dur: 13, tone: 'gold' }]

/** Teaching: a butterfly at the tall classroom window. */
const CLASS_WINDOW: readonly FlutterSpec[] = [{ flight: { kind: 'loop', cx: 25, cy: 24, rx: 6, ry: 7 }, size: 2.6, dur: 14, tone: 'lavender' }]

const SCENES: Record<string, () => ReactNode> = {
  'pg-studies': () => <Flutters flights={STUDY_WINDOW} />,
  teacher: () => <Flutters flights={CLASS_WINDOW} />,
  // At the café: steam curling up from her coffee, thinning out before it reaches her card.
  independent: () => <Steam x={43.5} y={71.5} width={4} rise={14} dur={4.2} peak={0.6} shade="150 128 112" />,
}

/** The live layer for one dream's picture (none for an unknown one). */
export const DreamScene = memo(function DreamScene({ id }: { id: string }) {
  const Scene = SCENES[id]
  return Scene ? (
    <SceneLayer>
      <Scene />
    </SceneLayer>
  ) : null
})
