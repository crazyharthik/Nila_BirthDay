import type { ComponentType } from 'react'
import { ChapterPlaceholder } from './ChapterPlaceholder'
import { HerDreamsCareer } from './dreams/HerDreamsCareer'
import { LifeJourneyTimeline } from './life-journey/LifeJourneyTimeline'
import { OpeningScene } from './opening/OpeningScene'
import { ClosingLetter } from './letter/ClosingLetter'
import { PartnerOfEquals } from './partner/PartnerOfEquals'
import { CharacterProfile } from './profile/CharacterProfile'
import { ExploringSection } from './travel/ExploringSection'
import type { ChapterSceneProps } from './types'

/**
 * Built scenes, by chapter id. A chapter without an entry here renders
 * as an empty <ChapterPlaceholder> anchor until its scene is written.
 * To build a chapter: create src/chapters/<name>/<Name>Scene.tsx and register it below.
 */
const SCENES: Partial<Record<string, ComponentType<ChapterSceneProps>>> = {
  'chapter-00': OpeningScene,
  'chapter-01': LifeJourneyTimeline,
  'chapter-02-profile': CharacterProfile,
  'chapter-03-dreams': HerDreamsCareer,
  'chapter-04-travel': ExploringSection,
  'chapter-05-partner': PartnerOfEquals,
  'chapter-06-letter': ClosingLetter,
}

export function ChapterScene(props: ChapterSceneProps) {
  const Scene = SCENES[props.chapter.id] ?? ChapterPlaceholder
  return <Scene {...props} />
}
