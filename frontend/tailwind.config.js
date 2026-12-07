/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
      },
      colors: {
        sage: {
          50: '#F4F8F5',
          100: '#E7F0EA',
          200: '#CFE1D6',
          300: '#ABCAB7',
          400: '#7FAE93',
          500: '#5C8F73',
          600: '#49745C',
          700: '#3B5E4B',
          800: '#304C3D',
          900: '#273F33',
        },
        tealcalm: {
          50: '#F1F8F8',
          100: '#DFEFEF',
          200: '#C0DFDF',
          300: '#94C7C8',
          400: '#62A7A9',
          500: '#438C8F',
          600: '#357275',
          700: '#2D5C5F',
        },
        mistblue: {
          50: '#F3F7FA',
          100: '#E5EEF5',
          200: '#C8DCEB',
          400: '#76A4C6',
          500: '#5386AD',
          600: '#416D91',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(30, 48, 42, 0.06), 0 2px 8px -2px rgba(30, 48, 42, 0.04)',
        'soft-lg': '0 22px 50px -15px rgba(30, 48, 42, 0.09), 0 4px 16px -4px rgba(30, 48, 42, 0.04)',
        float: '0 16px 36px -12px rgba(45, 76, 65, 0.12), 0 4px 12px -2px rgba(45, 76, 65, 0.05)',
      },
    },
  },
  plugins: [],
}
