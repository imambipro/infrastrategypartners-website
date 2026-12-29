import type { Config } from "tailwindcss";

// Colours sampled from the current WordPress site so the look stays the same.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1180px" } },
    extend: {
      colors: {
        bar: "#222222", // nav bar and footer
        topbar: "#F8F7FC", // logo strip and light sections
        mist: "#EEF2F6", // page title band, goals section
        navy: "#1B2530", // services page
        brand: { green: "#1E5A2E", leaf: "#5DB246", red: "#C0392B" },
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", '"Helvetica Neue"', "system-ui", "sans-serif"],
        roboto: ["Roboto", '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0,0,0,.18)",
        lift: "0 22px 45px -18px rgba(0,0,0,.30)",
      },
      keyframes: {
        kenburns: { from: { transform: "scale(1)" }, to: { transform: "scale(1.12)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: { kenburns: "kenburns 9s ease-out forwards", floaty: "floaty 5s ease-in-out infinite" },
    },
  },
};
export default config;
