/**
 * The story's words. Everything a reader sees as text lives here, so
 * the storybook can be written and edited without touching components.
 *
 * RULE: no invented memories. Real memories come from the people who
 * know Nila; anything marked `placeholder: true` is a stand-in.
 */
import type { ChapterContent, DecoratedText, DreamMilestone, JourneyStep, LifeMilestone, PartnerMoment, PartnerValue, ProfileTrait, ProfileVignette, TravelDestination } from './types'

export const STORY = {
  title: 'Nila',
  subtitle: 'Her Little Universe',
  /** Her birthday as an ISO date (YYYY-MM-DD), as her family gave it. */
  birthday: '2007-12-08' as string | null,
} as const

/** Chapter 00: the opening screen. */
export const OPENING = {
  eyebrow: { text: 'Happy Birthday', emoji: '✨' } satisfies DecoratedText,
  /** Shown in capitals by CSS; kept in normal case so screen readers say her name, not letters. */
  name: 'Nila',
  subtitle: 'Her Little Universe',
  /** One entry per line, as it should break on screen. */
  quote: [
    'Every life is a quiet constellation of moments—',
    'where we began, who we are becoming,',
    'and all the light still waiting ahead.',
  ],
  journey: [
    { id: 'past', label: 'Past' },
    { id: 'present', label: 'Present' },
    { id: 'future', label: 'Future' },
  ] satisfies JourneyStep[],
  cta: { text: "Let's Begin", emoji: '✨' } satisfies DecoratedText,
  scrollHint: 'Scroll gently to explore',
} as const

/**
 * Background music. Nothing ever autoplays: the reader turns it on with
 * the toggle in the top-right corner. To add a track, put an instrumental
 * file in public/audio/ and set, for example:
 *   src: `${import.meta.env.BASE_URL}audio/theme.mp3`
 * While `src` is empty, the toggle only shows in development, marked as a placeholder.
 */
export const MUSIC = {
  src: null as string | null,
}

/**
 * Chapters in reading order. A chapter whose scene isn't built yet
 * renders as an empty anchor (see src/chapters/ChapterScene.tsx).
 */
export const CHAPTERS: ChapterContent[] = [
  {
    id: 'chapter-00',
    kicker: 'Chapter 00',
    title: 'Happy Birthday, Nila',
    mood: 'nightfall',
    transition: 'none',
    nila: { pose: 'portrait', expression: 'softSmile', outfit: 'kasavu', accessories: { earrings: true } },
    notes: [],
  },
  {
    id: 'chapter-01',
    kicker: 'Chapter 01',
    title: 'Her Life Journey',
    // The fixed sky only shows through the opening as it eases away above
    // this chapter: a deep night sky there.
    mood: 'midnight',
    transition: 'none',
    notes: [],
  },
  {
    id: 'chapter-02-profile',
    kicker: 'Chapter 02',
    title: 'Who She Is',
    // Its page flows straight into Chapter 03's, so the sky stays hidden here.
    mood: 'midnight',
    transition: 'none',
    nila: { pose: 'portrait', expression: 'softSmile', outfit: 'lavenderKurti', accessories: { earrings: true } },
    notes: [],
  },
  {
    id: 'chapter-03-dreams',
    kicker: 'Chapter 03',
    title: 'Her Dreams',
    // Its page flows straight into Chapter 04's, so the sky stays hidden here.
    mood: 'midnight',
    transition: 'none',
    notes: [],
  },
  {
    id: 'chapter-04-travel',
    kicker: 'Chapter 04',
    title: 'Exploring India & Beyond',
    // Its page flows straight into Chapter 05's, so the sky stays hidden here.
    mood: 'midnight',
    transition: 'none',
    notes: [],
  },
  {
    id: 'chapter-05-partner',
    kicker: 'Chapter 05',
    title: 'A Partner of Equals',
    // Its page flows straight into Chapter 06's, so the sky stays hidden here.
    mood: 'midnight',
    transition: 'none',
    notes: [],
  },
  {
    id: 'chapter-06-letter',
    kicker: 'Chapter 06',
    title: 'A Letter for the Journey Ahead',
    // The sky shows where the page dissolves at its foot, and under the footer.
    mood: 'midnight',
    transition: 'none',
    notes: [],
  },
]

