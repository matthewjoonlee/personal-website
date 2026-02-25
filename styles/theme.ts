export const theme = {
  colors: {
    dark: {
      background: "#0F1C2E",
      backgroundSecondary: "#132238",
      accent: "#1E3A8A",
      domeGold: "#D4AF37",
      textPrimary: "#F5F7FA",
      textSecondary: "#9CA3AF",
      line: "#22344F"
    },
    light: {
      background: "#F5F7FA",
      backgroundSecondary: "#E8EDF4",
      accent: "#1E3A8A",
      domeGold: "#C9A227",
      textPrimary: "#0F1C2E",
      textSecondary: "#475569",
      line: "#CBD5E1"
    }
  },
  typography: {
    heading: "var(--font-sora), var(--font-dm-sans), \"Helvetica Neue\", Helvetica, Arial, sans-serif",
    body: "var(--font-dm-sans), \"Helvetica Neue\", Helvetica, Arial, sans-serif",
    mono: "var(--font-dm-mono), \"SFMono-Regular\", Menlo, Monaco, Consolas, \"Liberation Mono\", monospace"
  },
  motion: {
    duration: 0.4,
    ease: "easeOut"
  }
} as const;
