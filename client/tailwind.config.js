/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#3250a8",
          light: "#9cc2f1"
        }
      }
    },
  },
  plugins: [],
};
