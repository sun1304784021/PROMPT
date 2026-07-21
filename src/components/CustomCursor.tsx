import { useEffect, useRef } from 'react'
import { useIsTouchDevice, useViewport } from '../hooks/useViewport'

/** 桌面端自定义光标：exclusion 混合 + 圆环装饰字形 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const isTouch = useIsTouchDevice()
  const { isDesktop } = useViewport()
  const visible = isDesktop && !isTouch

  useEffect(() => {
    if (!visible) return
    const el = ref.current
    if (!el) return

    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [visible])

  if (!visible) return null

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed z-50 mix-blend-exclusion"
      style={{
        left: 0,
        top: 0,
        transform: 'translate(-50%, -50%)',
        width: 48,
        height: 48,
      }}
      aria-hidden
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22.75" stroke="#fff" strokeWidth="2.5" />
        {/* 装饰性日式纹样字形 */}
        <path
          fill="#fff"
          d="M24 10.5c.55 0 1 .45 1 1v4.2l3.6-2.08a1 1 0 0 1 1 1.73L26 17.43l3.6 2.08a1 1 0 1 1-1 1.73L25 19.16v4.2a1 1 0 1 1-2 0v-4.2l-3.6 2.08a1 1 0 1 1-1-1.73L22 17.43l-3.6-2.08a1 1 0 0 1 1-1.73L23 15.7V11.5c0-.55.45-1 1-1Zm0 16.2c2.9 0 5.25 2.02 5.25 4.5S26.9 35.7 24 35.7s-5.25-2.02-5.25-4.5 2.35-4.5 5.25-4.5Zm0 2c-1.66 0-3.25 1.12-3.25 2.5S22.34 33.7 24 33.7s3.25-1.12 3.25-2.5S25.66 28.7 24 28.7Z"
        />
      </svg>
    </div>
  )
}
