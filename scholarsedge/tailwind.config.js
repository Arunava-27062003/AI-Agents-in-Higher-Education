/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2fb',
          100: '#d5e0f4',
          200: '#adc1ea',
          300: '#7599d9',
          400: '#4a74c8',
          500: '#2d56b0',
          600: '#1e3f93',
          700: '#1B3575',
          800: '#162c62',
          900: '#0F1E44',
          950: '#080f22',
        },
        gold: {
          300: '#f5d87a',
          400: '#f0c842',
          500: '#C9A030',
          600: '#a07820',
          700: '#7a5a14',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
