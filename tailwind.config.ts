import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark charcoal + warm gold luxury palette
        charcoal: {
          950: "#0a0a0c",
          900: "#111114",
          800: "#1a1a1f",
          700: "#24242b",
          600: "#33333c",
        },
        gold: {
          50: "#fbf6e9",
          100: "#f5e9c6",
          200: "#ecd693",
          300: "#e3c25f",
          400: "#d4af37", // signature brass gold
          500: "#c39a2b",
          600: "#a67c22",
        },
        ivory: "#f4efe6",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(120deg, #e3c25f 0%, #d4af37 40%, #f5e9c6 55%, #d4af37 70%, #a67c22 100%)",
        "emerald-sheen":
          "linear-gradient(120deg, #10b981 0%, #059669 42%, #34d399 58%, #059669 74%, #047857 100%)",
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.16), transparent 60%)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "kenburns": {
          "0%": { transform: "scale(1.05) translate(0, 0)" },
          "100%": { transform: "scale(1.18) translate(-1.5%, -1.5%)" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        "pulse-ring": "pulse-ring 2.6s cubic-bezier(0.2,0.6,0.3,1) infinite",
        kenburns: "kenburns 22s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
