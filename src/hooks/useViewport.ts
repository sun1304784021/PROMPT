import { useEffect, useState } from 'react'
import { BREAKPOINTS } from '../config/motion'

export type ViewportTier = 'mobile' | 'tablet' | 'desktop'

export function useViewport() {
  const [tier, setTier] = useState<ViewportTier>(() => getTier(window.innerWidth))
  const [width, setWidth] = useState(() => window.innerWidth)
  const [height, setHeight] = useState(() => window.innerHeight)

  useEffect(() => {
    const onResize = () => {
      setWidth(window.innerWidth)
      setHeight(window.innerHeight)
      setTier(getTier(window.innerWidth))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return {
    tier,
    width,
    height,
    isMobile: tier === 'mobile',
    isTablet: tier === 'tablet',
    isDesktop: tier === 'desktop',
  }
}

function getTier(w: number): ViewportTier {
  if (w < BREAKPOINTS.mobile) return 'mobile'
  if (w < BREAKPOINTS.desktop) return 'tablet'
  return 'desktop'
}

export function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(() => detectTouch())

  useEffect(() => {
    const onChange = () => setIsTouch(detectTouch())
    window.addEventListener('resize', onChange)
    return () => window.removeEventListener('resize', onChange)
  }, [])

  return isTouch
}

function detectTouch() {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  )
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}
