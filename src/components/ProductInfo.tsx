import { motion } from 'motion/react'
import { COPY } from '../config/copy'
import { MOTION } from '../config/motion'
import { useViewport } from '../hooks/useViewport'

/** 右下角产品信息：圆环符号 + ARCHIVE COLLECTION + 价格 */
export function ProductInfo() {
  const { isMobile } = useViewport()
  const circleSize = isMobile ? 20 : 30
  const stroke = isMobile ? 2 : 2.5
  const symbolSize = isMobile ? 10 : 15
  const labelSize = isMobile ? 20 : 30
  const priceSize = isMobile ? 60 : 80
  const outroOffset = isMobile ? 132 : 166

  return (
    <motion.div
      id="outro-info"
      data-outro-offset={outroOffset}
      className="pointer-events-none fixed z-20 flex flex-col items-center mix-blend-exclusion"
      style={
        isMobile
          ? { left: 0, right: 0, bottom: 48 }
          : { right: 32, bottom: 80, width: 330 }
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: MOTION.duration,
        ease: MOTION.ease,
        delay: MOTION.delays.productInfo,
      }}
    >
      <div
        className="flex w-full flex-col items-start"
        style={{
          width: isMobile ? 252 : '100%',
          marginBottom: isMobile ? 12 : 32,
          marginLeft: isMobile ? 'auto' : undefined,
          marginRight: isMobile ? 'auto' : undefined,
        }}
      >
        <div className="relative" style={{ width: circleSize, height: circleSize }}>
          <svg
            viewBox="0 0 40 40"
            width="100%"
            height="100%"
            fill="none"
            className="absolute inset-0"
          >
            <circle
              cx="20"
              cy="20"
              r="18.75"
              stroke="#fff"
              strokeWidth={stroke}
            />
          </svg>
          <span
            id="circle-symbol"
            className="absolute inset-0 flex items-center justify-center uppercase text-white"
            style={{
              fontFamily: '"Inter Tight", sans-serif',
              fontWeight: 500,
              fontSize: symbolSize,
              letterSpacing: '-0.04em',
            }}
          >
            8
          </span>
        </div>
        <p
          className="m-0 w-full text-center uppercase text-white"
          style={{
            fontFamily: '"Inter Tight", sans-serif',
            fontWeight: 500,
            fontSize: labelSize,
            lineHeight: '100%',
            letterSpacing: '-0.04em',
          }}
        >
          {COPY.product.collectionLine1}
          <br />
          {COPY.product.collectionLine2}
        </p>
      </div>
      <p
        className="m-0 text-center text-white"
        style={{
          fontFamily: '"Inter Tight", sans-serif',
          fontWeight: 500,
          fontSize: priceSize,
          lineHeight: '100%',
          letterSpacing: '-0.04em',
        }}
      >
        {COPY.product.price}
      </p>
    </motion.div>
  )
}
