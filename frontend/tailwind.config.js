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
        brand: {
          50: '#F2F8F5',
          100: '#E4F1EB',
          200: '#C8E3D7',
          300: '#9FC9B5',
          400: '#6FA88E',
          500: '#46876A',
          600: '#2F6C52',
          700: '#235540',
          800: '#1B4433',
          900: '#143527',
          950: '#0B2017',
          deep: '#113123',
          darkest: '#091A13',
        },
        sage: {
          50: '#F6F9F7',
          100: '#ECF3EF',
          200: '#DDEAE2',
          300: '#C5DDD0',
          400: '#A4C6B5',
        },
        mint: {
          light: '#F2F8F5',
          DEFAULT: '#EAF3EE',
          dark: '#C8E3D7',
          accent: '#A7D7C5',
        },
        gold: {
          light: '#FFFFFF',
          DEFAULT: '#EAF3EE',
          dark: '#C8E3D7',
        }
      },
      borderRadius: {
        'arch': '120px 120px 16px 16px',
        'arch-sm': '90px 90px 12px 12px',
        'arch-lg': '180px 180px 24px 24px',
        'arch-full': '999px 999px 16px 16px',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'sans-serif'],
      },
      boxShadow: {
        'arch': '0 20px 40px -15px rgba(17, 49, 35, 0.25)',
        'glow-green': '0 0 25px rgba(35, 85, 64, 0.35)',
      }
    },
  },
  plugins: [],
}
