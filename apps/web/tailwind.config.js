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
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        'surface-muted': 'var(--color-surface-muted)',
        ink: 'var(--color-text)',
        'ink-muted': 'var(--color-text-muted)',
        line: 'var(--color-border)',
        accent: 'var(--color-accent)',
        'accent-hover': 'var(--color-accent-hover)',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        display: ['var(--font-heading)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        showcase: ['var(--font-showcase)', 'Outfit', 'sans-serif'],
        tech: ['var(--font-accent)', 'Geist Mono', 'JetBrains Mono', 'monospace'],
        mono: ['var(--font-accent)', 'Geist Mono', 'JetBrains Mono', 'monospace'],
        handwriting: ['Caveat', 'Kalam', 'cursive'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
    },
  },
  plugins: [],
};
