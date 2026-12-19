import { memo, type ReactNode } from 'react'
import { Flutters, type FlutterSpec, type GullLane, Gulls, Rain, SceneLayer } from '@/components/story/sceneEffects'

/**
 * The small living things over each Chapter 01 picture, matched to its
 * background: butterflies by a window or over the grass, birds in the
 * sky, rain on the glass. The pictures themselves stay sharp and still.
 * Positions are % of the 3:4 painting (see milestoneArt.ts); if a picture
 * is replaced, these need re-measuring.
 */

/** Birth: a butterfly by the sunny window. */
const NURSERY: readonly FlutterSpec[] = [{ flight: { kind: 'loop', cx: 80, cy: 20, rx: 7, ry: 6 }, size: 3, dur: 13, tone: 'gold' }]

/** Kannur school: butterflies over the grass on either side of the path. */
const SCHOOLYARD: readonly FlutterSpec[] = [
  { flight: { kind: 'loop', cx: 16, cy: 64, rx: 9, ry: 5 }, size: 3.4, dur: 14, tone: 'blush' },
  { flight: { kind: 'loop', cx: 85, cy: 76, rx: 8, ry: 5 }, size: 3, dur: 12, tone: 'gold' },
]

/** Goa: gulls gliding far off, above her head. */
const GOA_GULLS: readonly GullLane[] = [
  { from: 9, to: 3, size: 2.8, dur: 24, phase: 0.2, flap: 0.8 },
  { from: 6, to: 2, size: 2.2, dur: 29, phase: 0.62, flap: 0.7 },
  { from: 12, to: 7, size: 2.4, dur: 27, phase: 0.88, flap: 0.75 },
]

/** Hyderabad: birds crossing the sunset sky over the Charminar, like the ones painted there. */
const EVENING_BIRDS: readonly GullLane[] = [
  { from: 8, to: 3, size: 2.6, dur: 26, phase: 0.15, flap: 0.7 },
  { from: 5, to: 1.5, size: 2, dur: 31, phase: 0.55, flap: 0.6 },
  { from: 11, to: 5, size: 2.3, dur: 28, phase: 0.85, flap: 0.65 },
]

/** SAFI, Zoology: a few butterflies fluttering through the lab. */
const LAB: readonly FlutterSpec[] = [
  { flight: { kind: 'cross', from: [-6, 8], to: [106, 4], wave: 2.5 }, size: 3.6, dur: 17, delay: 1, tone: 'gold' },
  { flight: { kind: 'loop', cx: 91, cy: 24, rx: 5, ry: 7 }, size: 3.2, dur: 12, tone: 'lavender' },
  { flight: { kind: 'loop', cx: 13, cy: 56, rx: 8, ry: 6 }, size: 3.4, dur: 14, tone: 'blush' },
]

const SCENES: Record<string, () => ReactNode> = {
  birth: () => <Flutters flights={NURSERY} />,
  'kannur-school': () => <Flutters flights={SCHOOLYARD} />,
  goa: () => (
    <div className="absolute inset-0 opacity-60">
      <Gulls lanes={GOA_GULLS} color="#3a4a5e" stroke={2.2} />
    </div>
  ),
  hyderabad: () => (
    <div className="absolute inset-0 opacity-60">
      <Gulls lanes={EVENING_BIRDS} color="#4b3b36" stroke={2.2} />
    </div>
  ),
  // Kannur, 11th–12th: monsoon rain on the window behind her (the closed pane and the open one).
  'kannur-12th': () => (
    <>
      <Rain area={{ x: 0.5, y: 3, w: 19, h: 52 }} count={18} seed={0x7a1} slant={8} dur={[0.7, 1.1]} length={[7, 13]} opacity={0.5} />
      <Rain area={{ x: 25, y: 9, w: 12, h: 40 }} count={9} seed={0x7a2} slant={8} dur={[0.7, 1.1]} length={[7, 13]} opacity={0.45} />
    </>
  ),
  college: () => <Flutters flights={LAB} />,
}

/** The live layer for one milestone's picture (none for an unknown one). */
export const MilestoneScene = memo(function MilestoneScene({ id }: { id: string }) {
  const Scene = SCENES[id]
  return Scene ? (
    <SceneLayer>
      <Scene />
    </SceneLayer>
  ) : null
})
