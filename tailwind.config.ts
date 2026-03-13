import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        surface: "rgba(10,10,10,0.5)",
        primary: "#00c853",
        "primary/10": "rgba(0,200,83,0.1)",
        "primary/20": "rgba(0,200,83,0.2)",
        muted: "#9ca3af",
        "muted-dark": "#6b7280",
        "muted-darker": "#4b5563",
        border: "rgba(255,255,255,0.05)",
        "border-light": "rgba(255,255,255,0.1)",
        input: "#374151",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        "hero": ["96px", { lineHeight: "96px", letterSpacing: "-4.8px" }],
        "section": ["36px", { lineHeight: "40px" }],
        "card-title": ["24px", { lineHeight: "32px" }],
        "label": ["10px", { lineHeight: "15px" }],
      },
      minHeight: {
        "hero": "min(966px, 100dvh)",
      },
    },
  },
  plugins: [],
};

export default config;
