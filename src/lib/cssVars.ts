import type { CSSProperties } from 'react'

/** Inline CSS custom properties (e.g. `--dur`) in a type-safe-enough way. */
export function cssVars(vars: Record<`--${string}`, string | number>, style: CSSProperties = {}): CSSProperties {
  return { ...style, ...vars } as CSSProperties
}
