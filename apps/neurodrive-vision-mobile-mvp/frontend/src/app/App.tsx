import { useCallback, useRef, useState } from 'react'
import { CameraView } from '../components/CameraView'
import { DetectionControls } from '../components/DetectionControls'
import { DetectionOverlay } from '../components/DetectionOverlay'
import { LandingHero } from '../components/LandingHero'
import { StatusPanel } from '../components/StatusPanel'
import { useCamera } from '../hooks/useCamera'
import { useFPS } from '../hooks/useFPS'
import { useObjectDetection } from '../hooks/useObjectDetection'
import type { Detection } from '../lib/detection'

const MIN_CONFIDENCE = 0.55

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)
  const [debug, setDebug] = useState(false)
  const [objectCount, setObjectCount] = useState(0)

  const camera = useCamera(videoRef)
  const { fps, tick, reset: resetFps } = useFPS()

  const handleFrame = useCallback(
    (detections: Detection[]) => {
      tick()
      setObjectCount(detections.length)
    },
    [tick],
  )

  const { status, detections } = useObjectDetection({
    videoRef,
    enabled: started && camera.active && !paused,
    minConfidence: MIN_CONFIDENCE,
    onFrame: handleFrame,
  })

  const handleStart = useCallback(async () => {
    await camera.start()
    setStarted(true)
  }, [camera])

  const handleStop = useCallback(() => {
    camera.stop()
    resetFps()
    setObjectCount(0)
    setPaused(false)
    setStarted(false)
  }, [camera, resetFps])

  if (!started) {
    return <LandingHero onStart={handleStart} error={camera.error} />
  }

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col gap-3 p-3">
      <header className="flex items-center justify-between px-1">
        <div>
          <h1 className="text-sm font-bold text-white">
            NeuroDrive <span className="text-electric">Vision</span> Mobile
          </h1>
          <p className="text-[10px] uppercase tracking-[0.2em] text-cyan">
            Real-time Mobile Perception
          </p>
        </div>
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            paused ? 'bg-warning' : 'animate-pulse bg-ok'
          }`}
        />
      </header>

      <div className="relative overflow-hidden rounded-2xl bg-black">
        <CameraView videoRef={videoRef} />
        <DetectionOverlay
          videoRef={videoRef}
          canvasRef={canvasRef}
          detections={detections}
        />
        {status === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm text-cyan">
            Loading vision model…
          </div>
        )}
      </div>

      <StatusPanel
        modelStatus={status}
        facingMode={camera.facingMode}
        fps={fps}
        objectCount={objectCount}
        paused={paused}
        debug={debug}
        detections={detections}
        error={camera.error}
      />

      <DetectionControls
        paused={paused}
        debug={debug}
        onTogglePause={() => setPaused((p) => !p)}
        onSwitchCamera={() => camera.switchCamera()}
        onToggleDebug={() => setDebug((d) => !d)}
        onStop={handleStop}
      />
    </div>
  )
}
