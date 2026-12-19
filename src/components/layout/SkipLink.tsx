/** First focusable element: lets keyboard users jump past the chapter rail. */
export function SkipLink({ href = '#story' }: { href?: string }) {
  return (
    <a
      href={href}
      className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-cream-50 px-4 py-2 text-sm font-bold text-midnight-800 transition-transform focus:translate-y-0"
    >
      Skip to the story
    </a>
  )
}
