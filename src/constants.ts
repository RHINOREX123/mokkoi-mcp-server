import type { DesignTokens, ScreenCategory, AppCategory } from "./types.js";

export const DEFAULT_TOKENS: DesignTokens = {
  background: "#0F172A",
  surface: "#1E293B",
  primary: "#3B82F6",
  accent: "#2DD4BF",
  text: "#F8FAFC",
  textSecondary: "#94A3B8",
  border: "#334155",
  error: "#EF4444",
  success: "#22C55E",
  fontFamily: "System",
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
};

export const SCREEN_CATEGORIES: ScreenCategory[] = [
  "auth",
  "settings",
  "profile",
  "dashboard",
  "list",
  "detail",
  "form",
  "onboarding",
  "other",
];

export const APP_CATEGORIES: AppCategory[] = [
  "social",
  "ecommerce",
  "productivity",
  "health",
  "finance",
  "education",
  "entertainment",
  "other",
];

export const DEFAULT_PROJECT_NAME = "Untitled Project";
