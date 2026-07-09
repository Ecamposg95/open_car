import { useCallback, useRef, useState } from 'react'

export interface UseFPSResult {
  fps: number
  tick: () => void
  reset: () => void
}

/**
 * Rolling FPS estimate. Call `tick()` once per processed frame; the hook keeps a
 * sliding window of timestamps and derives frames-per-second from it.
 */
export function useFPS(sampleWindow = 30): UseFPSResult {
  const stamps = useRef<number[]>([])
  const [fps, setFps] = useState(0)

  const tick = useCallback(() => {
    const now = performance.now()
    const arr = stamps.current
    arr.push(now)
    if (arr.length > sampleWindow) arr.shift()
    if (arr.length >= 2) {
      const elapsed = arr[arr.length - 1] - arr[0]
      if (elapsed > 0) {
        setFps(Math.round(((arr.length - 1) / elapsed) * 1000))
      }
    }
  }, [sampleWindow])

  const reset = useCallback(() => {
    stamps.current = []
    setFps(0)
  }, [])

  return { fps, tick, reset }
}
