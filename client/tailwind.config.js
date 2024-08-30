/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        skin: 'rgba(255, 196, 192, 0.5)',       // Skin with 50% opacity
        lightPink: 'rgba(252, 221, 242, 0.5)',  // Light pink with 50% opacity
        lightBlue: 'rgba(202, 225, 255, 0.5)',  // Light blue with 50% opacity
        purpleG: 'rgba(194, 187, 255, 0.5)',     // Purple with 50% opacity
        seaGreen: 'rgba(158, 249, 223, 0.5)',   // Seagreen with 50% opacity
      },

    },
  },
  plugins: [],
}

