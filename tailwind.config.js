/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["DM Sans", "system-ui", "sans-serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      colors: {
        wellness: {
          cream:       "#faf8f4",
          parchment:   "#f4f0e8",
          mist:        "#eef2ed",
          sageLight:   "#dce8d8",
          sage:        "#a8c5a0",
          sageMid:     "#7aaa6e",
          forest:      "#3d6b44",
          deepForest:  "#2a4a30",
          moss:        "#1e3524",
          earth:       "#6b5744",
          clay:        "#9c7b65",
          sand:        "#c4a882",
          gold:        "#c9a84c",
        },
      },
      animation: {
        "breathe":     "breathe 7s ease-in-out infinite",
        "drift":       "drift 9s ease-in-out infinite",
        "fade-up":     "fade-up 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "fade-in":     "fade-in 0.8s ease forwards",
        "pulse-soft":  "pulse-soft 3s ease-in-out infinite",
        "float-slow":  "float-slow 12s ease-in-out infinite",
        "float-med":   "float-med 8s ease-in-out infinite",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1) translateY(0)" },
          "50%":       { transform: "scale(1.018) translateY(-6px)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "33%":       { transform: "translateY(-12px) rotate(1deg)" },
          "66%":       { transform: "translateY(-5px) rotate(-0.5deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%":       { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%":       { transform: "translate(8px,-15px) scale(1.02)" },
          "66%":       { transform: "translate(-5px,-8px) scale(0.98)" },
        },
        "float-med": {
          "0%, 100%": { transform: "translate(0,0) rotate(0deg)" },
          "50%":       { transform: "translate(-10px,-20px) rotate(3deg)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
