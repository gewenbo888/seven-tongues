import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "'Noto Serif SC'", "ui-serif", "serif"],
        body: ["'Inter'", "'Noto Sans SC'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#f6f4ed",
          100: "#e9e4d6",
          200: "#bcb6a6",
          300: "#8a8475",
          400: "#5a564a",
          500: "#3a382e",
          600: "#28261f",
          700: "#1a1916",
          800: "#0f0e0c",
          900: "#07060a",
          950: "#040308",
        },
        // ROYGBIV-ish, each sense gets one band of the prism
        sense: {
          vision: "#a78bfa",     // violet
          hearing: "#6366f1",    // indigo
          touch: "#3b82f6",      // blue
          taste: "#10b981",      // green
          smell: "#eab308",      // amber
          body: "#f97316",       // orange
          cortex: "#ef4444",     // red
        },
      },
      backgroundImage: {
        grain: "radial-gradient(rgba(255,255,255,.035) 1px, transparent 1px)",
      },
      animation: {
        slowpulse: "slowpulse 8s ease-in-out infinite",
        drift: "drift 30s linear infinite",
        diffuse: "diffuse 6s ease-in-out infinite",
      },
      keyframes: {
        slowpulse: { "0%,100%": { opacity: "0.55" }, "50%": { opacity: "1" } },
        drift: { from: { backgroundPosition: "0 0" }, to: { backgroundPosition: "120px 120px" } },
        diffuse: {
          "0%,100%": { transform: "translate(0,0)", opacity: "0.6" },
          "50%": { transform: "translate(8px,-12px)", opacity: "0.2" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
