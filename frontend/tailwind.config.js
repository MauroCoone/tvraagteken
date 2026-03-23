/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'obviously-regular': ['ObviouslyRegular'],
        'obviously-compressed': ['ObviouslyCompressed'],
      },
    },
  },
  plugins: [],
}
