import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "568px",
      md: "980px",
      lg: "1440px",
      "2xl": "2400px",
    },
    extend: {
      colors: {
        brand: {
          orange: "#F4793A",
          blue: "#8498AC",
          pink: "#C5939D",
          green: "#8E9487",
          error: "#EA1B4F",
        },
      },
      fontFamily: {
        display: ["var(--font-archivo-black)", "Helvetica", "Arial", "sans-serif"],
        body: ["var(--font-dm-sans)", "Helvetica", "Arial", "sans-serif"],
        accent: ["var(--font-caveat)", "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
