/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F0F6F3',
          100: '#DDE9E4',
          200: '#BDD5CC',
          300: '#8FB9AA',
          400: '#5F9983',
          500: '#3D7C66',
          600: '#2A614F',
          700: '#1F4C3E',
          800: '#153D32', // Brand Primary
          900: '#0E2821',
          950: '#071612',
        },
        ivory: {
          50: '#FCFBF8',
          100: '#FAF8F3',
          200: '#F5F2E9', // Brand Canvas
          300: '#ECE6D6',
          400: '#DDD4BF',
          500: '#C8BA9C',
        },
        sage: {
          50: '#F5F8F4',
          100: '#E8EFE6',
          200: '#D5E0D0',
          300: '#B8C8B0', // Brand Accent
          400: '#9BB192',
          500: '#7F9975',
          600: '#647D5C',
          700: '#4D6247',
        },
        gold: {
          50: '#FAF7F0',
          100: '#F4EEDE',
          200: '#E8DDBE',
          300: '#DAC798',
          400: '#C7A96B', // Brand Detail / Milestone
          500: '#B59350',
          600: '#96763A',
          700: '#74592B',
        },
        charcoal: {
          50: '#F6F7F7',
          100: '#E7EAE9',
          200: '#CCD3D1',
          300: '#A4B1AE',
          400: '#778B86',
          500: '#556763',
          600: '#42514D',
          700: '#35413E',
          800: '#26312D', // Brand Text
          900: '#19201E',
          950: '#0E1311',
        }
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        'site': '1280px',
      },
      boxShadow: {
        'subtle': '0 2px 8px -2px rgba(21, 61, 50, 0.05), 0 4px 16px -4px rgba(21, 61, 50, 0.08)',
        'elevated': '0 12px 32px -8px rgba(21, 61, 50, 0.12), 0 4px 12px -2px rgba(21, 61, 50, 0.06)',
        'glow-gold': '0 0 24px -4px rgba(199, 169, 107, 0.35)',
      }
    },
  },
  plugins: [],
}
