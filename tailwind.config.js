/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        deep: {
          950: '#050B14',
          900: '#0C1826',
          800: '#132234',
          700: '#1B2F45',
          600: '#26405C',
        },
        teal: {
          glow: '#49E3C4',
          dim: '#2A8C79',
        },
        brass: {
          DEFAULT: '#D6A756',
          dim: '#8A6E3C',
        },
        ink: {
          primary: '#EAF3FA',
          muted: '#7C93AA',
          faint: '#4A5D71',
        },
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(73, 227, 196, 0.35)',
        'glow-sm': '0 0 12px rgba(73, 227, 196, 0.25)',
        brass: '0 0 20px rgba(214, 167, 86, 0.3)',
      },
      backgroundImage: {
        'sonar-grid': 'repeating-linear-gradient(180deg, rgba(73,227,196,0.05) 0px, rgba(73,227,196,0.05) 1px, transparent 1px, transparent 48px)',
      },
      keyframes: {
        'ping-slow': {
          '0%': { transform: 'scale(1)', opacity: '0.6' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        'rise-in': {
          '0%': { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'bob': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'ping-slow': 'ping-slow 2.2s cubic-bezier(0,0,0.2,1) infinite',
        'rise-in': 'rise-in 0.45s ease-out both',
        'bob': 'bob 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

