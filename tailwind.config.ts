import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f0faf2", 100: "#d6f0db", 200: "#a8dbb0", 300: "#6ec484",
          400: "#4caf6e", 500: "#2d9a52", 600: "#2d7d4a", 700: "#1f5c36",
          800: "#1a4d2e", 900: "#0e2d1a",
        },
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 16px rgba(30,60,30,0.08)",
        "card-hover": "0 8px 32px rgba(30,60,30,0.14)",
        green: "0 4px 20px rgba(45,125,74,0.28)",
      },
      keyframes: {
        fadeUp: { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        "fade-up": "fadeUp 0.55s ease-out both",
        shimmer: "shimmer 1.4s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
