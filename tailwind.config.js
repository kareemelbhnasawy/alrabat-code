/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#013D2F",
        accent: "#F05B22",
        accentSoft: "#FEE4D6",
        ice: "#F0F3F9",
        ink: "#0F172A",
        division: {
          foundations: "#961E1E",
          ground: "#996200",
          infrastructure: "#703000",
          marine: "#005C9B",
          equipment: "#137C1A",
          consulting: "#4B5563",
        },
      },
      fontFamily: {
        sans: ["Manrope", "Plus Jakarta Sans", "sans-serif"],
        display: ["Jeko", "Manrope", "Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        lift: "0 20px 60px -30px rgba(1, 61, 47, 0.35)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee 22s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
