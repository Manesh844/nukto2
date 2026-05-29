import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./stores/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a1a",
        surface: "#111827",
        emerald: "#10B981",
        gold: "#F59E0B",
        muted: "#64748B"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        urdu: ["var(--font-urdu)", "serif"]
      },
      boxShadow: {
        glow: "0 0 40px rgba(16,185,129,0.22)"
      },
      animation: {
        "pulse-whatsapp": "pulseWhatsapp 3s ease-in-out infinite",
        "badge-bounce": "badgeBounce 600ms ease"
      },
      keyframes: {
        pulseWhatsapp: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.35)" },
          "50%": { boxShadow: "0 0 0 14px rgba(37,211,102,0)" }
        },
        badgeBounce: {
          "0%, 100%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.35)" }
        }
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
