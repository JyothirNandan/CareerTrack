/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#12263f',
        muted: '#667085',
        line: '#e7e9ee',
        canvas: '#f6f7f9',
        brand: '#163a5f',
      },
      boxShadow: {
        card: '0 1px 2px rgba(18, 38, 63, 0.04)',
      },
    },
  },
  plugins: [],
};
