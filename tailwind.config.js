/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0A6B5C',
        'primary-dark': '#075246',
        ink: '#0F2A27',
        paper: '#F6F8F7',
        dark: '#0F2A27',
        'dark-2': '#111827',
        'dark-3': '#1A2235',
        light: '#F8FAFC',
        muted: '#4F625F',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        display: ['Poppins', 'sans-serif'],
        body: ['Source Sans 3', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
