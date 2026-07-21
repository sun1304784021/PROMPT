/** 白色全屏遮罩：outro 阶段淡入 */
export function WhiteOverlay() {
  return (
    <div
      id="outro-overlay"
      className="pointer-events-none fixed inset-0"
      style={{ background: '#fff', opacity: 0, zIndex: 12 }}
    />
  )
}
