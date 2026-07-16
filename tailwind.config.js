/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fcf8f9',
          100: '#faeff2',
          200: '#f5dfe5',
          300: '#eec5cf',
          400: '#e3a1b2',
          500: '#d57890',
          600: '#c25571',
          700: '#a33f57',
          800: '#87364a',
          900: '#713040',
        },
        gold: {
          50: '#fffbf0',
          100: '#fef5d6',
          200: '#fce6a8',
          300: '#f9d271',
          400: '#f6be3e',
          500: '#f1a51a',
          600: '#d98212',
          700: '#b45d13',
          800: '#924816',
          900: '#783b15',
        },
        ivory: '#fdfbf8',
        ink: '#1c1b1f',
        charcoal: '#333236'
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        glow: '0 0 20px rgba(246, 190, 62, 0.2)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    }
  },
  plugins: []
};