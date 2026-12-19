import { useStoryState } from '@/story/storyContext'
import { MOODS, type MoodId } from '@/theme/moods'
import { StarfieldSky } from './StarfieldSky'

const MOOD_IDS = Object.keys(MOODS) as MoodId[]

/**
 * The fixed sky behind the whole story. Each chapter's mood is its own
 * gradient layer; switching chapters cross-fades opacity only, which the
 * browser composites cheaply.
 */
export function AmbientSky() {
  const { active } = useStoryState()

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-midnight-900">
      {MOOD_IDS.map((id) => (
        <div
          key={id}
          className="absolute inset-0 transition-opacity duration-[1800ms] ease-story motion-reduce:duration-300"
          style={{ background: MOODS[id].sky, opacity: id === active.mood ? 1 : 0 }}
        />
      ))}
      <div
        className="absolute inset-0 transition-opacity duration-[1800ms] ease-story"
        style={{ opacity: MOODS[active.mood].stars }}
      >
        <StarfieldSky faintCount={90} twinkleCount={24} glintCount={3} seed={0x534b59} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgb(8_8_26/0.55)_100%)]" />
    </div>
  )
}