/**
 * Chapter 01: her life journey, as her family told it. Keep the words
 * exactly as given; nothing here may be invented or embellished.
 * Pictures live in public/images/her_life/ (see milestoneArt.ts).
 */
export const LIFE_JOURNEY: LifeMilestone[] = [
  {
    id: 'birth',
    icon: 'rattle',
    heading: [{ text: '01' }, { text: 'December 8, 2007', dateTime: '2007-12-08' }, { text: 'A Journey Begins' }],
    text: 'Blessed with a father’s courage in uniform and a mother’s gentle teaching wisdom.',
    art: {
      file: 'chapter-01-birth',
      alt: 'Illustration: in a sunlit Kerala home, Appa in his Army uniform smiles down at baby Nila, wrapped in white in Amma’s arms. Amma wears a cream-and-gold saree; a wooden cradle and a brass lamp stand beside them.',
    },
  },
  {
    id: 'kannur-school',
    icon: 'bus',
    heading: [{ text: 'Kannur, Kerala', caps: true }],
    subheading: '1st – 5th Standard',
    text: 'First school days among green coconut groves & coastal rain.',
    art: {
      file: 'chapter-02-kannur-school',
      alt: 'Illustration: little Nila in a navy school pinafore, with a red hair bow and a backpack, holding a book and smiling on a path through coconut palms to her school.',
    },
  },
  {
    id: 'goa',
    icon: 'train',
    heading: [{ text: 'Goa', caps: true }, { text: '6th – 7th Standard' }],
    subheading: 'Army Kid’s New Horizon',
    text: 'Moving with Appa’s Army posting. Adapting with a brave smile, making new friends, and topping her class by the sunny coast!',
    art: {
      file: 'chapter-03-goa',
      alt: 'Illustration: Nila in her school uniform with a blue backpack and ID card, holding an Academic Excellence certificate, with the beach, sailboats and colourful houses of Goa behind her.',
    },
  },
  {
    id: 'hyderabad',
    icon: 'compass',
    heading: [{ text: 'Hyderabad', caps: true }],
    subheading: '8th – 10th Standard',
    text: 'Another move, another chapter. Top of her class, learning, and thriving under city lights.',
    art: {
      file: 'chapter-04-hyderabad',
      alt: 'Illustration: Nila in her navy school pinafore and ID card, holding books and a certificate, in front of Hyderabad’s Charminar at sunset.',
    },
  },
  {
    id: 'kannur-12th',
    icon: 'book',
    heading: [{ text: 'Kannur, Kerala', caps: true }],
    subheading: '11th – 12th Standard',
    text: 'Back to her roots in Kannur. Inspired by Mom, she decides her heart’s dream after 12th: to become a Teacher.',
    art: {
      file: 'chapter-05-kannur-12th',
      alt: 'Illustration: Nila in a white churidar with a navy dupatta, writing in a notebook at her desk by an open window, rain falling on the coconut palms outside and a chalkboard behind her.',
    },
  },
  {
    id: 'college',
    icon: 'microscope',
    heading: [{ text: 'Present', caps: true }, { text: 'SAFI Institute', caps: true }],
    subheading: '2nd Year Zoology',
    text: 'Her true passion — loving Zoology above all other subjects. Learning nature’s wonders, step by step towards her dream of becoming a Teacher.',
    art: {
      file: 'chapter-06-college',
      alt: 'Illustration: Nila in a peach chudithar, holding a Biological Notebook, in a college lab with a microscope, plants and butterfly drawings, butterflies fluttering by the window.',
    },
  },
]

/**
 * Chapter 02: who she is, in the words of the people who know her. Keep
 * the words exactly as given; nothing here may be invented or embellished.
 * Pictures live in public/images/her_char/ (see src/chapters/profile/profileArt.ts).
 */
