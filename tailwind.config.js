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
        // Exact ANB Brand Colors extracted from logo.png
        anb: {
          blue: {
            DEFAULT: '#0E75C6',
            light: '#3894DB',
            dark: '#0A5A9A',
            50: '#EBF4FC',
            100: '#D6EAF8',
            500: '#0E75C6',
            600: '#0B64AB',
            700: '#09538F',
          },
          red: {
            DEFAULT: '#E91B27',
            light: '#F04C56',
            dark: '#C7121D',
            50: '#FDE8E9',
            100: '#FCD1D4',
            500: '#E91B27',
            600: '#C7121D',
            700: '#A30D16',
          },
          yellow: {
            DEFAULT: '#FDD504',
            light: '#FEE03B',
            dark: '#D4B202',
            50: '#FFFDE6',
            100: '#FFFACC',
            500: '#FDD504',
            600: '#D4B202',
            700: '#AB8F01',
          }
        },
        cream: {
          50: '#fdfbf7',
          100: '#faf7f2',
          200: '#f4efe6',
          300: '#eae2d4',
          400: '#ded3bf',
          500: '#cfbe9f',
        },
        background: {
          light: '#faf7f2',
          dark: '#000000',
        },
        surface: {
          light: '#ffffff',
          dark: '#09090b',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
  plugins: [],
}
