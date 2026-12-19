import { motion } from 'motion/react'
import { cn } from '@/lib/cn'
import { settle, stagger } from '@/lib/motion'

interface RevealTextProps {
  text: string
  className?: string
  delay?: number
}

const word = {
  hidden: { y: '110%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: settle },
}

/**
 * Words rise into place one after another when scrolled into view.
 * Screen readers get the sentence once, as plain text.
 */
export function RevealText({ text, className, delay = 0 }: RevealTextProps) {
  const words = text.split(' ')
  return (
    <motion.span
      className={cn('inline', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={stagger(0.08, delay)}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span className="inline-block" variants={word}>
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}
