/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Poppins", "ui-sans-serif", "system-ui"],
      },

      colors: {
        primary: "#00C2FF",
        accent: "#7C5CFF",
        bgDark: "#071024",
        bgLight: "#f8fafc",
        card: "rgba(255,255,255,0.04)",
        glassBorder: "rgba(255,255,255,0.06)",
      },

      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          md: "2rem",
        },
        screens: {
          lg: "1100px",
          xl: "1100px",
        },
      },

      keyframes: {
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
          "100%": { transform: "translateY(0px)" },
        },
        blob: {
          "0%": { transform: "translate(-20%, -10%) scale(1)" },
          "50%": { transform: "translate(10%, 10%) scale(1.05)" },
          "100%": { transform: "translate(-20%, -10%) scale(1)" },
        },
      },

      animation: {
        float: "float 4s ease-in-out infinite",
        blob: "blob 10s ease-in-out infinite",
      },
    },
  },

  plugins: [],
};
