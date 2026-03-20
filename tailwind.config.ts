import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Background layers
        void:           '#080810',
        deep:           '#0d0d1a',
        stone:          '#141428',
        'stone-light':  '#1e1e3a',
        border:         '#2a2a4a',
        'border-dim':   '#1a1a30',

        // Text colors
        parchment:        '#e8d5a3',
        'parchment-dim':  '#b8a573',
        'parchment-ghost':'#6a5a33',

        // Accents
        gold:          '#c9a84c',
        'gold-bright': '#f0c060',
        'gold-dim':    '#7a6020',
        'gold-glow':   'rgba(201,168,76,0.15)',

        // Game state
        hp:            '#16a34a',
        'hp-warn':     '#ca8a04',
        'hp-danger':   '#dc2626',
        mp:            '#7c3aed',
        'mp-light':    '#a855f7',
        xp:            '#c9a84c',

        // Boss / Combat
        boss:          '#dc2626',
        'boss-dark':   '#7f1d1d',
        magic:         '#7c3aed',
        poison:        '#16a34a',
        debug:         '#0ea5e9',

        // Feedback
        success:       '#22c55e',
        warning:       '#f59e0b',
        info:          '#38bdf8',
      },

      fontFamily: {
        display: ['Cinzel', 'serif'],
        body:    ['Crimson Pro', 'serif'],
        ui:      ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'game-xs':  ['11px', { lineHeight: '1.4' }],
        'game-sm':  ['13px', { lineHeight: '1.6' }],
        'game-md':  ['16px', { lineHeight: '1.7' }],
        'game-lg':  ['18px', { lineHeight: '1.8' }],
        'game-xl':  ['22px', { lineHeight: '1.3' }],
        'game-2xl': ['32px', { lineHeight: '1.1' }],
      },

      animation: {
        'title-pulse':    'titlePulse 3s ease-in-out infinite',
        'map-pulse':      'mapPulse 2s ease-in-out infinite',
        'torch-flicker':  'torchFlicker 3s ease-in-out infinite alternate',
        'loot-glow':      'lootGlow 2s ease-in-out infinite',
        'boss-pulse':     'bossPulse 1s ease-in-out infinite',
        'fade-in':        'fadeIn 0.3s ease',
        'fade-up':        'fadeUp 0.4s ease',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'screen-shake':   'screenShake 0.35s ease',
      },

      keyframes: {
        titlePulse: {
          '0%, 100%': { textShadow: '0 0 40px rgba(201,168,76,0.4)' },
          '50%':      { textShadow: '0 0 80px rgba(201,168,76,0.8), 0 0 120px rgba(201,168,76,0.3)' },
        },
        mapPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.4)' },
          '50%':      { boxShadow: '0 0 0 4px rgba(201,168,76,0)' },
        },
        torchFlicker: {
          '0%':   { boxShadow: 'inset 0 0 0 0 transparent' },
          '25%':  { boxShadow: 'inset 0 0 12px 0 rgba(201,168,76,0.06)' },
          '75%':  { boxShadow: 'inset 0 0 6px 0 rgba(201,168,76,0.03)' },
          '100%': { boxShadow: 'inset 0 0 8px 0 rgba(201,168,76,0.05)' },
        },
        lootGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(201,168,76,0.3)' },
          '50%':      { boxShadow: '0 0 20px rgba(201,168,76,0.7)' },
        },
        bossPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(220,38,38,0.5)' },
          '50%':      { boxShadow: '0 0 24px rgba(220,38,38,0.9)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { transform: 'translateX(110%)' },
          to:   { transform: 'translateX(0)' },
        },
        screenShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px)' },
          '40%': { transform: 'translateX(5px)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(3px)' },
        },
      },

      gridTemplateColumns: {
        'game-layout': '220px 1fr 200px',
      },

      gridTemplateRows: {
        'game-layout': '48px 1fr 52px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
} satisfies Config
