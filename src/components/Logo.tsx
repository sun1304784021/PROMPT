import { motion } from 'motion/react'
import { MOTION } from '../config/motion'
import { useViewport } from '../hooks/useViewport'

/** 左上角 prmpt 字标 */
export function Logo() {
  const { tier } = useViewport()
  const width = tier === 'mobile' ? 124 : tier === 'tablet' ? 266 : 355
  const pad = tier === 'mobile' ? 16 : 32

  return (
    <motion.div
      className="pointer-events-none fixed z-20 mix-blend-exclusion"
      style={{ top: pad, left: pad, width }}
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: MOTION.duration,
        ease: MOTION.ease,
        delay: MOTION.delays.logo,
      }}
    >
      <svg viewBox="0 0 355 110" width="100%" height="auto" fill="#fff" aria-label="prmpt">
        {/* p */}
        <path d="M18 22h38c22 0 36 12 36 32 0 19-13 31-34 31H42v25H18V22zm24 18v27h12c10 0 16-6 16-13.5S64 40 54 40H42z" />
        {/* r */}
        <path d="M102 38h23v12.5c3.5-8 10-13.5 20-13.5h4v22h-6c-12 0-18 6-18 18V98h-23V38z" />
        {/* m */}
        <path d="M158 38h24l18 48 18-48h24v60h-21V62l-14 36h-14l-14-36v36h-21V38z" />
        {/* p */}
        <path d="M268 22h38c22 0 36 12 36 32 0 19-13 31-34 31h-16v25h-24V22zm24 18v27h12c10 0 16-6 16-13.5S314 40 304 40h-12z" />
        {/* t */}
        <path d="M338 28h22v14h-9v56h-22V42h-9V28h18z" />
        {/* circled R mark */}
        <circle cx="330" cy="18" r="14" fill="none" stroke="#fff" strokeWidth="2.2" />
        <text
          x="330"
          y="23"
          textAnchor="middle"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="500"
          fontSize="14"
          fill="#fff"
        >
          R
        </text>
      </svg>
    </motion.div>
  )
}
