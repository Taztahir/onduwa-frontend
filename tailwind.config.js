/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#fc4c00', // Onduwa Orange
          light: '#ff6e2e',
          dark: '#c43a00',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '8px': '8px',
      },
    },
  },
  plugins: [],
}
