// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//     extend: {},
//   },
//   plugins: [require("tailwind-scrollbar")],
// };




/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
          foreground: "var(--primary-foreground)",
          soft: "rgba(var(--primary-rgb), 0.10)",
          "soft-strong": "rgba(var(--primary-rgb), 0.18)",
          border: "rgba(var(--primary-rgb), 0.30)",
          ring: "rgba(var(--primary-rgb), 0.20)",
        },
      },
      backgroundImage: {
        "theme-gradient": "var(--gradient)",
        "theme-gradient-hover": "var(--gradient-hover)",
        "theme-soft": "var(--gradient-soft)",
        "theme-radial": "var(--gradient-radial)",
      },
      boxShadow: {
        "primary-sm": "0 1px 3px rgba(var(--primary-rgb), 0.20), 0 1px 2px rgba(var(--primary-rgb), 0.15)",
        primary: "0 4px 14px rgba(var(--primary-rgb), 0.25)",
        "primary-lg": "0 10px 30px rgba(var(--primary-rgb), 0.30)",
      },
    },
  },
  plugins: [],
};