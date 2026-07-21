/**
 * 散点网格布局：每行主列放置一张图，每 3 行额外放一张。
 * 空位为 -1，渲染为占位 spacer。
 */
export function buildLayout(count: number, cols: number): number[][] {
  const rows: number[][] = []
  let imageIndex = 0
  let r = 0

  while (imageIndex < count) {
    const row = Array.from({ length: cols }, () => -1)
    const a = (r * 2 + (r % 2)) % cols
    row[a] = imageIndex++

    if (r % 3 === 0 && imageIndex < count) {
      let b = (a + 2) % cols
      if (b === a) b = (a + 1) % cols
      row[b] = imageIndex++
    }

    rows.push(row)
    r += 1
  }

  return rows
}

export function getColumnCount(width: number): number {
  if (width < 640) return 2
  if (width < 1024) return 3
  return 4
}
