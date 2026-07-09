import type { Detection } from './detection'

const BOX_COLOR = '#22d3ee'
const LABEL_BG = 'rgba(47, 107, 255, 0.85)'
const LABEL_TEXT = '#ffffff'

export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void {
  ctx.clearRect(0, 0, width, height)
}

/**
 * Draws boxes + labels in the canvas' own coordinate space. The canvas is sized
 * to the video's intrinsic resolution, so detection coordinates are used as-is.
 */
export function drawDetections(
  ctx: CanvasRenderingContext2D,
  detections: Detection[],
): void {
  const lineWidth = Math.max(2, Math.round(ctx.canvas.width / 320))
  const fontSize = Math.max(14, Math.round(ctx.canvas.width / 40))
  ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, sans-serif`
  ctx.textBaseline = 'top'

  for (const det of detections) {
    const [x, y, w, h] = det.bbox

    ctx.lineWidth = lineWidth
    ctx.strokeStyle = BOX_COLOR
    ctx.strokeRect(x, y, w, h)

    const label = `${det.label} ${Math.round(det.score * 100)}%`
    const padding = fontSize * 0.3
    const textWidth = ctx.measureText(label).width
    const labelHeight = fontSize + padding * 2
    const labelY = y - labelHeight < 0 ? y : y - labelHeight

    ctx.fillStyle = LABEL_BG
    ctx.fillRect(x - lineWidth / 2, labelY, textWidth + padding * 2, labelHeight)

    ctx.fillStyle = LABEL_TEXT
    ctx.fillText(label, x + padding - lineWidth / 2, labelY + padding)
  }
}
