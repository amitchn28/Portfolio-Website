/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: {
          950: '#0B0D10', // Linear main dark canvas
          900: '#13171D', // Elevated card/panel surface
          850: '#1A2028', // Muted secondary surface
          800: '#222933', // Subtle interactive surface
          700: '#29313B', // Hairline border / hover divider
        },
        cyber: {
          amber: '#8792FF',
          slate: '#29313B',
          mist: '#A1AAB5',
          purple: '#8792FF',
          violet: '#727FF5',
          fuchsia: '#8792FF',
          cyan: '#8792FF',
          emerald: '#34D399',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        cyber: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['Geist Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-amber': '0 1px 2px rgba(0, 0, 0, 0.35)',
        'glow-purple': '0 1px 2px rgba(0, 0, 0, 0.35)',
        'glow-card': '0 8px 24px -4px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};
