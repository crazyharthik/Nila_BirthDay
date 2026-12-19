/** A seeded random number generator returning floats in [0, 1). */
export type Rng = () => number

/**
 * mulberry32: tiny, fast and deterministic. Procedural art (hair
 * curls, star positions) uses fixed seeds so it looks identical on
 * every render and every device.
 */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Random float in [min, max). */
export const between = (rng: Rng, min: number, max: number) => min + (max - min) * rng()
