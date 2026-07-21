import { useEffect, useMemo, useRef } from 'react'
import { GALLERY_IMAGES } from '../config/assets'
import { COPY } from '../config/copy'
import { buildLayout, getColumnCount } from '../lib/layout'
import { useViewport } from '../hooks/useViewport'

/** 黑色画廊面板：散点网格卡片（缩放由滚动 RAF 驱动） */
export function BlackPanel() {
  const panelRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const { width } = useViewport()
  const cols = getColumnCount(width)

  const layout = useMemo(
    () => buildLayout(GALLERY_IMAGES.length, cols),
    [cols],
  )

  // 暴露 DOM 引用给滚动驱动
  useEffect(() => {
    const panel = panelRef.current
    const wrap = wrapRef.current
    if (!panel || !wrap) return
    panel.dataset.ready = '1'
    wrap.dataset.ready = '1'
  }, [layout])

  return (
    <div
      id="black-panel"
      ref={panelRef}
      className="fixed inset-0 z-10 bg-black"
      style={{ transform: 'translateY(100vh)' }}
    >
      <div
        id="black-panel-wrap"
        ref={wrapRef}
        className="w-full"
        style={{ paddingTop: 'min(400px, 40vh)' }}
      >
        <div
          className="grid w-full gap-0"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {layout.map((row, ri) =>
            row.map((imgIdx, ci) => {
              if (imgIdx < 0) {
                return (
                  <div
                    key={`empty-${ri}-${ci}`}
                    className="aspect-[2/3] w-full"
                    aria-hidden
                  />
                )
              }

              const originX = ci < cols / 2 ? 'right' : 'left'
              return (
                <div
                  key={`card-${imgIdx}`}
                  className="bp-card aspect-[2/3] w-full overflow-hidden"
                  style={{
                    transform: 'scale(0)',
                    transformOrigin: `${originX} bottom`,
                  }}
                  data-img={imgIdx}
                >
                  <img
                    src={GALLERY_IMAGES[imgIdx]}
                    alt={COPY.gallery.imageAlt(imgIdx + 1)}
                    className="h-full w-full object-cover"
                    draggable={false}
                    loading={imgIdx < 4 ? 'eager' : 'lazy'}
                  />
                </div>
              )
            }),
          )}
        </div>
      </div>
    </div>
  )
}