export const PROFILE = {
  /** Shown in capitals by CSS, so screen readers say words, not letters. */
  eyebrow: `${STORY.title} – ${STORY.subtitle}`,
  subtitle: 'The Girl Behind the Smile',
  vignettes: [
    {
      id: 'momos',
      file: 'mini-momos',
      alt: 'Illustration: Nila laughing as she lifts a steamed momo with chopsticks from a bamboo steamer, a bowl of red chutney beside it.',
      badge: { text: 'Momo Lover', emoji: '🥟' },
    },
    {
      id: 'music',
      file: 'mini-music',
      alt: 'Illustration: Nila, eyes closed and smiling softly, holding over-ear headphones to her ears as golden music notes float around her.',
      badge: { text: 'Soft Songs on Loop', emoji: '🎧' },
    },
    {
      id: 'books',
      file: 'mini-books',
      alt: 'Illustration: Nila laughing as she hugs a stack of books, with glowing gold stars all around her.',
      badge: { text: 'Total Paddips', emoji: '📚' },
    },
    {
      id: 'movies',
      file: 'mini-movies',
      // She loves crime investigation and suspense movies (from her family).
      alt: 'Illustration: Nila sitting cross-legged against a cushion with a bowl of popcorn, wide-eyed at a film, with a magnifying glass, a detective’s silhouette, a question mark, a clapperboard and a film reel floating around her. She loves crime investigation and suspense movies.',
      badge: { text: 'Suspense & Thriller Buff', emoji: '🕵️‍♀️' },
    },
  ] satisfies ProfileVignette[],
  traits: [
    {
      id: 'topper',
      icon: 'bookStar',
      title: 'Brilliant Topper',
      titleAside: '(Paddips!)',
      text: 'A clever, hardworking topper girl—a total paddips at heart.',
    },
    {
      id: 'grounded',
      icon: 'anchorLeaves',
      title: 'Mature & Grounded',
      text: 'Knows what she wants & sets healthy boundaries.',
    },
    {
      id: 'little-joys',
      icon: 'momoNote',
      title: 'Little Joys',
      text: 'Loves North Indian food, paneer momos, soft music, and getting hooked on gripping crime investigation & suspense thriller movies.',
    },
    {
      id: 'quiet-strength',
      icon: 'heartHands',
      title: 'Quiet Strength',
      text: 'A good listener with a kind heart—takes her time to trust, and values honesty above all.',
    },
  ] satisfies ProfileTrait[],
  callout: 'Your heart deserves patience, honesty, and people who make you feel safe.',
} as const

/**
 * Chapter 03: her dreams, the future she is building, in the words of
 * the people who know her. Keep the words exactly as given; nothing here
 * may be invented or embellished. Pictures live in public/images/study/
 * (see src/chapters/dreams/dreamArt.ts).
 */
export const DREAMS = {
  /** Shown in capitals by CSS, so screen readers say words, not letters. */
  eyebrow: { text: `${STORY.title} – ${STORY.subtitle}`, emoji: '✨' } satisfies DecoratedText,
  subtitle: { text: 'The Future She Is Building', emoji: '✨' } satisfies DecoratedText,
  milestones: [
    {
      id: 'pg-studies',
      step: 1,
      title: 'PG & Higher Studies',
      text: 'Chasing higher knowledge and diving deep into the wonders of Zoology.',
      icon: 'graduationCap',
      art: {
        file: 'dream-pg-studies',
        alt: 'Illustration: Nila in a pale blue kurta and a white dupatta, smiling as she writes notes at a desk by a sunny window, with open books, a laptop showing drawings of cells, a bookshelf, potted plants and a cup of coffee.',
      },
    },
    {
      id: 'teacher',
      step: 2,
      title: 'Becoming a Teacher',
      text: 'Standing in front of her own classroom, inspiring young minds with patience and passion.',
      icon: 'presentation',
      art: {
        file: 'dream-teacher',
        alt: 'Illustration: Nila in a sage-green saree, holding an open book and smiling as she teaches a class of schoolchildren, one with a hand raised, in front of a green chalkboard with drawings of a tree, the sun, a butterfly and a graph.',
      },
    },
    {
      id: 'independent',
      step: 3,
      title: 'Financially Independent',
      text: 'Standing on her own feet, earning her living, and embracing self-reliant freedom.',
      icon: 'wallet',
      art: {
        file: 'dream-independent',
        alt: 'Illustration: Nila in a lilac kurta and a white dupatta, smiling with shopping bags on her arm and her wallet in hand as she pays by card at the counter of a cosy café, a cup of coffee and fresh pastries beside her.',
      },
    },
  ] satisfies DreamMilestone[],
  callout: 'Building her future, step by step, with courage and purpose.',
} as const

/**
 * Chapter 04: the places she dreams of exploring, as postcards. Keep the
 * words exactly as given; nothing here may be invented or embellished.
 * Pictures live in public/images/travel/ (see src/chapters/travel/travelArt.ts).
 */
