/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/*.{js,ts,jsx,tsx}"  // <--- Added this extra safety net
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}