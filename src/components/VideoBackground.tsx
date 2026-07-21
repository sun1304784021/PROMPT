import { useEffect, useRef, useState } from 'react'
import { VIDEOS } from '../config/assets'
import { VIDEO } from '../config/motion'
import {
  useIsTouchDevice,
  usePrefersReducedMotion,
  useViewport,
} from '../hooks/useViewport'

type Side = 'left' | 'right'

/**
 * 双视频背景：
 * - 桌面：按光标 X 位置 scrub（死区 + seeking 防抖）
 * - 触屏：交替自动播放
 */
export function VideoBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLVideoElement>(null)
  const rightRef = useRef<HTMLVideoElement>(null)
  const activeSideRef = useRef<Side>('right')
  const cursorXRef = useRef(0)
  const rafRef = useRef(0)
  const [ready, setReady] = useState(false)

  const isTouch = useIsTouchDevice()
  const reduced = usePrefersReducedMotion()
  const { isMobile } = useViewport()

  // 等待双视频可播放
  useEffect(() => {
    const left = leftRef.current
    const right = rightRef.current
    if (!left || !right) return

    let loaded = 0
    const mark = () => {
      loaded += 1
      if (loaded >= 2) setReady(true)
    }

    const onLeft = () => mark()
    const onRight = () => mark()

    if (left.readyState >= 2) mark()
    else left.addEventListener('loadeddata', onLeft, { once: true })

    if (right.readyState >= 2) mark()
    else right.addEventListener('loadeddata', onRight, { once: true })

    return () => {
      left.removeEventListener('loadeddata', onLeft)
      right.removeEventListener('loadeddata', onRight)
    }
  }, [])

  // 触屏：交替自动播放
  useEffect(() => {
    if (!isTouch || !ready) return
    const left = leftRef.current
    const right = rightRef.current
    if (!left || !right) return

    left.style.display = 'block'
    right.style.display = 'none'
    activeSideRef.current = 'left'

    if (reduced) {
      left.pause()
      right.pause()
      left.currentTime = 0
      right.currentTime = 0
      return
    }

    const playSide = (side: Side) => {
      const show = side === 'left' ? left : right
      const hide = side === 'left' ? right : left
      show.style.display = 'block'
      hide.style.display = 'none'
      hide.pause()
      show.currentTime = 0
      void show.play().catch(() => {})
      activeSideRef.current = side
    }

    const onLeftEnded = () => playSide('right')
    const onRightEnded = () => playSide('left')

    left.addEventListener('ended', onLeftEnded)
    right.addEventListener('ended', onRightEnded)
    playSide('left')

    return () => {
      left.removeEventListener('ended', onLeftEnded)
      right.removeEventListener('ended', onRightEnded)
      left.pause()
      right.pause()
    }
  }, [isTouch, ready, reduced])

  // 桌面：光标 scrub
  useEffect(() => {
    if (isTouch || !ready) return
    const left = leftRef.current
    const right = rightRef.current
    const container = containerRef.current
    if (!left || !right || !container) return

    left.pause()
    right.pause()
    left.style.display = 'none'
    right.style.display = 'block'
    activeSideRef.current = 'right'

    const onMove = (e: MouseEvent) => {
      cursorXRef.current = e.clientX
    }
    window.addEventListener('mousemove', onMove)

    const scrub = (video: HTMLVideoElement, progress: number) => {
      if (!video.duration || Number.isNaN(video.duration)) return
      if (video.seeking) return
      const t = Math.max(0, Math.min(1, progress)) * video.duration
      if (Math.abs(video.currentTime - t) > 0.01) {
        video.currentTime = t
      }
    }

    const tick = () => {
      const rect = container.getBoundingClientRect()
      const width = rect.width || window.innerWidth
      const center = rect.left + width / 2
      const dead = Math.max(VIDEO.deadZoneMinPx, width * VIDEO.deadZoneWidthRatio)
      const x = cursorXRef.current || center

      if (x < center - dead) {
        // 左侧：显示 RIGHT 视频并 scrub
        activeSideRef.current = 'right'
        left.style.display = 'none'
        right.style.display = 'block'
        const range = center - dead - rect.left
        const dist = center - dead - x
        const progress = range > 0 ? dist / range : 0
        scrub(right, progress)
        if (!left.seeking) left.currentTime = 0
      } else if (x > center + dead) {
        // 右侧：显示 LEFT 视频并 scrub
        activeSideRef.current = 'left'
        right.style.display = 'none'
        left.style.display = 'block'
        const range = rect.right - (center + dead)
        const dist = x - (center + dead)
        const progress = range > 0 ? dist / range : 0
        scrub(left, progress)
        if (!right.seeking) right.currentTime = 0
      } else {
        // 死区：保持 last active，currentTime = 0
        const side = activeSideRef.current
        if (side === 'left') {
          left.style.display = 'block'
          right.style.display = 'none'
          if (!left.seeking) left.currentTime = 0
        } else {
          right.style.display = 'block'
          left.style.display = 'none'
          if (!right.seeking) right.currentTime = 0
        }
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [isTouch, ready])

  return (
    <div
      id="main-canvas"
      ref={containerRef}
      className="pointer-events-none overflow-hidden"
      style={{
        position: 'fixed',
        zIndex: 0,
        opacity: ready ? 1 : 0,
        transition: `opacity ${VIDEO.fadeDuration} ease`,
        ...(isMobile
          ? {
              left: 0,
              top: 220,
              width: '100vw',
              height: 'calc(100vh - 220px)',
            }
          : {
              inset: 0,
              width: '100%',
              height: '100%',
            }),
      }}
    >
      <video
        ref={leftRef}
        src={VIDEOS.left}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ display: 'none' }}
      />
      <video
        ref={rightRef}
        src={VIDEOS.right}
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ display: 'block' }}
      />
    </div>
  )
}
