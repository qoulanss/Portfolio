import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          deep: "#040B1C",
          dark: "#0B1E48",
          royal: "#12388A",
        },
        brand: {
          primary: "#2563EB",
          accent: "#60A5FA",
          glow: "#3B82F6",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans-ui)", "system-ui", "sans-serif"],
        serifDisplay: ["var(--font-serif-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;