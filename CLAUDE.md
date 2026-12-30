# NILA – Her Little Universe

A birthday website for Nila, built as an animated, scroll-driven storybook. React 19, Vite, TypeScript, Tailwind 4, motion (`motion/react`), GSAP + ScrollTrigger, lucide-react. `README.md` explains every chapter and where things live; `docs/CHARACTER_BIBLE.md` is Nila's visual spec.

## Where project memory lives

Everything Claude should remember about this project is kept in this file, and only here. Do not save notes, preferences or progress for this project to Claude account memory. When something worth keeping comes up (a new rule, a preference, a decision, a change in status), add it to this file.

## Commands

```bash
npm run dev -- --port 5173 --strictPort   # dev server
npx tsc -b                                 # types
npx eslint .                               # lint (react-refresh rules apply)
npm run build                              # production build
python3 -I scripts/webp.py <png> <widths…>   # WebP copies of a picture (keeps transparency)
```

There is no Prettier config, so don't reformat files with it.

## Ground rules (from the original brief)

1. Not a proposal or romantic confession website. **Exception:** Chapter 05, "A Partner of Equals", shows Nila with her partner because the user asked for it (2026-12-30). Keep it about respect, laughter and sharing, and never name the partner ("a young man" in alt text).
2. Focus on Nila's life, memories, dreams and birthday.
3. **Never invent personal memories, events or facts.** Use only what the user supplies. The facts about her live, in the user's own words, in `src/content/story.ts`. Memory notes stay `placeholder: true` until real words arrive.
4. No generic templates.
5. Reusable React components.
6. Keep performance and accessibility.
7. Don't break code that works.

More from working with the user:

- **Build one chapter at a time,** only when asked. Don't touch other chapters unasked.
- **Never change the user's wording.** All words are in `src/content/story.ts`, exactly as given.
- **Nila's look** comes from the reference illustration (`docs/reference/nila-reference.png`): golden-tan skin, middle part, long wavy-curly black hair, red bindi, gold jhumkas. See the character bible.
- **Don't edit, crop or retouch the supplied art,** including the small sparkle marks in its corners. Leave those alone and don't bring them up.
- **Tone:** warm and celebratory.

## Pictures stay sharp (the user's rule, 2026-12-19)

Never zoom, scale, pan or drift an illustration (no Ken Burns, no scroll scale), and never lay light or haze over it (rays, glows, dust, sheen, bokeh, shadows, glints). Animate only small things that belong in the scene, placed on background areas away from faces: butterflies, birds, rain on glass, snow, steam, notes, sparkles, fireflies.

Why: the user rejected the zoom-and-light version as blurry and asked for clear pictures with "just butterfly background matchable animation". Specs sometimes ask for zoom again. Keep pictures sharp anyway, and tell the user zoom can be turned on if they want it.

## Code conventions

- **Content** is in `src/content/story.ts`, with types in `src/content/types.ts`. Scenes read from it and hold no copy of their own.
- **react-refresh lint:** a `.tsx` file may export only components. Put data maps and helpers in `.ts` files (for example `src/lib/wrapLoop.ts`).
- **Pictures:** `<LivingSceneFrame>` shows a framed picture, untransformed, with a small live layer (`effect`). The layer is mounted only while on screen and never with reduced motion. Shared pieces (Steam, Flutters, Gulls, Rain, Breeze, RisingNotes, Twinkles, Glow, SceneLayer) are in `src/components/story/sceneEffects.tsx`. Positions are % of the painting, and sizes and travel use `cqw`/`cqh`. If a picture is replaced, re-measure its positions.
- **Animation:** animate only `transform` and `opacity` (whole transform strings, so motion runs them off the main thread). With reduced motion nothing moves; CSS animations are listed in the reduced-motion block of `src/index.css`.
- **GSAP:** import from `src/lib/gsap.ts`, the one place plugins are registered.
- **Chapters flow into each other:** a chapter whose page continues into the next uses `<Chapter recede={false}>` and ends in the next chapter's first colour. The last chapter (currently 06) ends with `pb-[18rem]` and a 14rem foot that fades into the night sky.
- **Accessibility:** text meets WCAG AA contrast. If a spec's colour fails, use a slightly deeper shade of it and tell the user. For example, eyebrows use `amber-800` instead of `amber-700/80`. Gold `#9A6F32` is 3.9:1 on these pages, so use it only for large text (24 px and up).
- **Hover styles:** Tailwind's `hover:` only applies on devices with a mouse, and headless Chrome reports none. To test hover, launch Chrome with `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4`.
- **Checks before reporting:** run tsc, eslint and build; look at the page at 1280 px and on phones (390 and 360 px) for sideways overflow and console errors; check that reduced motion leaves no animations running.

