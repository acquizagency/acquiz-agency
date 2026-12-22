import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Transitions plus douces pour toutes les classes "transition-*"
      transitionDuration: { DEFAULT: "350ms" },
      transitionTimingFunction: { DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)" },
      colors: {
        cream: "#FBF9F1",
        charcoal: "#332D2D",
      },
      fontFamily: {
        display: ["var(--font-onest)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
