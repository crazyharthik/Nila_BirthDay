import { Anchor, BookOpen, HandHelping, Leaf, Music, Star } from 'lucide-react'
import type { ReactNode } from 'react'
import type { TraitIcon as TraitIconName } from '@/content/types'
import { cn } from '@/lib/cn'
import { palette } from '@/theme/palette'

const INK = palette.ink[600]
const SAGE = { line: '#6f8f5e', fill: '#d6e6c8' }

/**
 * The little drawings on Chapter 02's cards, each a small composition on
 * a 48-unit square: Lucide line icons (nested <svg>s, placed by x/y/size)
 * with hand-drawn details in the same line weight. Decorative.
 */
export function TraitIcon({ icon, className }: { icon: TraitIconName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn('block overflow-visible', className)} fill="none">
      {DRAWINGS[icon]}
    </svg>
  )
}

/** Shared stroke settings for the nested Lucide icons. */
const line = { stroke: INK, strokeWidth: 1.7 } as const

const DRAWINGS: Record<TraitIconName, ReactNode> = {
  /** An open book with a glowing gold star rising from its pages. */
  bookStar: (
    <>
      {/* The glow breathes (opacity and scale); the group keeps it soft. */}
      <g opacity={0.6}>
        <circle cx={24} cy={10.5} r={10} fill={palette.gold[300]} className="soft-breathe origin-center [transform-box:fill-box]" />
      </g>
      <BookOpen x={4} y={13} width={40} height={40} {...line} />
      <Star x={16.5} y={2.5} width={15} height={15} stroke={palette.gold[600]} strokeWidth={1.6} fill={palette.gold[400]} />
    </>
  ),
  /** An anchor with small leaves growing out at its foot. */
  anchorLeaves: (
    <>
      <Anchor x={6} y={3} width={36} height={36} {...line} />
      {/* Lucide's leaf points up and right from its stem; mirror it for the left one. */}
      <g transform="translate(26.5 26.5)">
        <Leaf width={15} height={15} stroke={SAGE.line} strokeWidth={1.8} fill={SAGE.fill} />
      </g>
      <g transform="translate(21.5 26.5) scale(-1 1)">
        <Leaf width={15} height={15} stroke={SAGE.line} strokeWidth={1.8} fill={SAGE.fill} />
      </g>
    </>
  ),
  /** A steaming momo in a bamboo steamer, a music note floating beside it. */
  momoNote: (
    <>
      <g stroke={palette.ink[400]} strokeWidth={1.4} strokeLinecap="round" fill="none" className="trait-steam">
        <path d="M18.5 17 c-1.8 -2 1.8 -3.6 0 -5.8" />
        <path d="M25 15.5 c-1.8 -2 1.8 -3.6 0 -5.8" />
      </g>
      <path
        d="M10.5 33.5 C10.5 26.5 16 21.8 23.5 21.3 C31 21.8 36.5 26.5 36.5 33.5 Z"
        fill={palette.cream[50]}
        stroke={INK}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <g stroke={INK} strokeWidth={1.3} strokeLinecap="round" fill="none">
        <path d="M23.5 21.8 C21 22.8 19 24.6 17.8 27.4" />
        <path d="M23.5 21.8 C22.6 23.8 22.2 25.8 22.3 28.4" />
        <path d="M23.5 21.8 C25 23.4 26.5 25.4 27.3 28" />
        <path d="M23.5 21.8 C26.6 22.6 29.2 24.3 30.6 26.8" />
        <path d="M21.9 21 C22.3 19.4 24.6 19.3 25.1 20.9" />
      </g>
      <path
        d="M5.5 33 H41.5 V38.8 C41.5 41.2 39.6 43 37.2 43 H9.8 C7.4 43 5.5 41.2 5.5 38.8 Z"
        fill="#f1d9a8"
        stroke={INK}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <path d="M5.5 37.6 H41.5 M14 37.6 V43 M24 37.6 V43 M34 37.6 V43" stroke={INK} strokeWidth={1.1} opacity={0.55} />
      <Music x={32} y={3} width={15} height={15} stroke={palette.gold[600]} strokeWidth={2} />
    </>
  ),
  /** A heart resting on two open, caring hands. */
  heartHands: (
    <>
      <path
        d="M24 25.5 C18.6 21.9 15.6 19 15.6 15.6 A4.2 4.2 0 0 1 24 13.6 A4.2 4.2 0 0 1 32.4 15.6 C32.4 19 29.4 21.9 24 25.5 Z"
        fill={palette.blush[300]}
        stroke={palette.blush[500]}
        strokeWidth={1.5}
        strokeLinejoin="round"
        className="trait-heart"
      />
      <HandHelping x={1} y={20} width={26} height={26} {...line} />
      <g transform="translate(48 0) scale(-1 1)">
        <HandHelping x={1} y={20} width={26} height={26} {...line} />
      </g>
    </>
  ),
}
