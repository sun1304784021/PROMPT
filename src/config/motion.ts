/**
 * 全局动效与交互参数（可调节）
 * 修改此文件即可调整入场、滚动、视频死区等行为，无需改组件逻辑。
 */
export const MOTION = {
  /** 入场缓动曲线 [x1, y1, x2, y2] */
  ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  /** 入场时长（秒） */
  duration: 0.6,
  /** 各层入场延迟（秒） */
  delays: {
    logo: 0,
    nav: 0.15,
    caption: 0.3,
    productInfo: 0.45,
  },
  /** Logo 入场位移（px） */
  enterY: 12,
} as const

export const SCROLL = {
  /** 卡片进入视口缩放距离：vh * enterFactor */
  enterFactor: 0.6,
  /** 卡片离开顶部缩放距离：vh * exitFactor */
  exitFactor: 0.4,
  /** Outro 阶段分母：vh - outroDenomOffset */
  outroDenomOffset: 100,
  /** 内层顶部内边距：min(maxPx, vh * ratio) */
  wrapPaddingMaxPx: 400,
  wrapPaddingVhRatio: 0.4,
} as const

export const VIDEO = {
  /** 死区最小像素 */
  deadZoneMinPx: 30,
  /** 死区相对宽度比例 */
  deadZoneWidthRatio: 0.05,
  /** 视频淡入时长 */
  fadeDuration: '0.3s',
} as const

export const SYMBOL = {
  /** 圆环符号随机切换节流（ms） */
  throttleMs: 80,
} as const

export const BREAKPOINTS = {
  mobile: 640,
  desktop: 1024,
} as const
