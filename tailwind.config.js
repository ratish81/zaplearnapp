/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  // NOTE: Update this to include the paths to all of your component files.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#335EF7",
        secondary: "#9E9E9E",
        input: "#F2F2F7",
        black: "#000623",
        dark: "#1A1F39",
        red: "#FF4D67",
      },
    },
  },
  plugins: [],
};
