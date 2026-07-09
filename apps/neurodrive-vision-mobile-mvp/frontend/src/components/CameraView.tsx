import { type RefObject } from 'react'

interface Props {
  videoRef: RefObject<HTMLVideoElement>
}

/**
 * Renders the live camera <video>. The stream is attached by useCamera; this
 * component only owns the element. `height: auto` keeps the intrinsic aspect
 * ratio so the overlay canvas maps 1:1.
 */
export function CameraView({ videoRef }: Props) {
  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      playsInline
      className="block h-auto w-full"
    />
  )
}
