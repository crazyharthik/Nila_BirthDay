/**
 * Keyframes for a steady loop from `from` to `to` that starts part-way
 * through (`phase`, 0–1): it runs on to `to`, jumps back to `from` while
 * out of sight, and carries on to where it began. Several of these with
 * different phases are spread out from the first frame, not bunched up.
 */
export function wrapLoop(from: number, to: number, phase: number) {
  if (phase < 0.001) return { values: [from, to], times: [0, 1] }
  const at = from + (to - from) * phase
  const cut = 1 - phase
  return { values: [at, to, from, at], times: [0, cut, cut + 0.0001, 1] }
}
