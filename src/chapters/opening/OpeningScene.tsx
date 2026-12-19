import { motion, useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { NILA_OPENING } from '@/character/artwork'
import { NilaCharacterFrame } from '@/character/NilaCharacterFrame'
import { FlyingButterfly } from '@/components/ambient/Butterfly'
import { Fireflies } from '@/components/ambient/Fireflies'
import { FloatingNotes } from '@/components/ambient/FloatingNotes'
import { StarfieldSky } from '@/components/ambient/StarfieldSky'
import { Chapter } from '@/components/story/Chapter'
import { ScrollHint } from '@/components/story/ScrollHint'
import { OPENING } from '@/content/story'
import { cssVars } from '@/lib/cssVars'
import type { ChapterSceneProps } from '../types'
import { BeginButton } from './BeginButton'
import { JourneyStrip } from './JourneyStrip'
import { LANDING_ART } from './landingArt'
import { LandingBackground } from './LandingBackground'
import { OPENING_CUES, useOpeningReveal } from './openingTimeline'
import { ParallaxLayer } from './ParallaxLayer'
import { SceneParallaxContext, useSceneParallax } from './sceneParallax'

interface OpeningSceneProps extends ChapterSceneProps {
  /** Run instead of scrolling to the next chapter when the reader begins. */
  onBegin?: () => void
  /**
   * True when Nila is painted into the background. False (the current
   * painting has no Nila): her cut-out (public/images/nila-char.png) is
   * layered in, blended and breathing.
   */
  hasEmbeddedCharacter?: boolean
}

const DEFAULT_PRESET = { pose: 'portrait', expression: 'softSmile', outfit: 'kasavu' } as const
const GLINT = 'M12 0C12.8 8 16 11.2 24 12C16 12.8 12.8 16 12 24C11.2 16 8 12.8 0 12C8 11.2 11.2 8 12 0Z'
const BUTTERFLY_GLOW = 'drop-shadow-[0_0_8px_rgb(255_226_160/0.85)]'

/** Golden glints on both sides of her name. Sized in em, so they scale with it. */
const TITLE_SPARKLES = [
  { className: '-left-[0.62em] top-[0.12em] w-[0.3em]', dur: 3.2, delay: 0.3 },
  { className: '-left-[0.32em] top-[0.6em] w-[0.15em]', dur: 4.1, delay: 1.6 },
  { className: '-right-[0.58em] -top-[0.06em] w-[0.32em]', dur: 3.6, delay: 0.9 },
  { className: '-right-[0.3em] top-[0.42em] w-[0.15em]', dur: 4.4, delay: 2.2 },
]

/**
 * Chapter 00: the opening screen. A painted Kerala evening (see
 * landingArt.ts) with live layers on top: twinkling stars and golden dust
 * in the sky, butterflies and paper notes drifting, "Happy Birthday,
 * NILA" above her head, and the quote, journey strip and "Let's Begin"
 * on a soft vignette below.
 *
 * The scene is a size container (`.landing`): positions and type are in
 * cqh, so they stay locked to the painting, which always spans the
 * scene's height. Text sits clear of her head (at ~31% of the height)
 * and of the palms in the lower corners.
 */
export function OpeningScene({
  chapter,
  nextId = 'chapter-01',
  onBegin,
  hasEmbeddedCharacter = LANDING_ART.hasEmbeddedCharacter,
}: OpeningSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const parallax = useSceneParallax(sceneRef)
  const reveal = useOpeningReveal()
  const reduced = useReducedMotion()
  const fade = (cue: keyof typeof OPENING_CUES) => reveal(cue, { y: 0 })

  return (
    <Chapter chapter={chapter}>
      <SceneParallaxContext.Provider value={parallax}>
        <div ref={sceneRef} className="landing relative h-[max(100svh,34rem)] w-full overflow-hidden">
          {/* ── The painting ──────────────────────────────────────── */}
          <LandingBackground art={LANDING_ART} decorative={!hasEmbeddedCharacter} settle={OPENING_CUES.painting} />

          {/* The evening "opens": a dark curtain lifts off the painting. */}
          {!reduced && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-midnight-950"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ delay: OPENING_CUES.sky[0], duration: OPENING_CUES.sky[1], ease: 'easeOut' }}
            />
          )}

          {/* ── Nila as her own layer, for a background without her ── */}
          {!hasEmbeddedCharacter && (
            // Centred under the header. Her picture has clear margins round the
            // figure, so the box may run slightly past a phone's edges (which
            // the scene clips) while the figure itself stays fully on screen.
            <ParallaxLayer pointer={0.6} scroll={0.1} className="absolute inset-x-0 top-[25cqh] flex justify-center">
              <motion.div
                {...reveal('nila', { y: 40 })}
                className="w-[min(108cqw,55cqh)] shrink-0 [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] drop-shadow-[0_0_16px_rgb(255_196_120/0.5)]"
              >
                <NilaCharacterFrame
                  preset={chapter.nila ?? DEFAULT_PRESET}
                  artwork={NILA_OPENING}
                  priority
                  sizes="min(108vw, 55vh)"
                  className="w-full"
                  auraClassName="top-[12%] left-[22%] h-[44%] w-[66%]"
                />
              </motion.div>
            </ParallaxLayer>
          )}

          {/* Soft dark vignette behind the lower words, so they stay crisp. */}
          {/* (Its width is capped on the element: browsers reject min() inside a gradient's size.) */}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-1/2 h-[44cqh] w-[min(100%,48rem)] -translate-x-1/2 bg-[radial-gradient(ellipse_72%_56%_at_50%_55%,rgb(22_12_34/0.74),rgb(22_12_34/0.52)_45%,rgb(22_12_34/0)_100%)]"
          />

          {/* ── Live ambience over the painting ───────────────────── */}
          <div aria-hidden className="pointer-events-none absolute inset-0 z-[5]">
            <motion.div className="absolute inset-0" {...fade('stars')}>
              <ParallaxLayer pointer={0.3} scroll={0.4} className="absolute -inset-6">
                <StarfieldSky faintCount={24} twinkleCount={22} glintCount={5} horizon={0.3} seed={0x4e494c} />
              </ParallaxLayer>
              <ParallaxLayer pointer={0.6} scroll={0.3} className="absolute inset-0">
                <Fireflies count={18} mobileCount={11} yRange={[3, 26]} sizeRange={[3, 6]} wander={22} seed={0x6744} />
              </ParallaxLayer>
            </motion.div>

            {/* Notes and butterflies keep to the painting's column on wide screens. */}
            <div className="absolute inset-y-0 left-1/2 w-[min(100%,56.25cqh)] -translate-x-1/2">
              <motion.div className="absolute inset-0" {...fade('notes')}>
                <ParallaxLayer pointer={1.1} scroll={-0.45} className="absolute inset-0">
                  <FloatingNotes />
                </ParallaxLayer>
              </motion.div>
              <motion.div className="absolute inset-0" {...reveal('butterflies', { y: 10, scale: 0.8 })}>
                <ParallaxLayer pointer={1.7} scroll={-0.3} className="absolute inset-0">
                  <FlyingButterfly tone="gold" drift={16} duration={14} className={`absolute top-[23%] left-[9%] w-8 ${BUTTERFLY_GLOW}`} />
                  <FlyingButterfly tone="gold" drift={14} duration={17} delay={1.2} flapDelay={0.25} className={`absolute top-[28%] right-[13%] w-7 ${BUTTERFLY_GLOW}`} />
                  <FlyingButterfly tone="gold" drift={12} duration={15} delay={0.5} flapDelay={0.4} className={`absolute top-[57%] left-[17%] hidden w-6 sm:block ${BUTTERFLY_GLOW}`} />
                </ParallaxLayer>
              </motion.div>
            </div>
          </div>

          {/* ── Header, in the sky above her head ─────────────────── */}
          <header className="absolute inset-x-0 top-[10.5cqh] z-10 flex flex-col items-center px-5 text-center">
            <h1 id={`${chapter.id}-title`} className="flex flex-col items-center">
              <motion.span
                {...reveal('eyebrow', { y: 10 })}
                className="pl-[0.42em] text-[clamp(0.66rem,1.45cqh,0.95rem)] font-semibold tracking-[0.42em] text-gold-300 uppercase [text-shadow:0_0_12px_rgb(241_215_156/0.45),0_1px_6px_rgb(10_8_30/0.8)]"
              >
                {OPENING.eyebrow.text}
                <span aria-hidden className="tracking-normal">
                  {' '}
                  {OPENING.eyebrow.emoji}
                </span>
              </motion.span>
              <span className="sr-only">, </span>
              <motion.span
                {...reveal('title', { y: 20 })}
                className="relative mt-[0.6cqh] pl-[0.08em] font-title text-[clamp(2.9rem,7.8cqh,6.6rem)] leading-[1] font-semibold tracking-[0.08em] uppercase drop-shadow-[0_0_22px_rgb(241_215_156/0.5)]"
              >
                <span className="gold-text gold-sweep">{OPENING.name}</span>
                {TITLE_SPARKLES.map((s, i) => (
                  <svg
                    key={i}
                    aria-hidden
                    viewBox="0 0 24 24"
                    className={`sparkle-twinkle absolute ${s.className}`}
                    style={cssVars({ '--dur': `${s.dur}s`, '--delay': `${s.delay}s` })}
                  >
                    <path d={GLINT} fill="#f6dca0" />
                  </svg>
                ))}
              </motion.span>
            </h1>
            <motion.p
              {...reveal('subtitle', { y: 14 })}
              className="mt-[0.4cqh] font-display text-[clamp(1.05rem,2.6cqh,2.1rem)] leading-tight text-[#f6e3bf] italic [text-shadow:0_0_14px_rgb(241_215_156/0.35),0_1px_8px_rgb(10_8_30/0.7)]"
            >
              {OPENING.subtitle}
            </motion.p>
          </header>

          {/* ── Words over the vignette ───────────────────────────── */}
          <div className="absolute inset-x-0 bottom-[1.6cqh] z-10 flex flex-col items-center px-4 text-center">
            <motion.p
              {...reveal('quote', { y: 14 })}
              className="max-w-[30rem] text-[clamp(0.78rem,min(1.72cqh,3.45vw),1.15rem)] leading-[1.5] font-semibold text-cream-50 [text-shadow:0_1px_2px_rgb(20_12_32/0.9),0_1px_12px_rgb(20_12_32/0.9)]"
            >
              {OPENING.quote.map((line, i) => (
                <span key={i} className="block text-balance">
                  {line}{' '}
                </span>
              ))}
            </motion.p>

            <motion.div {...reveal('journey', { y: 12 })} className="mt-[2.1cqh] w-full text-[clamp(0.74rem,1.6cqh,1rem)]">
              <JourneyStrip steps={OPENING.journey} />
            </motion.div>

            <motion.div {...reveal('cta', { y: 12, scale: 0.96 })} className="mt-[2cqh]">
              <BeginButton label={OPENING.cta} targetId={nextId} onBegin={onBegin} />
            </motion.div>

            <motion.div {...reveal('hint', { y: -6 })} className="mt-[1.3cqh]">
              <ScrollHint label={OPENING.scrollHint} />
            </motion.div>
          </div>
        </div>
      </SceneParallaxContext.Provider>
    </Chapter>
  )
}
