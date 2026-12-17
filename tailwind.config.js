/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        champagne: {
          50: '#FBF7EE',
          100: '#F6EEDB',
          200: '#EDDDB8',
          300: '#E2C88F',
          400: '#D4AF6A',
          500: '#C9A24E',
          600: '#B3873B',
          700: '#966C2F',
          800: '#7A5427',
          900: '#5E3F1F',
        },
        ivory: {
          50: '#FFFDF8',
          100: '#FDF9F0',
          200: '#FAF3E4',
          300: '#F4EAD5',
        },
        burgundy: {
          50: '#FBF1F2',
          100: '#F5DFE1',
          200: '#E7B7BC',
          300: '#D2868E',
          400: '#B5535F',
          500: '#96323F',
          600: '#7A222E',
          700: '#631722',
          800: '#4E101A',
          900: '#3A0A12',
        },
        beige: {
          100: '#F5EFE6',
          200: '#EAE0CF',
          300: '#DCCEB5',
          400: '#C9B493',
        },
        softblack: {
          DEFAULT: '#141210',
          700: '#2B2723',
          800: '#1E1B18',
          900: '#141210',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
        luxe: '0.18em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out both',
        'slow-zoom': 'slowZoom 14s ease-out forwards',
        shimmer: 'shimmer 3.2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
