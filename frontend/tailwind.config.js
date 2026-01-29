/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        ink: {
          50: "#f5f6f8",
          100: "#e6e9ef",
          200: "#cfd6e1",
          300: "#b0bacb",
          400: "#8d9bb2",
          500: "#6b7a93",
          600: "#4f5d75",
          700: "#39455b",
          800: "#263044",
          900: "#1a2232",
        },
      },
      boxShadow: {
        card: "0 12px 40px -24px rgba(15, 23, 42, 0.25)",
      },
    },
  },
  plugins: [],
};
