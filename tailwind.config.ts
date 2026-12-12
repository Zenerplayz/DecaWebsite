import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/data/chapter.ts",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pine: {
          50: "#EEF4F0",
          100: "#D5E3DA",
          200: "#B2CBB9",
          600: "#28593F",
          700: "#1B422E",
          800: "#123020",
          900: "#0C2418",
          950: "#07180F",
        },
        stone: {
          50: "#FAF9F6",
          100: "#F3F1EC",
          200: "#E4E1D8",
          300: "#CBC6BA",
        },
        gold: {
          400: "#E8B744",
          500: "#DDA428",
          600: "#805508",
        },
        ink: {
          900: "#111814",
          700: "#35403A",
          500: "#5E6A63",
        },
      },
      fontFamily: {
        display: ["Barlow Condensed", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
