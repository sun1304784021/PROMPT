/** 页面中文文案 */
export const COPY = {
  nav: {
    about: '关于',
    cart: '[ 购物车 ]',
  },
  caption:
    '在画面中心附近切换视频时，请勿将 currentTime 突然重置为 0。请设置小范围死区：若光标位于中心 ±50px 内，则保持两段视频 currentTime = 0，并显示上次激活的那一侧。',
  product: {
    collectionLine1: '归档系列',
    collectionLine2: '「提示词」',
    price: '¥97,33',
  },
  viewButton: '查看',
  footer: {
    copyright: 'PRMPT (R) 2026',
    privacy: '隐私政策',
  },
  gallery: {
    imageAlt: (index: number) => `归档作品 ${index}`,
  },
} as const
