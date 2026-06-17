/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#060D1E',
          900: '#0D1B3E',
          800: '#112248',
          700: '#1B3575',
          600: '#1E3A6E',
          500: '#2A4A8A',
        },
        gold: {
          700: '#A07820',
          600: '#B08C28',
          500: '#C9A030',
          400: '#D4AE45',
          300: '#E8C968',
        },
      },
      animation: {
        'bounce-dot': 'bounce 1s infinite',
      },
    },
  },
  plugins: [],
}
