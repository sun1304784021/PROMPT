import { COPY } from '../config/copy'
import { useViewport } from '../hooks/useViewport'

/** Outro「查看」按钮：初始 scale(0)，由滚动驱动放大 */
export function ViewButton() {
  const { isMobile } = useViewport()

  return (
    <div
      id="outro-buy"
      className="pointer-events-none fixed z-20 flex items-center justify-center mix-blend-exclusion"
      style={{
        ...(isMobile
          ? { left: 16, right: 16, bottom: 60, height: 100 }
          : { right: 32, bottom: 32, width: 330, height: 174 }),
        transformOrigin: 'right bottom',
        transform: 'scale(0)',
        background: '#fff',
        borderRadius: 1335,
      }}
    >
      <span
        className="text-white mix-blend-exclusion"
        style={{
          fontFamily: '"Inter Tight", sans-serif',
          fontWeight: 500,
          fontSize: isMobile ? 72 : 110,
          letterSpacing: '-0.04em',
          lineHeight: 1,
        }}
      >
        {COPY.viewButton}
      </span>
    </div>
  )
}
