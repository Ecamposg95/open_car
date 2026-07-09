import type { ModelStatus } from '../hooks/useObjectDetection'
import type { FacingMode } from '../lib/camera'
import type { Detection } from '../lib/detection'

interface Props {
  modelStatus: ModelStatus
  facingMode: FacingMode
  fps: number
  objectCount: number
  paused: boolean
  debug: boolean
  detections: Detection[]
  error: string | null
}

const MODEL_LABEL: Record<ModelStatus, string> = {
  idle: 'Idle',
  loading: 'Loading…',
  ready: 'Ready',
  error: 'Error',
}

function Metric({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div className="rounded-lg bg-panel-2 px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-gray-500">{label}</div>
      <div className={`font-mono text-sm font-semibold ${accent ?? 'text-white'}`}>{value}</div>
    </div>
  )
}

export function StatusPanel({
  modelStatus,
  facingMode,
  fps,
  objectCount,
  paused,
  debug,
  detections,
  error,
}: Props) {
  const modelAccent =
    modelStatus === 'ready' ? 'text-ok' : modelStatus === 'error' ? 'text-critical' : 'text-warning'

  return (
    <div className="rounded-xl bg-panel p-3">
      <div className="grid grid-cols-3 gap-2">
        <Metric label="Model" value={MODEL_LABEL[modelStatus]} accent={modelAccent} />
        <Metric label="Camera" value={facingMode === 'user' ? 'Front' : 'Rear'} />
        <Metric label="FPS" value={String(fps)} accent="text-cyan" />
        <Metric label="Objects" value={String(objectCount)} />
        <Metric
          label="Mode"
          value={paused ? 'Paused' : 'Active'}
          accent={paused ? 'text-warning' : 'text-ok'}
        />
        <Metric label="Confidence" value="≥ 55%" />
      </div>

      {error && (
        <p className="mt-2 rounded-lg border border-critical/40 bg-critical/10 px-3 py-2 text-xs text-critical">
          {error}
        </p>
      )}

      {debug && (
        <div className="mt-2 max-h-32 overflow-auto rounded-lg bg-graphite p-2 font-mono text-[11px] text-gray-400">
          {detections.length === 0 ? (
            <div>— no detections —</div>
          ) : (
            detections.map((d, i) => (
              <div key={i}>
                {d.label} · {Math.round(d.score * 100)}% · [
                {d.bbox.map((n) => Math.round(n)).join(', ')}]
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
