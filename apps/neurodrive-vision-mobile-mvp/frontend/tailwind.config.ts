import type { Config } from 'tailwindcss'

// Dark industrial cockpit / automotive AI aesthetic.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: '#0b0f14',
        panel: '#121820',
        'panel-2': '#1a2230',
        electric: '#2f6bff',
        cyan: '#22d3ee',
        warning: '#f59e0b',
        critical: '#ef4444',
        ok: '#10b981',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
