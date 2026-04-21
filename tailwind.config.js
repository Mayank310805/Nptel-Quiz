/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Source Sans 3"', 'sans-serif'],
      },
      colors: {
        lagoon: {
          50: '#eefcf8',
          100: '#d5f5ec',
          200: '#aee8da',
          300: '#78d7c2',
          400: '#3fc0a6',
          500: '#16a085',
          600: '#0f7d69',
          700: '#0d6658',
          800: '#0a5148',
          900: '#063d37',
        },
        civic: {
          500: '#2563eb',
          700: '#1d4ed8',
        },
        ember: {
          500: '#f97316',
          600: '#ea580c',
        },
      },
      boxShadow: {
        glow: '0 22px 70px rgba(15, 125, 105, 0.22)',
      },
    },
  },
  plugins: [],
};
