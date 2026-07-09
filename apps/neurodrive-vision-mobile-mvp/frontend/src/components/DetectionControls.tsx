interface Props {
  paused: boolean
  debug: boolean
  onTogglePause: () => void
  onSwitchCamera: () => void
  onToggleDebug: () => void
  onStop: () => void
}

const baseBtn =
  'flex-1 rounded-lg px-3 py-3 text-xs font-semibold uppercase tracking-wide transition active:scale-[0.97]'

export function DetectionControls({
  paused,
  debug,
  onTogglePause,
  onSwitchCamera,
  onToggleDebug,
  onStop,
}: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onTogglePause}
          className={`${baseBtn} ${
            paused ? 'bg-ok text-black' : 'bg-electric text-white'
          }`}
        >
          {paused ? 'Resume Detection' : 'Pause Detection'}
        </button>
        <button
          type="button"
          onClick={onSwitchCamera}
          className={`${baseBtn} bg-panel-2 text-gray-100`}
        >
          Switch Camera
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onToggleDebug}
          className={`${baseBtn} ${
            debug ? 'bg-cyan text-black' : 'bg-panel-2 text-gray-100'
          }`}
        >
          Debug Mode
        </button>
        <button
          type="button"
          onClick={onStop}
          className={`${baseBtn} border border-critical/50 bg-transparent text-critical`}
        >
          Stop Camera
        </button>
      </div>
    </div>
  )
}
