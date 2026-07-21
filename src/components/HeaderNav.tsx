import { motion } from 'motion/react'
import { COPY } from '../config/copy'
import { MOTION } from '../config/motion'
import { useViewport } from '../hooks/useViewport'

/** 右上角导航：关于 / 菜单 / 购物车 */
export function HeaderNav() {
  const { isMobile } = useViewport()
  const pad = isMobile ? 16 : 32
  const gap = isMobile ? 20 : 50
  const iconSize = isMobile ? 24 : 30
  const cartSize = isMobile ? 13 : 15

  return (
    <motion.header
      className="pointer-events-none fixed z-20 flex h-[30px] items-center justify-between mix-blend-exclusion"
      style={{
        top: pad,
        right: pad,
        width: isMobile ? 'auto' : 330,
      }}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION.duration,
        ease: MOTION.ease,
        delay: MOTION.delays.nav,
      }}
    >
      {!isMobile && (
        <span
          className="uppercase text-white"
          style={{
            fontFamily: '"Inter Tight", sans-serif',
            fontWeight: 500,
            fontSize: 15,
            letterSpacing: '-0.04em',
          }}
        >
          {COPY.nav.about}
        </span>
      )}
      <div className="ml-auto flex items-center" style={{ gap }}>
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden
        >
          <path d="M0 14H40" stroke="#fff" strokeWidth="2.5" />
          <path d="M0 26H40" stroke="#fff" strokeWidth="2.5" />
        </svg>
        <span
          className="text-white"
          style={{
            fontFamily: '"Inter Tight", sans-serif',
            fontWeight: 500,
            fontSize: cartSize,
            letterSpacing: '-0.04em',
          }}
        >
          {COPY.nav.cart}
        </span>
      </div>
    </motion.header>
  )
}
