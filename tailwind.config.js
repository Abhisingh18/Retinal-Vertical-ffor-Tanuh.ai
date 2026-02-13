/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          50: '#f0fdfa', // Very light mint/teal background
          100: '#ccfbf1', // Light mint
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6', // Teal
          600: '#0d9488', // Darker teal
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
        },
        primary: '#0d9488', // Teal-600
        secondary: '#14b8a6', // Teal-500
        accent: '#5eead4', // Teal-300
        background: '#f0fdfa', // Teal-50
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
