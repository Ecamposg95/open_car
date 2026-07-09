export type FacingMode = 'user' | 'environment'

/**
 * Requests a camera stream. Requires a secure context (HTTPS or localhost);
 * otherwise `navigator.mediaDevices` is undefined.
 */
export async function getCameraStream(facingMode: FacingMode): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('CAMERA_UNSUPPORTED')
  }
  return navigator.mediaDevices.getUserMedia({
    video: {
      facingMode,
      width: { ideal: 1280 },
      height: { ideal: 720 },
    },
    audio: false,
  })
}

export function stopStream(stream: MediaStream | null | undefined): void {
  stream?.getTracks().forEach((track) => track.stop())
}

export function describeCameraError(error: unknown): string {
  if (error instanceof DOMException) {
    switch (error.name) {
      case 'NotAllowedError':
      case 'SecurityError':
        return 'Permiso de cámara denegado. Habilítalo en el navegador.'
      case 'NotFoundError':
      case 'OverconstrainedError':
        return 'No se encontró una cámara compatible en el dispositivo.'
      case 'NotReadableError':
        return 'La cámara está en uso por otra aplicación.'
      default:
        return `Error de cámara: ${error.name}`
    }
  }
  if (error instanceof Error && error.message === 'CAMERA_UNSUPPORTED') {
    return 'Este navegador no soporta acceso a cámara (requiere HTTPS).'
  }
  return 'No se pudo acceder a la cámara.'
}
