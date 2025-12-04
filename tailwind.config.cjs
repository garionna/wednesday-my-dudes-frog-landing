/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        frog: {
          green: "#5BE38A",
          dark: "#064E3B",
          lime: "#A3E635"
        }
      },
      fontFamily: {
        display: ["system-ui", "ui-sans-serif", "sans-serif"],
        body: ["system-ui", "ui-sans-serif", "sans-serif"]
      },
      boxShadow: {
        "frog-soft": "0 18px 45px rgba(56, 189, 248, 0.35)"
      },
      keyframes: {
        "frog-bounce": {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-10px) scale(1.03)" }
        },
        "frog-wiggle": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-3deg)" },
          "75%": { transform: "rotate(3deg)" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        "frog-bounce": "frog-bounce 1.8s ease-in-out infinite",
        "frog-wiggle": "frog-wiggle 1.5s ease-in-out infinite",
        "float-slow": "float-slow 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};


