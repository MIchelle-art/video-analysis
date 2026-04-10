/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        semir: {
          DEFAULT: '#FF6B35',
          light: '#FF8A5E',
          dark: '#E5511D'
        }
      }
    },
  },
  plugins: [],
};
