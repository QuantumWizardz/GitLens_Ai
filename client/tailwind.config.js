/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#09090B',
        surface: '#18181B',
        'surface-elevated': '#1C1C1F',
        border: '#27272A',
        'border-subtle': '#1F1F22',
        'text-primary': '#FAFAFA',
        'text-secondary': '#A1A1AA',
        'text-muted': '#71717A',
        'accent-blue': '#3B82F6',
        'accent-green': '#22C55E',
        'accent-yellow': '#EAB308',
        'accent-red': '#EF4444',
        'accent-purple': '#A855F7',
        'accent-orange': '#F97316',
      },
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
}
