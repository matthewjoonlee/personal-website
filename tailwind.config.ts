import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        appBg: "var(--background)",
        appBgSecondary: "var(--background-secondary)",
        appAccent: "var(--accent)",
        appTextPrimary: "var(--text-primary)",
        appTextSecondary: "var(--text-secondary)",
        appLine: "var(--line-color)"
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      }
    }
  },
  plugins: []
};

export default config;
