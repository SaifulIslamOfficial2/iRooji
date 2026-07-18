/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Hind Siliguri', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
        bangla: ['Noto Sans Bengali', 'sans-serif'],
      },
      colors: {
        primary: {
          50:  '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',  // ← emerald brand
          600: '#059669',
          700: '#0F766E',  // ← teal brand
          800: '#115E59',
          900: '#134E4A',
          950: '#042F2E',
        },
        lime: {
          400: '#34D399',
          500: '#10B981',
          600: '#0F766E',
        },
        neutral: {
          100: '#F9FAFB',
          200: '#E5E7EB',  // ← demo border gray
          700: '#134E4A',
          800: '#115E59',  // ← brand teal dark
          900: '#111827',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0,0,0,0.05), 0 10px 20px -2px rgba(0,0,0,0.03)',
        'card': '0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.04)',
        'lime': '0 4px 20px -4px rgba(16,185,129,0.4)',
        'emerald-glow': '0 8px 30px -6px rgba(16,185,129,0.45)',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: false,
    base: false,
    styled: true,
    utils: true,
    logs: false,
  },
};
