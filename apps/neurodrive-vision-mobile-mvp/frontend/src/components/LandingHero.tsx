interface Props {
  onStart: () => void
  error: string | null
}

export function LandingHero({ onStart, error }: Props) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-6 py-12 text-center">
      <div className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-cyan">
        OpenDrive Platform
      </div>

      <h1 className="text-3xl font-bold text-white sm:text-4xl">
        NeuroDrive <span className="text-electric">Vision</span> Mobile
      </h1>
      <p className="mt-2 text-sm font-medium text-cyan">Mobile Vision MVP</p>

      <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-300">
        Use your phone as a real-time perception sensor. Detect objects, visualize
        bounding boxes and validate the first vision layer of OpenDrive Platform.
      </p>

      <button
        type="button"
        onClick={onStart}
        className="mt-8 w-full max-w-xs rounded-xl bg-electric px-6 py-4 text-base font-semibold text-white shadow-lg shadow-electric/20 transition active:scale-[0.98]"
      >
        Start Camera
      </button>

      <p className="mt-4 max-w-xs text-xs text-gray-500">
        El video se procesa localmente en tu navegador. No se envía a ningún servidor.
      </p>

      {error && (
        <p className="mt-6 max-w-xs rounded-lg border border-critical/40 bg-critical/10 px-4 py-3 text-xs text-critical">
          {error}
        </p>
      )}
    </div>
  )
}
