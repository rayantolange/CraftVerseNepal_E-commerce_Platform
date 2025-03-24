/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // Include all files in src and its subdirectories
  ],
  theme: {
    extend: {
      colors:{
        "rabbit-red":"#ea2e0e",
      },
    },
  },
  plugins: [],
}