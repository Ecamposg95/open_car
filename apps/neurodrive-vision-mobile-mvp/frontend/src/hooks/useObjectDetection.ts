import { useEffect, useRef, useState, type RefObject } from 'react'
import { detectObjects, loadModel, type Detection } from '../lib/detection'

export type ModelStatus = 'idle' | 'loading' | 'ready' | 'error'

interface Options {
  videoRef: RefObject<HTMLVideoElement>
  enabled: boolean
  minConfidence?: number
  onFrame?: (detections: Detection[]) => void
}

interface Result {
  status: ModelStatus
  detections: Detection[]
}

/**
 * Loads the model lazily the first time detection is enabled, then runs an
 * inference loop driven by requestAnimationFrame. Only one inference is in
 * flight at a time. When disabled, the last detections remain frozen on screen.
 */
export function useObjectDetection({
  videoRef,
  enabled,
  minConfidence = 0.55,
  onFrame,
}: Options): Result {
  const [status, setStatus] = useState<ModelStatus>('idle')
  const [detections, setDetections] = useState<Detection[]>([])

  const modelRef = useRef<Awaited<ReturnType<typeof loadModel>> | null>(null)
  const rafRef = useRef<number | null>(null)
  const runningRef = useRef(false)

  // Keep loop-internal values fresh without restarting the loop effect.
  const enabledRef = useRef(enabled)
  const confidenceRef = useRef(minConfidence)
  const onFrameRef = useRef(onFrame)
  enabledRef.current = enabled
  confidenceRef.current = minConfidence
  onFrameRef.current = onFrame

  // Load the model the first time detection becomes enabled.
  useEffect(() => {
    let cancelled = false
    if (enabled && !modelRef.current) {
      setStatus((s) => (s === 'idle' || s === 'error' ? 'loading' : s))
      loadModel()
        .then((model) => {
          if (!cancelled) {
            modelRef.current = model
            setStatus('ready')
          }
        })
        .catch(() => {
          if (!cancelled) setStatus('error')
        })
    }
    return () => {
      cancelled = true
    }
  }, [enabled])

  // Inference loop.
  useEffect(() => {
    const loop = async () => {
      const video = videoRef.current
      const model = modelRef.current
      if (
        enabledRef.current &&
        model &&
        video &&
        video.readyState >= 2 &&
        !runningRef.current
      ) {
        runningRef.current = true
        try {
          const results = await detectObjects(model, video, confidenceRef.current)
          setDetections(results)
          onFrameRef.current?.(results)
        } catch {
          // Transient inference errors (e.g. detached video) are ignored.
        } finally {
          runningRef.current = false
        }
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [videoRef])

  return { status, detections }
}
