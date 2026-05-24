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
          DEFAULT: '#DC2626',
          dark: '#B91C1C',
          darker: '#7F1D1D',
        },
        dark: {
          DEFAULT: '#111827',
          light: '#1F2937',
        }
      },
    },
  },
  plugins: [],
}
