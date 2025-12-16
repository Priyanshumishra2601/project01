/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F15D2B',
        secondary: '#0b2040',
        charcol: '#0b2040',
        'light-gray': '#d1d5db',
        border: '#F15D2B',
      },
      fontFamily: {
        'island': ['Island Moments', 'cursive'],
        'halant': ['Halant', 'serif'],
        'instrument': ['Instrument Sans', 'sans-serif'],
      },
      fontSize: {
        'fs-12': '12px',
        'fs-14': '14px',
        'fs-16': '16px',
        'fs-18': '18px',
        'fs-20': '20px',
        'fs-22': '22px',
        'fs-24': '24px',
        'fs-28': '28px',
        'fs-32': '32px',
        'fs-40': '40px',
        'fs-44': '44px',
        'fs-56': '56px',
        'fs-64': '64px',
        'fs-80': '80px',
      },
      animation: {
        'spin-reverse': 'spin 20s linear infinite reverse',
      },
      height: {
        'screen': '100vh',
        '100dvh': '100dvh',
      },
    },
  },
  plugins: [],
}

