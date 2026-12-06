/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: 'var(--accent)',
          secondary: 'var(--accent-2)',
          ink: 'var(--accent-ink)',
          contrast: 'var(--accent-contrast)',
          glow: 'var(--accent-glow)',
        },
        surface: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 16px var(--accent-glow)',
        'glow': '0 0 32px var(--accent-glow)',
        'glow-lg': '0 0 54px var(--accent-glow)',
      },
    },
  },
  plugins: [],
}
