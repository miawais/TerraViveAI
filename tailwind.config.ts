import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terravive: {
          green: "#b8f27d",
          "green/10": "rgba(184, 242, 125, 0.1)",
          "green/20": "rgba(184, 242, 125, 0.2)",
          dark: "#111827",
          darker: "#0f172a",
        },
      },
      fontFamily: {
        sans: ["system-ui", "Inter", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.2), 0 1px 2px -1px rgba(0, 0, 0, 0.2)",
        "card-hover": "0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 4px 10px -5px rgba(0, 0, 0, 0.15)",
        glow: "0 0 20px -5px rgba(184, 242, 125, 0.2)",
      },
      borderRadius: {
        card: "0.75rem",
      },
      transitionDuration: {
        150: "150ms",
      },
    },
  },
  plugins: [],
};

export default config;
