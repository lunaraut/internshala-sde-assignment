/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#008bdc',
          dark: '#0071b3',
          light: '#e8f4fb',
        },
        success: '#00a500',
        ink: {
          DEFAULT: '#1f2937',
          muted: '#6b7280',
          subtle: '#9ca3af',
        },
        surface: '#f7fbff',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        cardHover: '0 6px 18px rgba(0,0,0,0.08)',
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
