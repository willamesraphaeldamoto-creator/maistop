/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#10b981",
        secondary: "#6b7280",
        danger: "#ef4444",
        warning: "#f59e0b",
        info: "#3b82f6",
        dark: "#111827",
        light: "#f9fafb",
      },
    },
  },
  plugins: [],
}