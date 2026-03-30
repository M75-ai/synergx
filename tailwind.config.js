/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#7C3AED',
        secondary: '#EC4899',
        light: '#F8F7FF',
        dark: '#1E1B4B',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #7C3AED, #EC4899)',
        'gradient-soft': 'linear-gradient(135deg, #EDE9FE, #FCE7F3)',
      },
    },
  },
  plugins: [],
}