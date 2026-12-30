import { Music, Volume2, VolumeX } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { PARTNER } from '@/content/story'
import { ConcertStage } from './ConcertStage'
import { PartnerCard } from './PartnerCard'
import { PARTNER_ART_SIZE, WIDE_ART_SIZES, partnerSources } from './partnerArt'

const { concert } = PARTNER

/** Which copy of the cut-out is showing: the WebP, the PNG master if that fails, or neither. */
type Stage = 'webp' | 'png' | 'missing'

/**
 * The concert, as a layered cinema card: the concert video behind (or,
 * until one is added, a stage of sweeping spotlights), a soft dark
 * vignette at its foot, and the two of them in front, seen from behind,
 * swaying very gently. The video plays only while the card is on screen,
 * starts muted, and has a sound toggle; with reduced motion it doesn't
 * play by itself and the two of them stand still.
 */
export function ConcertCard() {
  return (
    <PartnerCard title={concert.title} icon={Music} mediaClassName="bg-[#160f28]" media={<ConcertMedia />}>
      {concert.text}
    </PartnerCard>
  )
}

function ConcertMedia() {
  const reduced = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const onScreen = useInView(box, { amount: 0.3 })
  const live = onScreen && !reduced

  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [muted, setMuted] = useState(true)
  const video = concert.video && !videoFailed ? `${import.meta.env.BASE_URL}${concert.video}` : null

  const [stage, setStage] = useState<Stage>('webp')
  const overlay = partnerSources(concert.overlay.file)

  // Play only while on screen; pause the moment it scrolls away.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (live) v.play().catch(() => {})
    else v.pause()
  }, [live, video])

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted
  }, [muted, video])

  return (
    <div ref={box} className="absolute inset-0">
      {video ? (
        <video
          ref={videoRef}
          src={video}
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <ConcertStage live={live} />
      )}

      {/* A soft dark vignette at the foot, under the two of them. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#120a1c]/70 via-[#120a1c]/20 to-transparent" />

      {stage !== 'missing' && (
        // Set a few px below the foot, so the gentle sway never lifts them off the bottom edge.
        <motion.img
          src={stage === 'webp' ? overlay.webp : overlay.png}
          srcSet={stage === 'webp' ? overlay.srcSet : undefined}
          sizes={stage === 'webp' ? WIDE_ART_SIZES : undefined}
          width={PARTNER_ART_SIZE.width}
          height={PARTNER_ART_SIZE.height}
          alt={concert.overlay.alt}
          loading="lazy"
          decoding="async"
          onError={() => setStage((s) => (s === 'webp' ? 'png' : 'missing'))}
          className="pointer-events-none absolute inset-x-0 -bottom-1.5 z-10 h-full w-full object-contain object-bottom"
          animate={live ? { transform: ['translateY(0px)', 'translateY(-3px)', 'translateY(0px)'] } : { transform: 'translateY(0px)' }}
          transition={live ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
        />
      )}

      {video && (
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-pressed={!muted}
          aria-label="Concert sound"
          className="absolute top-3 right-3 z-20 flex size-10 items-center justify-center rounded-full border border-white/40 bg-white/25 text-white shadow-md backdrop-blur-md transition-colors hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
        >
          {muted ? <VolumeX aria-hidden className="size-5" /> : <Volume2 aria-hidden className="size-5" />}
        </button>
      )}
    </div>
  )
}
