import * as tf from '@tensorflow/tfjs'
import * as cocoSsd from '@tensorflow-models/coco-ssd'

export interface Detection {
  /** [x, y, width, height] in the video's intrinsic pixel coordinates. */
  bbox: [number, number, number, number]
  label: string
  score: number
}

let modelPromise: Promise<cocoSsd.ObjectDetection> | null = null

/**
 * Loads COCO-SSD once and caches the promise. Runs in the browser via the
 * WebGL backend bundled with @tensorflow/tfjs — no data leaves the device.
 */
export function loadModel(): Promise<cocoSsd.ObjectDetection> {
  if (!modelPromise) {
    modelPromise = tf.ready().then(() => cocoSsd.load({ base: 'lite_mobilenet_v2' }))
  }
  return modelPromise
}

export async function detectObjects(
  model: cocoSsd.ObjectDetection,
  video: HTMLVideoElement,
  minConfidence: number,
): Promise<Detection[]> {
  const predictions = await model.detect(video)
  return predictions
    .filter((p) => p.score >= minConfidence)
    .map((p) => ({
      bbox: p.bbox as [number, number, number, number],
      label: p.class,
      score: p.score,
    }))
}
