/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        letter: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        midnight: {
          950: '#070b18',
          900: '#0b1226',
          800: '#121b38',
        },
        ivory: {
          100: '#f5efe6',
          200: '#e7dfd2',
        },
        lavender: {
          200: '#d4cce8',
          300: '#b8aed8',
          400: '#978bbd',
        },
        champagne: {
          300: '#e8d2a0',
          400: '#d8b878',
          500: '#bfa062',
        },
      },
    },
  },
  plugins: [],
};
