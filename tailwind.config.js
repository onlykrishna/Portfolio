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
        dark: {
          DEFAULT: '#080B0A',
          bg: '#080B0A',
          secondary: '#101512',
          card: '#141B17',
          cardHover: '#18221d',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(183, 243, 74, 0.3)',
        },
        accent: {
          DEFAULT: '#B7F34A',
          lime: '#B7F34A',
          glow: 'rgba(183, 243, 74, 0.18)',
          muted: '#8ec431',
          dark: '#1c2e0e',
        },
        surface: {
          primary: '#F5F7F5',
          secondary: '#A1AAA3',
          muted: '#626C65',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(183, 243, 74, 0.15)',
        'glow': '0 0 30px rgba(183, 243, 74, 0.22)',
        'glow-lg': '0 0 50px rgba(183, 243, 74, 0.3)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'subtle-grid': 'radial-gradient(rgba(183, 243, 74, 0.08) 1px, transparent 1px)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
