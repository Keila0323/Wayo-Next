import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal:       "#3BBFBF",
        "teal-dark":"#2A9A9A",
        sand:       "#D4A96A",
        "sand-light":"#FDF6EE",
        pink:       "#E8A598",
        green:      "#5A8F3C",
        earth:      "#8B5E3C",
        "text-dark": "#2C2C2C",
        "text-mid":  "#5A5A5A",
        "text-light":"#8A8A8A",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        inter:    ["Inter", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
        sm:   "10px",
      },
      boxShadow: {
        card:   "0 4px 20px rgba(0,0,0,0.12)",
        "card-hover": "0 8px 28px rgba(0,0,0,0.2)",
        glass:  "0 8px 40px rgba(0,0,0,0.25)",
        teal:   "0 4px 12px rgba(59,191,191,0.4)",
        sand:   "0 2px 8px rgba(212,169,106,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