export const TRAVEL = {
  /** Shown in capitals by CSS, so screen readers say words, not letters. The emoji frames it on both sides. */
  eyebrow: { text: `${STORY.title} – ${STORY.subtitle}`, emoji: '✨' } satisfies DecoratedText,
  destinations: [
    {
      id: 'lakshadweep',
      place: 'Lakshadweep',
      caption: 'Turquoise waves, salty breeze, and peaceful island skies.',
      sky: 'seagulls',
      art: {
        file: 'travel-lakshadweep',
        alt: 'Illustration: Nila on a white sand beach in a white floral kurta and a sea-green dupatta, smiling and holding up a conch shell, sunglasses in her other hand, with turquoise water, a small wooden boat, a distant island and coconut palms behind her.',
      },
    },
    {
      id: 'kashmir',
      place: 'Kashmir',
      caption: 'Snow-kissed peaks, quiet shikara rides, and poetry in every view.',
      sky: 'snow',
      art: {
        file: 'travel-kashmir',
        alt: 'Illustration: Nila on a wooden jetty by a lake in a maroon kurta and a cream shawl, smiling, as a boatman rows a canopied shikara past houseboats, with snow-capped mountains and misty pine forests beyond.',
      },
    },
    {
      id: 'manali',
      place: 'Manali',
      caption: 'Crisp mountain air, tall pines, and moments that make you breathe deeper.',
      sky: 'mountainAir',
      art: {
        file: 'travel-manali',
        alt: 'Illustration: Nila in a lilac cable-knit sweater leaning on the railing of a wooden balcony, eyes closed and smiling, above a valley of tall pines, mist and wooden houses, with snowy peaks in the distance.',
      },
    },
    {
      id: 'international',
      place: 'International',
      caption: 'A passport full of dreams, ready for new skies across the world.',
      sky: 'sunsetFlight',
      art: {
        file: 'travel-international',
        alt: 'Illustration: Nila at an airport window at sunset in a denim jacket, a camera round her neck and a backpack on, smiling as she holds up her passport and boarding pass, with planes on the runway, one taking off, and a city skyline beyond.',
      },
    },
  ] satisfies TravelDestination[],
  /** Framed by the emoji on both sides. */
  callout: { text: 'Ready for every new horizon, every path, and every dream.', emoji: '✨' } satisfies DecoratedText,
} as const

/**
 * Chapter 05: a partner of equals, in the words given. Keep the words
 * exactly as given; nothing here may be invented or embellished.
 * Pictures live in public/images/she_he/ (see src/chapters/partner/partnerArt.ts).
 */
