/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070707",
          900: "#0d0d0d",
          850: "#121212",
          800: "#171717",
          750: "#1c1c1c",
          700: "#222222",
        },
        accent: {
          DEFAULT: "#9b6bff",
          soft: "#b794ff",
          deep: "#6d3bd4",
        },
        positive: "#4ade80",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        wallet: "0 40px 90px -30px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.04)",
        action: "inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 18px -12px rgba(0,0,0,0.9)",
      },
    },
  },
  plugins: [],
};
