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
        // Option 2 palette, built from the logo's greens and warm bars
        ink: { DEFAULT: "#08130E", 900: "#0B1A13", 800: "#10251B", 700: "#173326" },
        leaf: { 300: "#A8DC8C", 400: "#7CC85E", 500: "#5DB246", 600: "#479235" },
        ember: { 400: "#F08A45", 500: "#E0672A" },
        paper: "#F4F6F2",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", '"Helvetica Neue"', "system-ui", "sans-serif"],
        roboto: ["Roboto", '"Helvetica Neue"', "Arial", "sans-serif"],
        inter: ['"Inter Variable"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans Variable"', '"Inter Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(0,0,0,.18)",
        lift: "0 22px 45px -18px rgba(0,0,0,.30)",
      },
      keyframes: {
        kenburns: { from: { transform: "scale(1)" }, to: { transform: "scale(1.12)" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        shine: { "0%": { transform: "translateX(-120%) skewX(-20deg)" }, "100%": { transform: "translateX(220%) skewX(-20deg)" } },
        scrollcue: { "0%": { transform: "translateY(0)", opacity: "1" }, "80%": { transform: "translateY(14px)", opacity: "0" }, "100%": { opacity: "0" } },
        progress: { from: { transform: "scaleX(0)" }, to: { transform: "scaleX(1)" } },
      },
      animation: { kenburns: "kenburns 9s ease-out forwards", floaty: "floaty 5s ease-in-out infinite", scrollcue: "scrollcue 1.8s ease-in-out infinite", progress: "progress 6.5s linear forwards" },
    },
  },
};
export default config;
