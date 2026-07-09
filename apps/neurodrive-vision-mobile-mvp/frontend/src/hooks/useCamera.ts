import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import {
  describeCameraError,
  getCameraStream,
  stopStream,
  type FacingMode,
} from '../lib/camera'

export interface UseCameraResult {
  active: boolean
  facingMode: FacingMode
  error: string | null
  start: (mode?: FacingMode) => Promise<void>
  stop: () => void
  switchCamera: () => Promise<void>
}

export function useCamera(videoRef: RefObject<HTMLVideoElement>): UseCameraResult {
  const [facingMode, setFacingMode] = useState<FacingMode>('user')
  const [active, setActive] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const start = useCallback(
    async (mode?: FacingMode) => {
      const target = mode ?? facingMode
      try {
        setError(null)
        stopStream(streamRef.current)
        const stream = await getCameraStream(target)
        streamRef.current = stream
        const video = videoRef.current
        if (video) {
          video.srcObject = stream
          video.setAttribute('playsinline', 'true')
          await video.play()
        }
        setFacingMode(target)
        setActive(true)
      } catch (err) {
        setError(describeCameraError(err))
        setActive(false)
      }
    },
    [facingMode, videoRef],
  )

  const stop = useCallback(() => {
    stopStream(streamRef.current)
    streamRef.current = null
    const video = videoRef.current
    if (video) video.srcObject = null
    setActive(false)
  }, [videoRef])

  const switchCamera = useCallback(async () => {
    await start(facingMode === 'user' ? 'environment' : 'user')
  }, [facingMode, start])

  // Release the camera when the component unmounts.
  useEffect(() => () => stopStream(streamRef.current), [])

  return { active, facingMode, error, start, stop, switchCamera }
}
