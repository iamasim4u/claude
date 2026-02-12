import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        arabic: ["Noto Naskh Arabic", "serif"],
      },
      colors: {
        ivory: {
          50: "#FFFDF7",
          100: "#FFF9E8",
          200: "#FFF3D1",
          300: "#FFECB3",
          400: "#FFE082",
          500: "#F5F0E8",
          600: "#E8E0D0",
          700: "#D4C9B5",
          800: "#B8A98E",
          900: "#96876A",
        },
        midnight: {
          50: "#2A2D3A",
          100: "#232636",
          200: "#1E2030",
          300: "#191B2A",
          400: "#141625",
          500: "#10121F",
          600: "#0C0E1A",
          700: "#080A14",
          800: "#05060E",
          900: "#020309",
        },
        accent: {
          DEFAULT: "#C9A96E",
          light: "#D4B97E",
          dark: "#B8944E",
          50: "#FBF6EC",
          100: "#F5EBCF",
          200: "#EDDCAE",
          300: "#E0C88A",
          400: "#D4B97E",
          500: "#C9A96E",
          600: "#B8944E",
          700: "#9A7A3C",
          800: "#7C622E",
          900: "#5E4A22",
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
          },
        },
      },
      maxWidth: {
        reader: "720px",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },
    },
  },
  plugins: [],
};

export default config;
