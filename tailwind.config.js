/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF5A1F',
        'primary-dark': '#E04A12',
        dark: '#0E0E0E',
        'dark-2': '#151515',
        'dark-3': '#1E1E1E',
        light: '#EDEDEA',
        muted: '#6B7280',
      },
      fontFamily: {
        display: ['Instrument Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
