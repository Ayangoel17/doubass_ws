import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          950: "#05060a",
          900: "#0a0b11",
          800: "#12141c",
        },
        glow: {
          violet: "#8b5cf6",
          cyan: "#22d3ee",
          rose: "#fb7185",
          amber: "#fbbf24",
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        // Slow drifting hue for the ambient background gradient
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(0,-4%,0) scale(1.12)" },
        },
        // Terminal caret
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        // Sheen that sweeps across glass surfaces on hover
        sheen: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        blink: "blink 1.05s steps(1) infinite",
        sheen: "sheen 1.1s ease-out",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
