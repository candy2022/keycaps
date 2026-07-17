import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFF7F2",
        blush: "#FFE1EC",
        petal: "#FFC4D6",
        mint: "#BFEEDD",
        lilac: "#D6CDF0",
        butter: "#FFEBB0",
        cocoa: "#6B5257",
        cocoaLight: "#9C7F85",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      boxShadow: {
        keycap: "0 8px 0 0 #E9A9BE, 0 14px 24px -8px rgba(107, 82, 87, 0.35)",
        keycapPressed: "0 2px 0 0 #E9A9BE, 0 4px 10px -4px rgba(107, 82, 87, 0.3)",
        pill: "0 4px 0 0 rgba(107, 82, 87, 0.12)",
        glow: "0 0 0 8px rgba(255, 196, 214, 0.35), 0 0 40px 6px rgba(255, 196, 214, 0.55)",
      },
      keyframes: {
        sparkle: {
          "0%": { opacity: "0", transform: "scale(0.4) translateY(0)" },
          "40%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scale(1.1) translateY(-18px)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        popIn: {
          "0%": { transform: "scale(0.85)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        sparkle: "sparkle 0.6s ease-out forwards",
        floaty: "floaty 3s ease-in-out infinite",
        popIn: "popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
