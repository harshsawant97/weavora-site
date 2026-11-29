import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "rgb(var(--cream) / <alpha-value>)",
        ivory: "rgb(var(--ivory) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
        forest: "rgb(var(--forest) / <alpha-value>)",
        earth: "rgb(var(--earth) / <alpha-value>)",
        terracotta: "rgb(var(--terracotta) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        charcoal: "rgb(var(--charcoal) / <alpha-value>)",
        white: "rgb(var(--white) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      maxWidth: {
        content: "1360px",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        organic: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
