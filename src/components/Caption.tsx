import { motion } from 'motion/react'
import { COPY } from '../config/copy'
import { MOTION } from '../config/motion'
import { useViewport } from '../hooks/useViewport'

/** Logo 下方说明文案 */
export function Caption() {
  const { tier } = useViewport()
  const left = tier === 'mobile' ? 16 : 32
  const top = tier === 'desktop' ? 244 : tier === 'tablet' ? 180 : 118
  const width =
    tier === 'desktop'
      ? 692
      : tier === 'tablet'
        ? 'calc(50vw - 48px)'
        : 'calc(100vw - 32px)'

  return (
    <motion.p
      className="pointer-events-none fixed z-20 mix-blend-exclusion text-white"
      style={{
        left,
        top,
        width,
        fontFamily: '"Inter Tight", sans-serif',
        fontWeight: 500,
        fontSize: 12,
        lineHeight: '140%',
        letterSpacing: '-0.04em',
        margin: 0,
      }}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION.duration,
        ease: MOTION.ease,
        delay: MOTION.delays.caption,
      }}
    >
      {COPY.caption}
    </motion.p>
  )
}