export const PARTNER = {
  /** Shown in capitals by CSS, so screen readers say words, not letters. */
  eyebrow: { text: `${STORY.title} – ${STORY.subtitle}`, emoji: '✨' } satisfies DecoratedText,
  subtitle: 'Respect, laughter, and sharing every little moment.',
  concert: {
    title: 'The Sooraj Santhosh Concert',
    text: 'Lost in the magic of live music under warm stage lights—and beside her, someone who simply loves watching her smile.',
    /**
     * The concert video, as a path under public/ (e.g. 'videos/concert.mp4'),
     * or null. Until one is added, an animated stage-light scene plays
     * behind the two of them instead.
     */
    video: null as string | null,
    overlay: {
      file: 'concert-couple-overlay',
      alt: 'Illustration: Nila, in a peach kurta, and a young man in an olive shirt, seen from behind, holding hands and smiling at each other.',
    },
  },
  days: [
    {
      id: 'he-cooks',
      title: 'Day 1: He Cooks',
      art: {
        file: 'partner-day1-he-cooks',
        alt: 'Illustration: a young man in a dark apron smiling as he stirs a pan on the stove, while Nila, in a pink kurta, sits at the kitchen counter with a cup of tea, smiling back, in a warm kitchen with plants at the window.',
      },
    },
    {
      id: 'she-cooks',
      title: 'Day 2: She Cooks',
      art: {
        file: 'partner-day2-she-cooks',
        alt: 'Illustration: Nila, in a pink kurta and a flowered apron, smiling as she stirs a steaming pot on the stove, while the young man beside her chops carrots and tomatoes, in a warm kitchen at dusk.',
      },
    },
  ] satisfies PartnerMoment[],
  getaway: {
    id: 'getaway',
    title: 'Weekend Getaway',
    art: {
      file: 'partner-weekend-getaway',
      alt: 'Illustration: Nila, in a yellow kurta and cream dupatta, and the young man, in an olive shirt, laughing together over dinner at a candlelit table on a wooden balcony strung with lights, with green hills and a golden sunset behind them.',
    },
  } satisfies PartnerMoment,
  /** Evenings of songs and tea, under the getaway card. */
  evenings: {
    id: 'singing-talks',
    title: 'Melodies & Honest Talks',
    text: 'Evenings filled with his soft songs, warm tea, and open, honest conversations—where both feel truly heard, respected, and safe.',
    art: {
      file: 'partner-singing-talks',
      alt: 'Illustration: on a balcony strung with fairy lights at dusk, the young man, in a sage-green shirt, sings and plays an acoustic guitar while Nila, in a pink kurta, rests her chin on her hand and smiles as she listens. Two cups of tea, a plate of biscuits and a notebook sit on the table between them, and music notes drift across the evening sky.',
    },
  } satisfies PartnerMoment,
  /** How her life partner should be, under the illustrated cards. `icon` names the small drawing on each card. */
  values: {
    eyebrow: 'The Kind of Love She Deserves',
    heading: 'How Her Life Partner Should Be',
    intro: 'Not perfection—just a genuine soul who walks beside her as an equal.',
    items: [
      { id: 'sings', icon: 'music', title: 'Sings from the Heart', text: 'Someone who sings well and fills quiet evenings with warmth and music.' },
      { id: 'respect', icon: 'respect', title: 'Deep Respect', text: 'Respects her dreams, boundaries, and individuality in every room.' },
      { id: 'loyalty', icon: 'loyalty', title: 'Unwavering Loyalty', text: 'Loyal, trustworthy, and steady through every high and low.' },
      { id: 'maturity', icon: 'maturity', title: 'Mature & Calm', text: 'Mature enough to handle tough situations with patience, grace, and understanding.' },
      { id: 'communication', icon: 'communication', title: 'Open Communication', text: 'Always open to talk things through honestly—never silent, never dismissive.' },
      {
        id: 'equality',
        icon: 'equality',
        title: 'True Equality at Home',
        text: 'Divides every responsibility and household chore equally. Home is a team effort, never just a woman’s job.',
      },
      { id: 'honesty', icon: 'honesty', title: 'Honest Above All', text: 'Completely genuine, transparent, and honest in every word and promise.' },
    ] satisfies PartnerValue[],
  },
  /** Framed by the emoji on both sides. */
  callout: {
    text: 'Here is to every dream you chase, every place you see, and a love built on equality, patience, and respect.',
    emoji: '✨',
  } satisfies DecoratedText,
} as const

/** Chapter 06: the closing letter, sealed in an envelope until she opens it. Words exactly as given. */
export const LETTER = {
  /** Framed by the emoji on both sides. */
  eyebrow: { text: 'One Last Chapter', emoji: '✨' } satisfies DecoratedText,
  subtitle: 'A quiet note waiting just for you. Tap the golden wax seal to open.',
  /** The initial pressed into the wax. */
  sealInitial: 'N',
  sealLabel: { text: 'Tap to Open Seal', emoji: '✨' } satisfies DecoratedText,
  greeting: 'Dear Nila,',
  paragraphs: [
    'May all your wishes come true — every single one you carry quietly in your heart. May you graduate with pride, step into your own classroom and inspire young minds, stand strong on your own two feet, and collect memories from Lakshadweep to Kashmir, Manali, and far beyond.',
    'May your days always be filled with warm paneer momos, soft music, thrilling suspense movies, and genuine laughter. And whenever love walks into your life, may it be someone who sings from the heart, respects your dreams, stays fiercely loyal, talks openly with honesty, and shares every responsibility with you as a true equal.',
    'Always keep shining, stay grounded, and never settle for less than the peace and respect you deserve.',
  ],
  signOff: ['With warmth & endless good wishes,', '— Always cheering for you ✨'],
  replay: 'Replay the Story',
  close: 'Close Envelope',
  closingLine: '“To every dream you’re building, and the peaceful journey ahead.”',
} as const
