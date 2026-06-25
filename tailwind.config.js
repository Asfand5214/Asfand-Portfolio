/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#15120d", // warm near-black
        panel: "#1d1910",
        ink: "#ece5d8", // warm cream
        muted: "#9a9081", // taupe
        line: "#2b2619",
        accent: "#c8a86e", // muted gold / sand
        accent2: "#a8937a", // soft clay-taupe
        plasma: "#c8a86e",
      },
      fontFamily: {
        display: ["'Fraunces'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
