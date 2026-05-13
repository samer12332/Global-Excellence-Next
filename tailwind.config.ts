import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050816",
        surface: "#0B1020",
        gold: "#F5C542",
        amber: "#F59E0B",
        text: "#F8FAFC",
        muted: "#94A3B8"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(245,197,66,0.2), 0 16px 40px rgba(0,0,0,0.45)",
        gold: "0 0 30px rgba(245,197,66,0.18)"
      },
      backgroundImage: {
        "lux-gradient": "radial-gradient(circle at 20% 20%, rgba(245,197,66,0.12), transparent 40%), radial-gradient(circle at 80% 0%, rgba(245,158,11,0.1), transparent 30%)"
      }
    }
  },
  plugins: []
};

export default config;
