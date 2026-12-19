import { motion, useReducedMotion } from 'motion/react'
import type { LandingArt } from './landingArt'
import { ParallaxLayer } from './ParallaxLayer'

interface LandingBackgroundProps {
  art: LandingArt
  /** The picture is decorative when Nila is drawn as a separate layer. */
  decorative?: boolean
  /** [delay, duration] of the opening settle, seconds. */
  settle: readonly [number, number]
}

/**
 * The opening's painted backdrop. On portrait screens it covers the whole
 * scene, anchored to the bottom so palms and horizon stay in view. On
 * wider screens (see `.landing-painting` in index.css) it becomes a
 * centred column whose edges dissolve into a blurred copy of itself.
 * The blurred copy also shows while the painting is still loading.
 *
 * Must sit inside the `.landing` size container.
 */
export function LandingBackground({ art, decorative = false, settle }: LandingBackgroundProps) {
  const reduced = useReducedMotion()
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src={art.blur}
        alt=""
        aria-hidden
        decoding="async"
        className="absolute inset-0 h-full w-full object-fill"
      />
      <div aria-hidden className="absolute inset-0 bg-midnight-950/20" />
      <ParallaxLayer scroll={0.18} className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={reduced ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ delay: settle[0], duration: settle[1], ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={art.src}
            srcSet={art.srcSet}
            sizes={art.sizes}
            width={art.width}
            height={art.height}
            alt={decorative ? '' : art.alt}
            fetchPriority="high"
            decoding="async"
            className="landing-painting"
          />
        </motion.div>
      </ParallaxLayer>
    </div>
  )
}
