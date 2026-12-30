import { motion, useReducedMotion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { FlyingButterfly } from '@/components/ambient/Butterfly'
import { type MusicNoteSpec, MusicNotes } from '@/components/ambient/MusicNotes'
import { Sparkle } from '@/components/decor/Ornaments'
import { Parallax } from '@/components/story/Parallax'
import { type NilaPreset, NILA_PROFILE } from '@/character'
import { NilaCharacterFrame } from '@/character/NilaCharacterFrame'
import { PROFILE } from '@/content/story'
import type { ProfileVignette as Vignette } from '@/content/types'
import { palette } from '@/theme/palette'
import { WatercolorBloom } from './ProfileDecor'
import { ProfileVignette } from './ProfileVignette'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Where each vignette floats round her (phones first, then `md`), which
 * side of her it's on, how far it drifts against the scroll, and its tilt
 * on hover: the momos and,
 * lower, the books on her left; the music and, lower, the movies on her right.
 * On phones the momos and books sit a little further apart, so the momos'
 * badge fits between them. The upper two sit a layer above the lower two,
 * so a badge hanging down past a lower sticker's edge still takes the pointer.
 */
const PLACEMENT: Record<
  Vignette['id'],
  { className: string; drift: number; hoverTilt: string; side: 'left' | 'right'; badgeAboveOnPhones?: boolean }
> = {
  momos: {
    className: 'z-20 left-[1%] top-[27%] w-[29%] md:left-[6%] md:top-[18%] md:w-[11rem] lg:left-[9%] lg:w-[12rem]',
    drift: 26,
    hoverTilt: 'hover:rotate-[-2deg]',
    side: 'left',
  },
  music: {
    className: 'z-20 right-[1%] top-[22%] w-[29%] md:right-[6%] md:top-[13%] md:w-[11rem] lg:right-[9%] lg:w-[12rem]',
    drift: 40,
    hoverTilt: 'hover:rotate-[2deg]',
    side: 'right',
    // On phones the movies sit just below, so its badge goes above, where only notes float.
    badgeAboveOnPhones: true,
  },
  books: {
    className: 'left-[2%] top-[68%] w-[28%] md:left-[13%] md:top-[57%] md:w-[10rem] lg:left-[16%] lg:w-[11rem]',
    drift: 18,
    hoverTilt: 'hover:rotate-[-1.5deg]',
    side: 'left',
  },
  movies: {
    className: 'right-[2%] top-[54%] w-[28%] md:right-[12%] md:top-[52%] md:w-[10rem] lg:right-[15%] lg:w-[11rem]',
    drift: 32,
    hoverTilt: 'hover:rotate-[1.5deg]',
    side: 'right',
  },
}

const VIGNETTE_SIZES = '(min-width: 1024px) 12rem, (min-width: 768px) 11rem, 29vw'

/** Notes drifting up from the music vignette, and a few on her other side. */
const NOTES: MusicNoteSpec[] = [
  { left: '82%', top: '13%', size: 17, r0: -12, r1: -2, sway: '5px', dur: 7.5, delay: 1 },
  { left: '92%', top: '6%', size: 21, beamed: true, r0: 8, r1: 16, sway: '-6px', dur: 9, delay: 3.5 },
  { left: '71%', top: '4%', size: 15, r0: 10, r1: 2, sway: '4px', dur: 8.2, delay: 5, color: palette.gold[400] },
  { left: '6%', top: '14%', size: 18, beamed: true, r0: -8, r1: -16, sway: '5px', dur: 9.6, delay: 2, wide: true },
  { left: '30%', top: '5%', size: 14, r0: -10, r1: 0, sway: '-4px', dur: 8.6, delay: 6, color: palette.gold[400], wide: true },
]

/**
 * Nila at the heart of the chapter: her portrait breathing gently in a
 * warm golden aura, on a watercolour bloom, fading out at the bottom, with
 * three little scenes of the things she loves floating round her.
 */
export function ProfileHero({ preset }: { preset: NilaPreset }) {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'end start'] })

  // mb-6 on phones: room beneath for the lower stickers' badges.
  return (
    <div ref={stage} className="relative isolate mx-auto mb-6 w-full max-w-[26rem] md:mb-0 md:max-w-[54rem]">
      {/* The wash she stands on. */}
      <Parallax depth={0.12} className="absolute inset-x-0 top-[-6%] -z-10 flex justify-center">
        <WatercolorBloom className="w-[118%] max-w-none shrink-0 md:w-[44rem]" />
      </Parallax>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: EASE }}
        className="relative mx-auto w-[min(72vw,18.5rem)] [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] drop-shadow-[0_0_14px_rgb(255_206_150/0.45)] md:w-[23rem] lg:w-[25rem]"
      >
        <NilaCharacterFrame
          preset={preset}
          artwork={NILA_PROFILE}
          sizes="(min-width: 1024px) 25rem, (min-width: 768px) 23rem, min(72vw, 18.5rem)"
          className="w-full"
          auraClassName="top-[12%] left-[22%] h-[44%] w-[66%]"
        />
      </motion.div>

      {PROFILE.vignettes.map((vignette, order) => (
        <ProfileVignette
          key={vignette.id}
          vignette={vignette}
          order={order}
          progress={scrollYProgress}
          sizes={VIGNETTE_SIZES}
          {...PLACEMENT[vignette.id]}
        />
      ))}

      {/* Music on the air, sparkles and a butterfly or two. */}
      <Parallax depth={-0.35} className="pointer-events-none absolute inset-0">
        <MusicNotes notes={NOTES} />
      </Parallax>
      <Parallax depth={0.25} className="pointer-events-none absolute inset-0">
        <Sparkle className="sparkle-twinkle absolute top-[8%] left-[22%] w-4" color={palette.gold[400]} />
        <Sparkle className="sparkle-twinkle absolute top-[3%] right-[24%] w-3 [--delay:-1.2s]" color={palette.gold[500]} />
        <Sparkle className="sparkle-twinkle absolute top-[47%] right-[4%] w-3.5 [--delay:-2.1s] md:right-[8%]" color={palette.gold[400]} />
        <Sparkle className="sparkle-twinkle absolute bottom-[8%] right-[30%] hidden w-3 [--delay:-0.6s] md:block" color={palette.gold[500]} />
      </Parallax>
      <FlyingButterfly tone="gold" drift={26} duration={13} className="absolute top-[2%] left-[10%] w-6 md:left-[24%] md:w-7" />
      <FlyingButterfly tone="lavender" drift={30} duration={15} delay={1.5} className="absolute right-[30%] bottom-[1%] w-6 md:right-[36%] md:w-7" />
    </div>
  )
}
