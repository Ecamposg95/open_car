import { useEffect, type RefObject } from 'react'
import { clearCanvas, drawDetections } from '../lib/draw'
import type { Detection } from '../lib/detection'

interface Props {
  videoRef: RefObject<HTMLVideoElement>
  canvasRef: RefObject<HTMLCanvasElement>
  detections: Detection[]
}

/**
 * Canvas overlaid on the video. The canvas' internal resolution is set to the
 * video's intrinsic size so bounding-box coordinates need no scaling; CSS
 * stretches it uniformly over the video (which keeps the same aspect ratio).
 */
export function DetectionOverlay({ videoRef, canvasRef, detections }: Props) {
  useEffect(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video) return

    const vw = video.videoWidth
    const vh = video.videoHeight
    if (!vw || !vh) return

    if (canvas.width !== vw) canvas.width = vw
    if (canvas.height !== vh) canvas.height = vh

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    clearCanvas(ctx, vw, vh)
    drawDetections(ctx, detections)
  }, [detections, canvasRef, videoRef])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
