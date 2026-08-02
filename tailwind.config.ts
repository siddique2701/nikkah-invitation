import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0C1A16",
        emerald: {
          DEFAULT: "#1E4638",
          light: "#2A5C4A",
        },
        brass: {
          DEFAULT: "#B8935A",
          light: "#D4B584",
          dark: "#8E6E3F",
        },
        ivory: "#F3EDE0",
        plum: "#5B2A4D",
        mist: "#7FA391",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        arabic: ["var(--font-amiri)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      keyframes: {
        driftSlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(1.5deg)" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "drift-slow": "driftSlow 8s ease-in-out infinite",
        "spin-slow": "spinSlow 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
