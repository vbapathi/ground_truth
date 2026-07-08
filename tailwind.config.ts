import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--canvas) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        elevated: "rgb(var(--elevated) / <alpha-value>)",
        "surface-border": "rgb(var(--surface-border) / <alpha-value>)",
        "text-primary": "rgb(var(--text-primary) / <alpha-value>)",
        "text-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "text-muted": "rgb(var(--text-muted) / <alpha-value>)",
        "text-subtle": "rgb(var(--text-subtle) / <alpha-value>)",
        naive: {
          accent: "rgb(var(--naive-accent) / <alpha-value>)",
          strong: "rgb(var(--naive-strong) / <alpha-value>)",
          bg: "rgb(var(--naive-bg) / <alpha-value>)",
          border: "rgb(var(--naive-border) / <alpha-value>)",
        },
        grounded: {
          accent: "rgb(var(--grounded-accent) / <alpha-value>)",
          strong: "rgb(var(--grounded-strong) / <alpha-value>)",
          bg: "rgb(var(--grounded-bg) / <alpha-value>)",
          border: "rgb(var(--grounded-border) / <alpha-value>)",
        },
        pedagogy: {
          accent: "rgb(var(--pedagogy-accent) / <alpha-value>)",
          bg: "rgb(var(--pedagogy-bg) / <alpha-value>)",
          border: "rgb(var(--pedagogy-border) / <alpha-value>)",
        },
        benchmark: {
          accent: "rgb(var(--benchmark-accent) / <alpha-value>)",
          bg: "rgb(var(--benchmark-bg) / <alpha-value>)",
        },
      },
      borderRadius: {
        card: "14px",
        control: "8px",
        pill: "999px",
      },
      fontSize: {
        hero: ["52px", { lineHeight: "1.1", fontWeight: "600", letterSpacing: "-0.025em" }],
        h1: ["34px", { lineHeight: "1.2", fontWeight: "600", letterSpacing: "-0.02em" }],
        h2: ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        body: ["17px", { lineHeight: "1.65" }],
        caption: ["13px", { lineHeight: "1.5", letterSpacing: "0.04em" }],
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "SF Mono", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