## Git

- Commit or push only when the user asks.
- The GitHub repo (crazyharthik/Nila_BirthDay) is **public**: keep private details and secrets out of tracked files.
- Never store a token in the repo, the remote URL or a credentials file. Use one given for a push only for that push.
- `archive/` (old picture sets) is excluded from git.

## Status (2026-12-30)

- Chapters 00 (opening), 01 (Her Life Journey), 02 (Who She Is), 03 (Her Dreams), 04 (Exploring India & Beyond), 05 (A Partner of Equals) and 06 (A Letter for the Journey Ahead, the closing wax-seal letter, `src/chapters/letter/`) are built. The first commit (`eafdd3f`) has Chapters 00–04; Chapters 05 and 06 are not committed yet.
- Chapter 06 (2026-12-30): the letter's words are the user's, in `LETTER` in `story.ts`. Its eyebrow uses `amber-800` instead of the spec's `amber-700/80`, for contrast.
- Added at the user's request (2026-12-30):
  - Chapter 02: the Little Joys card has the user's longer wording, and every sticker carries a short badge. The user asked Claude to write short, catchy words for the momos, music and books ("not foodie"); Claude chose "Momo Lover", "Soft Songs on Loop" and "Total Paddips". The movies badge, "Suspense & Thriller Buff", is the user's wording. On phones the music's badge sits above its sticker, and the momos and books stand further apart (see `PLACEMENT` in `ProfileHero.tsx`). The spec named the movie sticker `mini-crime-suspense.png`; the project's file is `mini-movies.png`.
  - Chapter 05: a "Melodies & Honest Talks" card after the getaway (`PARTNER.evenings`, picture `partner-singing-talks.png`, renamed from the user's Gemini file), and the "How Her Life Partner Should Be" section (eyebrow, title, intro, seven values in `PARTNER.values`) before the closing ribbon. The spec asked for Ken Burns zoom on the new picture; it was left out under the pictures-stay-sharp rule.
- **Unlock gate (2026-12-30, at the user's request, not committed):** `src/components/layout/UnlockGate.tsx` wraps `<App />` in `src/main.tsx`. Before 11:50 PM IST on Jan 7, 2027 the gate shows only the title "For Your Eyes Only" (the user's, replacing "Something Special Is Waiting"), the countdown to `UNLOCK_TIME` (2027-01-08 00:00 IST) and one subtitle line, with butterflies behind. The user asked for the eyebrow and the "password entry opens" note to be removed. The subtitle is the user's five lines in `SUBTITLES`, picked by `subtitleFor(remainingMs)`: more than 24 h (days), 24 h down to 1 h (hours), the last hour (minutes), the last minute (seconds), from 12:00 AM (it's time). Four password boxes (one per letter of `SECRET_PASSWORD`, `'nila'`) appear only in the last 10 minutes (`ENTRY_OPENS`). The other states keep the user's words: wrong password (shake, message) and right-but-early (accepted message, opens at zero). Settings and words are constants at the top of the file. `sessionStorage` key `nila-unlocked`. In development, `/?nogate` skips the gate (not in production builds), so use `http://localhost:5173/?nogate` for testing the story. The gate sits outside App's `MotionConfig`, so it has its own `MotionConfig reducedMotion="user"`. `Flutters` in `sceneEffects.tsx` now also takes a CSS length as `size` (the gate's butterflies use rem).
- **Birthday date to confirm:** the gate counts down to January 8, 2027 (the user's gate spec called it "her birthday"), while `STORY.birthday` (`2007-12-08`) and Chapter 01 say December 8. Ask the user before changing either.
- **Concert video pending:** `public/videos/concert.mp4` doesn't exist. `PARTNER.concert.video` is `null`, so animated stage lights show behind the couple. Set it to `'videos/concert.mp4'` once the file is added.
- `public/images/study/Gemini_Generated_Image_6cb649475c669997.png` is an unused mockup the user left there; leave it alone.
