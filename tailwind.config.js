/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f4f6fb",
          100: "#e8ecf6",
          200: "#d5deee",
          300: "#b4c3e0",
          400: "#8da0cc",
          500: "#6f82bb",
          600: "#5a69a9",
          700: "#4c5799",
          800: "#424a7d",
          900: "#1e2a4a",
          950: "#141d33",
        },
        stem: {
          sky: "#8ec5ff",
          soft: "#e6f1ff",
          mist: "#c9ddff",
          lavender: "#ddd6fe",
          lilac: "#c4b5fd",
          cream: "#faf8ff",
          teal: "#14b8a6",
          coral: "#fb7185",
        },
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        display: ["Outfit", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(30, 42, 74, 0.12)",
        card: "0 8px 32px -8px rgba(30, 42, 74, 0.14)",
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse 80% 60% at 70% -10%, rgba(196, 181, 253, 0.35), transparent), radial-gradient(ellipse 60% 50% at 10% 0%, rgba(142, 197, 255, 0.4), transparent)",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};
