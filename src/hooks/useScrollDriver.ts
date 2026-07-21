import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CIRCLE_SYMBOLS } from '../config/assets'
import { SCROLL, SYMBOL } from '../config/motion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * 统一滚动驱动（RAF 读取 scrollY，不绑定 scroll 事件）：
 * - Phase1 (0 → vh)：GSAP 黑面板上滑；卡片按视口位置缩放
 * - Phase2 (vh → vh+maxScroll)：面板钉顶，内层 translateY 上移
 * - Outro：白遮罩 / view / 页脚 / 产品信息
 */
export function useScrollDriver(enabled = true) {
  useGSAP(
    () => {
      if (!enabled) return

      const spacer = document.getElementById('scroll-spacer')
      const panel = document.getElementById('black-panel')
      if (!spacer || !panel) return

      const tween = gsap.fromTo(
        panel,
        { y: () => window.innerHeight },
        {
          y: 0,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            id: 'black-panel-slide',
            trigger: spacer,
            start: 'top top',
            end: () => `+=${window.innerHeight}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    },
    { dependencies: [enabled] },
  )

  useEffect(() => {
    if (!enabled) return

    let raf = 0
    let lastSymbolAt = 0
    let maxScroll = 0

    const spacer = document.getElementById('scroll-spacer')
    const wrap = document.getElementById('black-panel-wrap')
    const panel = document.getElementById('black-panel')
    const canvas = document.getElementById('main-canvas')
    const overlay = document.getElementById('outro-overlay')
    const info = document.getElementById('outro-info')
    const buy = document.getElementById('outro-buy')
    const footer = document.getElementById('outro-footer')
    const symbolEl = document.getElementById('circle-symbol')

    if (!spacer || !wrap || !panel) return

    const measure = () => {
      const vh = window.innerHeight
      maxScroll = Math.max(0, wrap.scrollHeight - vh)
      spacer.style.height = `${vh + maxScroll + 2 * vh}px`
      ScrollTrigger.refresh()
    }

    measure()
    // 图片加载后高度会变，延迟再测一次
    const measureTimers = [100, 500, 1500].map((ms) =>
      window.setTimeout(measure, ms),
    )

    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    window.addEventListener('resize', measure)

    const updateCards = () => {
      const vh = window.innerHeight
      const cards = wrap.querySelectorAll<HTMLElement>('.bp-card')

      cards.forEach((card) => {
        const parent = card.offsetParent as HTMLElement | null
        const h = card.offsetHeight
        if (!parent || h === 0) {
          card.style.transform = 'scale(0)'
          return
        }

        // 用布局几何（不受自身 scale 影响）计算视口位置
        const top = parent.getBoundingClientRect().top + card.offsetTop
        const bottom = top + h

        if (bottom <= 0 || top >= vh) {
          card.style.transform = 'scale(0)'
          return
        }

        const enter = Math.min(1, (vh - top) / (vh * SCROLL.enterFactor))
        const exit = Math.min(1, bottom / (vh * SCROLL.exitFactor))
        const scale = Math.max(0, Math.min(enter, exit))
        card.style.transform = `scale(${scale})`
      })
    }

    const tick = () => {
      const vh = window.innerHeight
      const scrollY = window.scrollY || window.pageYOffset

      if (scrollY > vh) {
        gsap.set(panel, { y: 0 })
        wrap.style.transform = `translateY(${-(scrollY - vh)}px)`
      } else {
        wrap.style.transform = 'translateY(0px)'
      }

      updateCards()

      if (canvas) {
        canvas.style.visibility = scrollY > vh ? 'hidden' : 'visible'
      }

      if (symbolEl && scrollY > 0) {
        const now = performance.now()
        if (now - lastSymbolAt >= SYMBOL.throttleMs) {
          lastSymbolAt = now
          symbolEl.textContent =
            CIRCLE_SYMBOLS[Math.floor(Math.random() * CIRCLE_SYMBOLS.length)]
        }
      }

      const outroStart = vh + maxScroll
      const denom = Math.max(1, vh - SCROLL.outroDenomOffset)
      const outroProgress =
        scrollY > outroStart
          ? Math.min(1, Math.max(0, (scrollY - outroStart) / denom))
          : 0

      if (overlay) overlay.style.opacity = String(outroProgress)
      if (footer) footer.style.opacity = String(outroProgress)
      if (buy) buy.style.transform = `scale(${outroProgress})`

      if (info) {
        const offset = Number(info.dataset.outroOffset || 166)
        info.style.transform = `translateY(${-offset * outroProgress}px)`
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      measureTimers.forEach((id) => window.clearTimeout(id))
    }
  }, [enabled])
}
