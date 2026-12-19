/**
 * Single place where GSAP plugins are registered. Import gsap,
 * ScrollTrigger and useGSAP from here, never from 'gsap' directly,
 * so registration always happens first.
 */
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Mobile address bars resize the viewport while scrolling; don't
// recompute every trigger when that happens.
ScrollTrigger.config({ ignoreMobileResize: true })

/** Media queries for gsap.matchMedia(). */
export const FULL_MOTION = '(prefers-reduced-motion: no-preference)'
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export { gsap, ScrollTrigger, useGSAP }
