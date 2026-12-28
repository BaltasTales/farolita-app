import type { Config } from "tailwindcss";
// One job: theme colors + fonts. Warm lantern light on Reyes night.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      noche: { 700: "#3a3566", 800: "#2e2a4f", 900: "#211d3d" },
      cream: "#fbf3e4", farol: "#d98a2b", terra: "#b84a2f",
    },
    fontFamily: { display: ["Georgia", "'Times New Roman'", "serif"] },
  }},
  plugins: [],
} satisfies Config;
