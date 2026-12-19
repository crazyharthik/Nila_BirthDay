import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MUSIC } from '@/content/story'
import { cn } from '@/lib/cn'
import { cssVars } from '@/lib/cssVars'

const TARGET_VOLUME = 0.55
const FADE_MS = 1200

/** Eases the audio's volume to `to`, then calls `done`. Returns a cancel function. */
function fadeVolume(audio: HTMLAudioElement, to: number, done?: () => void) {
  const from = audio.volume
  const start = performance.now()
  let frame = 0
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / FADE_MS)
    audio.volume = from + (to - from) * t * (2 - t)
    if (t < 1) frame = requestAnimationFrame(step)
    else done?.()
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}

/**
 * A small floating music switch in the top-right corner. Music never
 * starts by itself: the file is fetched only when the reader first
 * turns it on, then fades in and out gently.
 *
 * Set MUSIC.src in src/content/story.ts to enable it. Until then the
 * toggle shows in development only, as a silent placeholder.
 */
export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const cancelFade = useRef<(() => void) | null>(null)
  const [playing, setPlaying] = useState(false)
  const src = MUSIC.src
  const placeholder = !src

  // Stop and release the audio when the toggle goes away.
  useEffect(
    () => () => {
      cancelFade.current?.()
      audioRef.current?.pause()
      audioRef.current = null
    },
    [],
  )

  const toggle = useCallback(() => {
    if (!src) {
      setPlaying((p) => !p)
      return
    }
    cancelFade.current?.()
    if (!audioRef.current) {
      audioRef.current = Object.assign(new Audio(src), { loop: true, preload: 'none', volume: 0 })
    }
    const audio = audioRef.current

    if (playing) {
      setPlaying(false)
      cancelFade.current = fadeVolume(audio, 0, () => audio.pause())
    } else {
      setPlaying(true)
      audio.play().then(
        () => {
          cancelFade.current = fadeVolume(audio, TARGET_VOLUME)
        },
        () => setPlaying(false),
      )
    }
  }, [playing, src])

  if (placeholder && !import.meta.env.DEV) return null

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label="Background music"
      title={placeholder ? 'Placeholder: add a track in src/content/story.ts (MUSIC.src)' : undefined}
      className={cn(
        'fixed top-3 right-3 z-30 grid size-11 place-items-center rounded-full sm:top-5 sm:right-5',
        // Frosted glass
        'border bg-white/10 text-cream-50 backdrop-blur-md',
        'shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_24px_-10px_rgb(8_8_26/0.8)]',
        'transition-[border-color,background-color,transform] duration-300 ease-story hover:scale-105 hover:bg-white/15',
        playing ? 'border-gold-300/60' : 'border-white/25',
        placeholder && 'border-dashed',
      )}
    >
      {playing ? (
        <span aria-hidden className="flex h-4 items-end gap-[3px]">
          <Volume2 className="mr-0.5 size-4 text-gold-300" strokeWidth={1.75} />
          {[0.8, 1.1, 0.7].map((dur, i) => (
            <span
              key={i}
              className="eq-bar block h-3 w-[2px] rounded-full bg-gold-300"
              style={cssVars({ '--dur': `${dur}s` }, { animationDelay: `${i * -0.25}s` })}
            />
          ))}
        </span>
      ) : (
        <VolumeX aria-hidden className="size-[1.15rem] text-cream-100/85" strokeWidth={1.75} />
      )}
    </button>
  )
}
