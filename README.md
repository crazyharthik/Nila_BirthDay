# Nila – Her Little Universe

An illustrated birthday storybook for Nila. It is a scroll-driven story in chapters about her life, her memories, her dreams and her birthday.

**Status: Chapter 00 (the opening screen) is built**, on a full-bleed painting (`public/images/nila-landing-bg.png`: a sunset-to-night Kerala sky, palms and foliage). Nila (`public/images/nila-char.png`, a transparent cut-out) stands at the centre as her own layer. The words, the journey strip, the button, the music toggle and the twinkling stars, gold dust, butterflies and paper notes are live layers on top of it, not part of the picture.

**Chapter 01 (Her Life Journey) is built** below it: a cream-to-lavender storybook page where a golden dotted path draws itself as you scroll, through six milestones from her birth to today. Each milestone has its words and an illustration.

**Chapter 02 (Who She Is) is built** after it: her portrait in a peach chudithar, four little illustrations of things she loves floating round her, four storybook cards about who she is, and a closing wish on a gold-edged ribbon.

**Chapter 03 (Her Dreams) is built** after that: three dreams in framed storybook cards (PG and higher studies, becoming a teacher, being financially independent), a golden dotted path that draws itself behind them as you scroll, and closing words on a cream-and-gold ribbon.

**Chapter 04 (Exploring India & Beyond) is built** after that: four postcards (Lakshadweep, Kashmir, Manali, International), each with a live animation over its picture (gulls, falling snow, mountain air, a plane climbing into a golden evening), and a golden dashed flight path with little planes that draws itself between them as you scroll.

**Chapter 05 (A Partner of Equals)** follows: a concert card (Nila and her partner in front of sweeping stage lights), two cooking days side by side, a weekend getaway, an evening of songs and honest talks, seven small cards on how her life partner should be, and closing words on a gold-edged ribbon.

**Chapter 06 (A Letter for the Journey Ahead) closes the story**: a cream envelope sealed with golden wax. Tapping the seal lifts the flap and slides out a letter for her; beneath it, a way back to the start and a way to seal it up again, then one last line before the page fades into the night sky. Chapters are added one at a time.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run lint
```

Dev-only model sheet with the reference illustration and the drawn SVG character in every pose, expression and outfit: `http://localhost:5173/?sheet`.

The site opens behind the unlock gate (below). To work on the story in development, skip it with `http://localhost:5173/?nogate`; production builds don't have this shortcut.

## The unlock gate

The whole site waits behind a full-screen gate (`src/components/layout/UnlockGate.tsx`, wrapped round `<App />` in `src/main.tsx`). The story isn't rendered until the gate opens.

- **Until 11:50 PM IST on January 7, 2027** there is only the title, "For Your Eyes Only", a live countdown (days, hours, minutes, seconds) to **12:00 AM IST on January 8, 2027**, and one line beneath it. The numbers roll into place each second, and butterflies, gold dust and sparkles drift behind.
- **The line under the countdown changes with the time left** (`subtitleFor` and `SUBTITLES`): more than 24 hours, "The countdown has begun…"; from 24 hours down to 1 hour, "Almost there…"; the last hour, "Getting so close…"; the last minute, "Hold on…"; from 12:00 AM on, "It’s time! Enter the password…". Each switch happens on its own, as the countdown reaches it.
- **In the last 10 minutes** four password boxes appear, one per letter. Typing moves from box to box, Backspace and the arrow keys step back and forth, pasting fills them all, and the password is checked as soon as the last box is filled (or with Unlock). Capitals and spaces don't matter. The eye button shows the letters.
- **Wrong password:** the boxes shake, empty, and a soft message asks her to try again.
- **Right password before midnight:** a warm message says so and the countdown carries on; at zero the gate opens by itself.
- **Right password at or after midnight:** the gate fades away and the story begins.
- Once opened, a refresh in the same tab doesn't ask again (`sessionStorage`, key `nila-unlocked`).

