import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050816",
          soft: "#0A0F24",
          card: "#0C1230",
        },
        primary: {
          DEFAULT: "#00E5FF",
          dim: "#00B8CC",
        },
        accent: {
          DEFAULT: "#7B61FF",
          dim: "#5D46D6",
        },
        ink: {
          DEFAULT: "#F5F7FF",
          soft: "#B8C1EC",
          muted: "#7C86B8",
        },
        glass: "rgba(255,255,255,0.04)",
        "glass-border": "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(0,229,255,0.10), transparent 40%), radial-gradient(circle at 80% 0%, rgba(123,97,255,0.12), transparent 45%), radial-gradient(circle at 50% 100%, rgba(0,229,255,0.06), transparent 40%)",
        "cta-gradient": "linear-gradient(135deg, #00E5FF 0%, #7B61FF 100%)",
        "text-gradient": "linear-gradient(90deg, #00E5FF 0%, #7B61FF 100%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0,229,255,0.15)",
        "glow-accent": "0 0 40px rgba(123,97,255,0.18)",
        card: "0 8px 32px rgba(0,0,0,0.45)",
      },
      animation: {
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        marquee: "marquee 30s linear infinite",
        gradient: "gradient-shift 6s ease infinite",
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
