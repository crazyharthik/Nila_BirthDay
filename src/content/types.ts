import type { NilaPreset } from '@/character'
import type { MoodId } from '@/theme/moods'

/** How a chapter arrives on screen as the reader scrolls into it. */
export type ChapterTransition = 'none' | 'fade-rise' | 'iris' | 'veil'

export interface MemoryNoteContent {
  id: string
  /** The note itself, in her friends' and family's own words. */
  text: string
  /** Optional signature or small caption under the note. */
  caption?: string
  /**
   * True while the text is a stand-in. Placeholder notes are marked
   * in development so none slip into the finished story unnoticed.
   */
  placeholder?: boolean
}

export interface ChapterContent {
  /** URL hash and DOM id, e.g. "chapter-01". */
  id: string
  /** Small label above the title, e.g. "Chapter 01". */
  kicker: string
  title: string
  /** One or two lines that open the chapter. */
  intro?: string
  mood: MoodId
  transition: ChapterTransition
  /** How Nila appears in this chapter, if she does. */
  nila?: NilaPreset
  notes: MemoryNoteContent[]
}

/** Text with an optional decorative emoji, kept apart so screen readers skip it. */
export interface DecoratedText {
  text: string
  emoji?: string
}

export interface JourneyStep {
  id: 'past' | 'present' | 'future'
  label: string
}

/** The small icon on a milestone's badge along the journey path. */
export type MilestoneIcon = 'rattle' | 'bus' | 'train' | 'compass' | 'book' | 'microscope'

/** One part of a milestone's label. Parts are joined with " • ". */
export interface MilestoneLabelPart {
  text: string
  /** Shown in capitals (by CSS, so screen readers still read words, not letters). */
  caps?: boolean
  /** Set when the part is a date: its ISO form, for a <time> element. */
  dateTime?: string
}

/** One stop on her life journey (Chapter 01). Every word comes from her family. */
export interface LifeMilestone {
  id: string
  icon: MilestoneIcon
  /** The label's bold first line, e.g. [Goa, 6th – 7th Standard]. */
  heading: MilestoneLabelPart[]
  /** The label's lighter second line, e.g. "Army Kid’s New Horizon". */
  subheading?: string
  text: string
  art: {
    /** File name in public/images/her_life/, without extension (see src/chapters/life-journey/milestoneArt.ts). */
    file: string
    /** What the picture actually shows. */
    alt: string
  }
}

/** The little drawing on a trait card in Chapter 02. */
export type TraitIcon = 'bookStar' | 'anchorLeaves' | 'momoNote' | 'heartHands'

/** One of the four storybook cards in Chapter 02. Every word comes from the people who know her. */
export interface ProfileTrait {
  id: string
  icon: TraitIcon
  title: string
  /** Shown after the title in a lighter hand, e.g. "(Paddips!)". */
  titleAside?: string
  text: string
}

/** A small illustration floating round her portrait in Chapter 02. */
export interface ProfileVignette {
  id: 'momos' | 'music' | 'books' | 'movies'
  /** File name in public/images/her_char/, without extension (see src/chapters/profile/profileArt.ts). */
  file: string
  /** What the picture actually shows. */
  alt: string
  /** A small glass pill tucked under the sticker, if any. */
  badge?: DecoratedText
}

/** The small drawing in the gold medallion on a dream card in Chapter 03. */
export type DreamIcon = 'graduationCap' | 'presentation' | 'wallet'

/** One of the dreams she is working towards, in Chapter 03. Every word comes from the people who know her. */
export interface DreamMilestone {
  id: string
  /** Shown before the title, e.g. "1." */
  step: number
  title: string
  text: string
  icon: DreamIcon
  art: {
    /** File name in public/images/study/, without extension (see src/chapters/dreams/dreamArt.ts). */
    file: string
    /** What the picture actually shows. */
    alt: string
  }
}

/** The live animation drawn over a postcard's picture in Chapter 04. */
export type PostcardSky = 'seagulls' | 'snow' | 'mountainAir' | 'sunsetFlight'

/** One of the places she dreams of exploring, as a postcard in Chapter 04. Every word comes from the people who know her. */
export interface TravelDestination {
  id: string
  /** The postcard's label, shown in capitals on its ribbon tab. */
  place: string
  caption: string
  sky: PostcardSky
  art: {
    /** File name in public/images/travel/, without extension (see src/chapters/travel/travelArt.ts). */
    file: string
    /** What the picture actually shows. */
    alt: string
  }
}

/** One shared moment in Chapter 05: a titled picture. */
/** One thing that matters to her in a partner (Chapter 05). `icon` picks the small drawing on its card. */
export interface PartnerValue {
  id: string
  icon: 'music' | 'respect' | 'loyalty' | 'maturity' | 'communication' | 'equality' | 'honesty'
  title: string
  text: string
}

export interface PartnerMoment {
  id: string
  title: string
  /** Words beneath the title, if any. */
  text?: string
  art: {
    /** Base name in public/images/she_he/ (no extension). */
    file: string
    alt: string
  }
}
