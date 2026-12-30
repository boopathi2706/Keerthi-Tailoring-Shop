/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#B07F4E',
          light: '#C99E72',
          dark: '#8F6439',
        },
        sage: {
          DEFAULT: '#889D7A',
          light: '#A4B797',
          dark: '#6D8160',
        },
        peach: {
          DEFAULT: '#F2B3A4',
          light: '#F8D5CC',
          dark: '#DE9584',
        },
        ivory: {
          DEFAULT: '#FAF8F3',
          warm: '#F3EFE6',
        },
        charcoal: {
          DEFAULT: '#292923',
          muted: '#57574E',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(41, 41, 35, 0.08)',
        card: '0 14px 40px -15px rgba(41, 41, 35, 0.1)',
        nav: '0 12px 32px -8px rgba(41, 41, 35, 0.14)',
      },
    },
  },
  plugins: [],
};