The password (`SECRET_PASSWORD`), the opening moment (`UNLOCK_TIME`), how early the boxes appear (`ENTRY_OPENS`) and the gate's words are constants at the top of the file. The password ships in the site's JavaScript and in this public repo, so the gate keeps the surprise, not a secret: anyone who reads the code can find it, and a device's clock can be set forward. With reduced motion nothing moves: no butterflies, rolling numbers, shake or hop.

## Stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS 4 · Motion (`motion/react`) · GSAP + ScrollTrigger (`@gsap/react`) · Lucide · self-hosted fonts (Cinzel for her name, Fraunces, Nunito, Caveat).

## Where things live

```
src/
  content/story.ts        All story text: the opening's words (OPENING), music (MUSIC),
                          chapter list, titles, memory notes
  content/types.ts        Content types (chapter, memory note, transition, journey step)

  character/              The Nila character system (one identity, many variations)
    artwork.ts            Her illustrations: the reference, the opening cut-out
                          (NILA_OPENING) and art per pose/outfit
    NilaFigure.tsx        Use this in chapters: shows the right illustration
                          (falls back to the drawn SVG if an image fails to load)
    NilaCharacterFrame.tsx  Nila standing in a scene: golden aura, breathing float
    identity.ts           Colours (sampled from the reference), poses, expressions, outfits
    Nila.tsx, parts/      The drawn SVG character (dev model sheet; not shown on the site)
    hairGeometry.ts       SVG curly hair, generated once from fixed seeds
    geometry.ts           Procedural drawing helpers (curves, curls, locks)

  chapters/
    opening/              Chapter 00, the opening screen
      OpeningScene.tsx      Layout and layers of the scene (hasEmbeddedCharacter prop)
      landingArt.ts         The background painting: files, sizes, alt text, and
                            whether Nila is already painted into it
      LandingBackground.tsx The painting, its blurred placeholder and slow settle-in
      openingTimeline.ts    When each part appears (one table of delays)
      JourneyStrip.tsx      Past • Present • Future on a glowing dotted path
      BeginButton.tsx       "Let's Begin" (scrolls to #chapter-01, or calls onBegin)
      sceneParallax.ts, ParallaxLayer.tsx  Mouse and scroll depth
    life-journey/         Chapter 01, her life journey
      LifeJourneyTimeline.tsx  The scene: page colours, heading, the timeline
      TimelineMilestone.tsx    One stop: badge, label and words, picture
      TimelinePathSVG.tsx      The winding path, drawn with scroll (GSAP)
      timelinePath.ts          The path's geometry (pure functions)
      MilestoneBadge.tsx       Round icon badges on the path
      MilestoneArt.tsx         Framed picture, or a styled frame if it's missing
      MilestoneScenes.tsx      The live layer over each picture (light, rain, birds, butterflies)
      milestoneArt.ts          Where the pictures live
    profile/              Chapter 02, who she is
      CharacterProfile.tsx     The scene: page colours, heading, then the parts below
      ProfileHero.tsx          Her portrait, and where each vignette floats round her
      ProfileVignette.tsx      One small illustration on a round wash (or a stand-in),
                               with its badge if it has one
      VignetteScenes.tsx       Each one's live layer (steam, notes, sparkles, spotlight)
      TraitCards.tsx           The four storybook cards (tilt and sheen under a mouse)
      TraitIcon.tsx            The cards' little drawings
      ProfileDecor.tsx         The watercolour bloom behind her
      profileArt.ts            Where the small illustrations live
    dreams/               Chapter 03, her dreams
      HerDreamsCareer.tsx      The scene: page colours, heading, cards, path, closing words
      DreamCard.tsx            One dream: framed picture (living scene), medallion, words
      DreamScenes.tsx          The live layer over each picture (window light, chalk dust, steam)
      DreamPath.tsx            The golden path behind the cards, drawn with scroll (motion)
      dreamPath.ts             The path's geometry (pure functions)
      DreamDecor.tsx           Leafy sprigs and floating leaves
      dreamArt.ts              Where the pictures live
    travel/               Chapter 04, exploring India & beyond
      ExploringSection.tsx     The scene: page colours, heading, postcards, path, closing words
      Postcard.tsx             One postcard: ribbon tab, picture (living scene), caption
      PostcardSkies.tsx        The live animation over each picture
      FlightPath.tsx           The dashed flight path and its planes, drawn with scroll
      flightPath.ts            The path's geometry (pure functions)
      TravelDecor.tsx          Compass roses, paper airplanes, the plane silhouette
      travelArt.ts             Where the pictures live
    partner/              Chapter 05, a partner of equals
      PartnerOfEquals.tsx      The scene: page colours, heading, cards, closing words
      PartnerCard.tsx          The glass card and gold frame all four cards share;
                               MomentCard, one framed picture (living scene) with its title
      ConcertCard.tsx          The concert: video (or stage lights), the two of them on
                               top, the sound toggle, play/pause by visibility
      ConcertStage.tsx         The animated stage lights shown until a video is added
      PartnerScenes.tsx        The live layer over each picture (steam, fireflies)
      ValuesGrid.tsx           "How Her Life Partner Should Be": its header and the
                               seven small value cards
      partnerArt.ts            Where the pictures live
    letter/               Chapter 06, the closing letter
      ClosingLetter.tsx        The scene: page colours, heading, envelope, last line
      WaxSealEnvelope.tsx      The envelope (flap, folds, lining), opening and closing,
                               the letter and the two buttons beneath it
      WaxSeal.tsx              The golden wax seal with her initial
    ChapterPlaceholder.tsx  Empty anchor for a chapter not built yet
    ChapterScene.tsx      Chapter id → scene registry

  components/
    story/                Chapter (transitions, parallax), ChapterHeading, MemoryNote,
                          RevealText, PortraitArch, Parallax, ScrollHint;
                          LivingSceneFrame (a framed picture, always sharp and still,
                          with its small live layer, Chapters 01, 03, 04 and 05);
                          sceneEffects (the shared butterfly, bird, rain, snow-breeze,
                          steam, note, sparkle and glow pieces those layers use);
                          useScrollDrawnPath (a path drawn as you scroll,
                          Chapters 03 and 04)
    ambient/              AmbientSky (mood cross-fades), StarfieldSky (CSS/SVG stars,
                          golden glints, cosmic dust; no canvas), FloatingNotes,
                          MusicNotes (gold notes, Chapters 02 and 03),
                          Fireflies (also used as gold dust), Butterfly /
                          FlyingButterfly, Floating
    decor/                Sparkle, Crescent, CrescentMoon, JasmineFlower, Flourish;
                          RibbonCallout (closing words on a ribbon, Chapters 02 to 05)
    layout/               StoryProgress (progress bar + chapter rail), MusicToggle,
                          SkipLink, StoryFooter, UnlockGate (the countdown and
                          password gate in front of the whole site)

  story/                  Which chapter is active (two contexts: state and actions)
  theme/                  palette.ts (mirrors the CSS tokens), moods.ts (sky per chapter)
  lib/gsap.ts             The one place GSAP plugins are registered: import from here
docs/CHARACTER_BIBLE.md   Nila's visual spec, for code and for illustrators
docs/reference/           The full-size reference illustration (defines her look)
                          and the opening screen's design (opening-mockup.png)
public/images/            nila-landing-bg.png (the opening painting, master) and its
                          WebP sizes (720/1080/1512 px plus a tiny blurred placeholder);
                          nila-char.png (Nila for the opening, cut-out master) and its
                          WebP sizes (720/1080/1440 px)
public/images/her_life/   Chapter 01's illustrations: chapter-01-birth.png …
                          chapter-06-college.png (masters) and WebP sizes (480/720/1080 px)
public/images/her_char/   Chapter 02's pictures: nila-profile-chudithar.png (her portrait,
                          WebP 720/1080/1440 px) and mini-momos / mini-music /
                          mini-books / mini-movies.png (WebP 320/480/640 px)
public/images/travel/     Chapter 04's pictures: travel-lakshadweep / travel-kashmir /
                          travel-manali / travel-international.png (16:9 masters,
                          WebP 640/960/1280/1600 px)
public/images/study/      Chapter 03's pictures: dream-pg-studies / dream-teacher /
                          dream-independent.png (16:9 masters, WebP 640/960/1280/1600 px)
public/images/she_he/     Chapter 05's pictures: partner-day1-he-cooks / partner-day2-she-cooks /
                          partner-weekend-getaway / partner-singing-talks.png
                          (16:9 masters) and
                          concert-couple-overlay.png (a transparent cut-out),
                          all with WebP 640/960/1280/1600 px
public/art/nila/          Web-sized illustrations (WebP, 640/960/1280 px)
scripts/webp.py           Makes WebP sizes from a PNG (needs Pillow)
```

