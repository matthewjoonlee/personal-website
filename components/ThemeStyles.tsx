import { theme } from "@/styles/theme";

export default function ThemeStyles() {
  return (
    <style>{`
      :root {
        --background: ${theme.colors.light.background};
        --background-secondary: ${theme.colors.light.backgroundSecondary};
        --accent: ${theme.colors.light.accent};
        --dome-gold: ${theme.colors.light.domeGold};
        --text-primary: ${theme.colors.light.textPrimary};
        --text-secondary: ${theme.colors.light.textSecondary};
        --line-color: ${theme.colors.light.line};
        --font-heading: ${theme.typography.heading};
        --font-body: ${theme.typography.body};
        --font-mono: ${theme.typography.mono};
      }
      .dark {
        --background: ${theme.colors.dark.background};
        --background-secondary: ${theme.colors.dark.backgroundSecondary};
        --accent: ${theme.colors.dark.accent};
        --dome-gold: ${theme.colors.dark.domeGold};
        --text-primary: ${theme.colors.dark.textPrimary};
        --text-secondary: ${theme.colors.dark.textSecondary};
        --line-color: ${theme.colors.dark.line};
        --font-heading: ${theme.typography.heading};
        --font-body: ${theme.typography.body};
        --font-mono: ${theme.typography.mono};
      }
    `}</style>
  );
}
