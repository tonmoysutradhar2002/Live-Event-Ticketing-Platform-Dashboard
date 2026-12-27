import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: "#553283" },
      fontFamily: { sans: ["var(--font-geist-sans)", "Arial", "Helvetica", "sans-serif"] },
    },
  },
  plugins: [],
};

export default config;