## The opening painting

The opening's background is one painted picture, `public/images/nila-landing-bg.png` (1512 × 2688, portrait 9:16). Browsers load WebP copies of it, not the PNG.

- **Phones:** the painting fills the screen from top to bottom and is centred. Very narrow screens lose a little of its left and right edges, never the top or bottom.
- **Tablets and desktops** (any screen wider than 3:5): the painting stays a centred column at full height. The sides show a blurred, stretched copy of it, so nothing is stretched or awkwardly cropped.
- **Text layout:** text is placed and sized in `cqh` (a percentage of the scene's height), so the words stay in the same place on the painting at every size. A soft dark vignette sits behind the lower block to keep the quote readable over her saree.

**To replace the painting,** save the new PNG over the old one, then run:

```bash
python3 scripts/webp.py public/images/nila-landing-bg.png 720 1080 1512 --blur
```

Then update `width`, `height` and `alt` in `src/chapters/opening/landingArt.ts` if they changed. Keep the same 9:16 portrait shape if you can. A different shape still works, but `.landing-painting` in `src/index.css` and `sizes` in `landingArt.ts` assume 1512 × 2688.

**Nila on top of the painting.** The painting has no Nila in it, so `LANDING_ART.hasEmbeddedCharacter` is `false`. Her cut-out, `public/images/nila-char.png` (`NILA_OPENING` in `src/character/artwork.ts`), is layered in front of the palms. It is centred under the title and scaled to fit, so her whole figure stays on screen. It has these effects:

- a soft fade at the bottom into the foliage;
- a warm golden rim glow;
- an aura behind her shoulders;
- a slow breathing float.

To replace her, save the new transparent PNG over `nila-char.png`, then run `python3 scripts/webp.py public/images/nila-char.png 720 1080 1440`. Update `width`/`height` in `NILA_OPENING` if the size changed. If a future background has her painted in, set `hasEmbeddedCharacter` to `true` and no separate figure is drawn.

The painting also contains some butterflies, paper notes and moons of its own. The live butterflies and notes are added on top of them, kept few and away from the text. Change them in `OpeningScene.tsx` and `FloatingNotes.tsx`.

## Chapter 01: her life journey

The words are in `LIFE_JOURNEY` in `src/content/story.ts`, exactly as her family gave them; change them there. Each milestone names its picture (`art.file`) in `public/images/her_life/`:

| Milestone | Picture |
| --- | --- |
| 01 · December 8, 2007 · A Journey Begins | `chapter-01-birth.png` |
| Kannur, Kerala · 1st – 5th Standard | `chapter-02-kannur-school.png` |
| Goa · 6th – 7th Standard | `chapter-03-goa.png` |
| Hyderabad · 8th – 10th Standard | `chapter-04-hyderabad.png` |
| Kannur, Kerala · 11th – 12th Standard | `chapter-05-kannur-12th.png` |
| Present · SAFI Institute · 2nd Year Zoology | `chapter-06-college.png` |

**To replace a picture,** save the new PNG (3:4 portrait) over the old one, then run:

```bash
python3 scripts/webp.py public/images/her_life/chapter-03-goa.png 480 720 1080
```

Each picture's `alt` text in `story.ts` describes what it shows, so update it with the picture. A new PNG shows up even before its WebP copies exist (they are just smaller). If a picture is missing altogether, a styled frame with the milestone's icon stands in for it. In development, that frame also names the file to add.

**How it moves:**

- **The path:** the golden path's tip follows a line 62% of the way down the screen, so it draws itself as you read. Each badge lights up as the tip reaches it.
- **Cards:** words and pictures rise gently into view. Each picture stays sharp and still, with a few small living things from its scene moving over it while it's on screen: a butterfly by the birth-room window, butterflies over the schoolyard grass and through the SAFI lab, gulls far off over the Goa sea, birds over the Charminar at sunset, and monsoon rain on the window behind her desk (`MilestoneScenes.tsx`).
- **Reduced motion:** the whole path is drawn, every badge is lit, and nothing moves.
- **Layout:** on phones the path runs down the left edge and each milestone is one column. From 768 px wide it winds down the middle, and words and pictures alternate sides.

The chapter starts in the colour the opening painting ends on, and tucks a little way up behind it, so no line shows between the two as the opening eases away.

## Chapter 02: who she is

The words are in `PROFILE` in `src/content/story.ts` (the title, "Who She Is", is the chapter's entry in `CHAPTERS`), exactly as given; change them there. The pictures are in `public/images/her_char/`:

| Picture | File | Where it floats |
| --- | --- | --- |
| Nila in a peach chudithar (cut-out) | `nila-profile-chudithar.png` | Centre (registered as `NILA_PROFILE` in `src/character/artwork.ts`) |
| Eating momos | `mini-momos.png` | Her left, middle |
| Listening to music | `mini-music.png` | Her right, middle |
| Hugging her books | `mini-books.png` | Her left, lower |
| Popcorn and a crime or suspense film | `mini-movies.png` | Her right, lower |

All five are transparent cut-outs. **To replace one,** save the new PNG over the old one, then run:

```bash
python3 scripts/webp.py public/images/her_char/nila-profile-chudithar.png 720 1080 1440
python3 scripts/webp.py public/images/her_char/mini-movies.png 320 480 640
```

Positions and sizes are in `PLACEMENT` in `ProfileHero.tsx`. If a small picture is missing, a dashed circle with a matching icon stands in for it.

**Badges.** Each small picture carries a frosted glass pill with a short label: "🥟 Momo Lover", "🎧 Soft Songs on Loop", "📚 Total Paddips" and "🕵️‍♀️ Suspense & Thriller Buff". Change them in the `badge` (`{ text, emoji }`) of each entry in `PROFILE.vignettes`; leave `badge` out for none. From tablets up each pill is one line, centred under its sticker. Phones have no room beside the stickers without covering her portrait, so there each pill sits near the sticker's outer edge, wrapping to two lines if it must; the music's goes above its sticker (the movies sit just below it), and the momos and books stand a little further apart than on larger screens so the momos' pill fits between them (`PLACEMENT` in `ProfileHero.tsx`). The pills move with their stickers, and under a mouse a warm amber spotlight pulses round each (steady, not pulsing, with reduced motion).

**How it moves:**

- **Heading:** the eyebrow, the title and the subtitle rise in one after another.
- **Her portrait:** it breathes gently (up 5 px and back, every 5 s) in a warm golden aura and fades out at the bottom.
- **Vignettes:** each bobs on its own slow loop, drifts against the scroll at its own speed, and lifts and tilts slightly under a mouse. While on screen, steam rises from the momos, notes float up from the headphones (with a soft glow behind her), sparkles bloom round the books, and a soft amber spotlight pulses behind the movie night (`VignetteScenes.tsx`).
- **Cards:** they rise in 0.15 s apart. Under a mouse a card tilts toward the pointer with a soft sheen, and its medallion lifts. Touch screens skip the tilt.
- **Decorations:** music notes, sparkles and butterflies drift at different depths as you scroll.
- **Reduced motion:** everything is shown still.

Chapter 01's page ends in the lavender this chapter starts with, so the two read as one page. For that, Chapter 01 doesn't ease back as you scroll past it (`recede={false}` on `<Chapter>`). This chapter does the same, running on into Chapter 03.

## Chapter 03: her dreams

The words are in `DREAMS` in `src/content/story.ts` (the title, "Her Dreams", is the chapter's entry in `CHAPTERS`), exactly as given; change them there. The pictures are in `public/images/study/`:

| Card | File |
| --- | --- |
| 1. PG & Higher Studies | `dream-pg-studies.png` |
| 2. Becoming a Teacher | `dream-teacher.png` |
| 3. Financially Independent | `dream-independent.png` |

All three are 16:9. **To replace one,** save the new PNG over the old one, then run:

```bash
python3 scripts/webp.py public/images/study/dream-teacher.png 640 960 1280 1600
```

If a picture fails to load, its frame shows the card's icon instead.

**How it moves:**

- **Heading:** the eyebrow, the title and the subtitle rise in one after another.
- **Cards:** each rises into place as it scrolls into view. Its picture stays sharp and still; while it's on screen, a butterfly flutters outside the study and classroom windows and steam rises from the café coffee (`DreamScenes.tsx`).
- **Golden path:** it draws itself as you scroll, its tip held level with a line 62% of the way down the screen, with a small bead of light at the tip. It swings past the right of the first card, behind to the left of the second, and round under the third, where a sparkle lights when it's fully drawn. Its shape is worked out from where the cards actually are (`dreamPath.ts`), so it fits any screen.
- **Decorations:** leafy sprigs sway at the heading's corners; single leaves, music notes and sparkles drift at different depths beside the cards on wide screens.
- **Reduced motion:** the whole path is shown, and nothing moves.

The page starts in the lavender Chapter 02 ends on, and runs on into Chapter 04 (`recede={false}`).

## Chapter 04: exploring India & beyond

The words are in `TRAVEL` in `src/content/story.ts` (the title, "Exploring India & Beyond", is the chapter's entry in `CHAPTERS`), exactly as given; change them there. The pictures are in `public/images/travel/`:

| Postcard | File | Live animation over it |
| --- | --- | --- |
| Lakshadweep | `travel-lakshadweep.png` | Gulls gliding up across the sky, flapping |
| Kashmir | `travel-kashmir.png` | Soft snow drifting down, swaying |
| Manali | `travel-manali.png` | Snow blown at a slant, and streaks of mountain air passing |
| International | `travel-international.png` | A small plane climbing past the window, golden wisps on the horizon |

All four are 16:9. **To replace one,** save the new PNG over the old one, then run:

```bash
python3 scripts/webp.py public/images/travel/travel-kashmir.png 640 960 1280 1600
```

The live animations are placed on these paintings: the gulls fly above her head, the plane climbs below the painted plane and passes behind the window bars (a mask cut where the bars are). A replacement picture may need the positions in `PostcardSkies.tsx` adjusted.

**How it moves:**

- **Postcards:** stacked on phones (upright) and tablets (tilted a degree either way); on desktops they zigzag left and right. Each rises into place as it scrolls into view, and under a mouse it straightens and lifts a little. Its picture stays sharp and still, and its live animation plays over it only while the postcard is on screen.
- **Flight path:** it draws itself as you scroll, the same way as Chapter 03's path, with a small plane at its tip turned along the route. It passes each postcard on its open side (right, left, right, left) and lands with a gold pin under the last. Two tinier planes glide along the part that's drawn.
- **Decorations:** compass roses (some turning very slowly), paper airplanes and sparkles near the corners.
- **Performance:** the live animations move only `transform` and `opacity`, which the browser runs off the main thread.
- **Reduced motion:** the whole path is shown, and nothing moves.

The page starts in the lavender Chapter 03 ends on, and runs on into Chapter 05 (`recede={false}`).

## Chapter 05: a partner of equals

The words are in `PARTNER` in `src/content/story.ts` (the title, "A Partner of Equals", is the chapter's entry in `CHAPTERS`), exactly as given; change them there. The pictures are in `public/images/she_he/`:

| Card | File | Live animation over it |
| --- | --- | --- |
| The Sooraj Santhosh Concert | `concert-couple-overlay.png` (cut-out) | The two of them sway gently in front of the concert; see below |
| Day 1: He Cooks | `partner-day1-he-cooks.png` | Steam from the wok and from her cup |
| Day 2: She Cooks | `partner-day2-she-cooks.png` | Steam from the pot |
| Weekend Getaway | `partner-weekend-getaway.png` | Fireflies among the plants at either end of the balcony, a wisp of steam from the bowl on the table |
| Melodies & Honest Talks | `partner-singing-talks.png` | Steam from both cups of tea, gold notes from his song drifting up through the sky between them |

**The concert video.** No video has been added yet, so the concert card shows animated stage lights (beams sweeping from the rig, crowd lights twinkling, gold notes rising) behind the two of them. To use a real clip, put it at `public/videos/concert.mp4` and set:

```ts
// src/content/story.ts, in PARTNER.concert
video: 'videos/concert.mp4',
```

The clip then plays muted and looped behind the cut-out, only while the card is on screen, and a sound toggle appears in its top-right corner. If the file fails to load, the stage lights come back. Keep it short (10 to 20 seconds) and small (a few MB, H.264, 1280 px wide is plenty).

**To replace a picture,** save the new PNG over the old one, then run:

```bash
python3 scripts/webp.py public/images/she_he/partner-day1-he-cooks.png 640 960 1280 1600
```

The steam and fireflies are placed on these paintings; a replacement may need the positions in `PartnerScenes.tsx` adjusted.

**How Her Life Partner Should Be.** Under the illustrated cards: an eyebrow ("The Kind of Love She Deserves"), the title, a short intro line, then seven small glass cards (`PARTNER.values` in `story.ts`, each with a gold Lucide drawing chosen by its `icon`) arriving one after another, 0.08 s apart. One column on phones, two on tablets, three on desktops; the seventh card, alone on the last row, is centred at the same width as the others. Under a mouse a card lifts 2 px. The title's `#9A6F32` passes WCAG AA because it is large text (24 px and up).

**How it moves:** each card rises into place as it scrolls into view. The pictures stay sharp and still; their live layers play only while they are on screen, and only `transform` and `opacity` are animated. With reduced motion, nothing moves.

The page starts in the lavender Chapter 04 ends on, and runs on into Chapter 06 (`recede={false}`).

## Chapter 06: a letter for the journey ahead

The words are in `LETTER` in `src/content/story.ts` (the title is the chapter's entry in `CHAPTERS`), exactly as given; change them there, including the initial pressed into the seal (`sealInitial`).

**How it works:**

- **Sealed:** a cream envelope with gold fold lines and a golden wax seal, a warm halo breathing out round the seal and a glint passing over it now and then, with gold dust and soft lavender light round the envelope. "✨ Tap to Open Seal" sits under the seal. The seal is a real button (keyboard and screen readers reach it); a tap anywhere on the envelope opens it too.
- **Opening:** the seal lifts away, the flap swings up over the top edge to show its lavender lining, and the letter slides up out of the envelope and settles over it (0.7 s, easing out). Keyboard focus moves to the letter. Room is kept above the envelope for the lifted flap, so nothing on the page jumps.
- **Beneath the letter:** "Replay the Story ↑" scrolls smoothly back to the opening (focus goes there too); "Close Envelope" folds the letter away, swings the flap shut, brings the seal back and scrolls the envelope back into view, with focus on the seal.
- **The last line** sits under the envelope either way, and the page's foot dissolves into the night sky above the footer.
- **Performance:** only `transform` and `opacity` animate. Scroll-linked effects are refreshed after the page grows or shrinks.
- **Reduced motion:** the envelope opens and closes at once, the scrolls jump, and the seal holds still.

## Content rules

- **No invented memories.** Every memory note starts as `placeholder: true` in `content/story.ts`. Replace the text with real words from people who know Nila, then remove the flag. In development, placeholder notes have a dashed outline and a "placeholder" badge so none slip through.
- Her birthday date is `STORY.birthday` (December 8, 2007, as her family gave it).
- This is a birthday storybook about Nila, not a proposal or confession. Keep the tone celebratory and about her. Chapter 05 (A Partner of Equals) shows her with her partner because it was asked for; it is about respect, laughter and sharing, and the partner is never named.

## Background music

Nothing plays by itself. To add a track, put an instrumental file in `public/audio/` (for example `theme.mp3`) and set `MUSIC.src` in `src/content/story.ts`:

```ts
export const MUSIC = { src: `${import.meta.env.BASE_URL}audio/theme.mp3` }
```

The toggle in the top-right corner then appears for everyone. The file is only downloaded when the reader turns music on, and it fades in and out. Until `src` is set, the toggle shows only in development, with a dashed outline, as a silent placeholder.

## Building the next chapter

1. Add the chapter's entry to `CHAPTERS` in `content/story.ts` (e.g. `chapter-07`), then create `src/chapters/<name>/<Name>Scene.tsx` taking `ChapterSceneProps`.
2. Wrap it in `<Chapter chapter={chapter}>`. That gives you the entrance transition, the ease-out exit, active-chapter tracking and parallax for anything inside `<Parallax depth={…}>`. If the new chapter should continue Chapter 06's page, end Chapter 06 in the new chapter's first colour instead of the night sky and give it `recede={false}`, as Chapters 01 to 05 do.
3. Use `<NilaFigure {...chapter.nila} />` for the character, usually inside `<PortraitArch>` with `fill`. Change her pose or outfit in `content/story.ts`, not in the scene. Until art exists for that pose and outfit, the reference illustration is shown (see `docs/CHARACTER_BIBLE.md` for adding art).
4. Register the scene in `chapters/ChapterScene.tsx`.

Transitions (set per chapter in `content/story.ts`): `none`, `fade-rise`, `iris` (a circle opening onto the chapter's sky), `veil` (a mist that dissolves).

## Motion and accessibility conventions

- Content is visible by default. GSAP only hides things once it has taken over, inside `gsap.matchMedia('(prefers-reduced-motion: no-preference)')`.
- `prefers-reduced-motion`: the opening appears all at once with no sequence, and parallax, floating, butterflies, twinkling, fireflies, rising notes, the title's shimmer, the button's pulse and all scroll animations are off. `MotionConfig reducedMotion="user"` covers Motion.
- Mobile first: the opening is designed at 360–430 px and tested at 360×640, 360×780, 390×844, 395×840, 430×932, 768×1024 and 1440×900. It fits one screen at each, with no horizontal overflow. Its spacing scales with the screen height (`cqh`), and on narrow phones the quote also shrinks with the width, so it stays between the palms.
- Every chapter is a `<section>` labelled by its title. The chapter rail is a `<nav>` of real links, with `aria-current`, focus moving to the chapter and smooth scrolling (instant with reduced motion). A skip link comes first.
- Decorative art is `aria-hidden`. Each illustration of Nila carries alt text describing what it actually shows (in `artwork.ts`).
- Performance: illustrations are responsive WebP (`srcset`, about 80–190 KB instead of the 7.6 MB master); only the first screen's picture loads eagerly. No canvas or WebGL: stars, fireflies and paper notes are small elements animating only `opacity` and `transform` (run by the compositor), the opening painting and Nila's cut-out load as WebP (about 50–210 KB each depending on the screen, both preloaded in `index.html`, with a blurred placeholder under 1 KB for the painting), sky cross-fades are opacity-only, and butterflies animate only while on screen.
- Living pictures: every illustration in Chapters 01 to 04 stays sharp and still (it is never scaled or moved), with a few small living things matched to its background over it (butterflies, birds, rain on the glass, snow, steam over a cup), built from `components/story/sceneEffects.tsx`. Nothing hazes or tints the painting. Positions are % of each painting and sizes use `cqw`/`cqh`, so they stay on the right spot at any width; if a picture is replaced, its scene in `MilestoneScenes`, `VignetteScenes`, `DreamScenes` or `PostcardSkies` needs re-measuring. Layers animate only `transform` and `opacity`, mount only while the picture is on screen, and are left out entirely with reduced motion.
- No `scroll-behavior: smooth` in CSS: it breaks ScrollTrigger's measurements.
