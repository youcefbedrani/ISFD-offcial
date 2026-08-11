/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dbe7fe',
          200: '#bfd4fe',
          300: '#93b4fd',
          400: '#6090fa',
          500: '#3b6df6',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#172554',
          950: '#0a1330',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        isfd: {
          navy: '#1B3A5F',
          gold: '#C9A227',
          'navy-light': '#24496F',
          'navy-dark': '#12283F',
          'gold-light': '#DDBB4A',
          'gold-dark': '#A8871E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
