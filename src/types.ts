export interface SpacingScale {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface DesignTokens {
  background: string;
  surface: string;
  primary: string;
  accent: string;
  text: string;
  textSecondary: string;
  border: string;
  error: string;
  success: string;
  fontFamily: string;
  spacing: SpacingScale;
}

export type ScreenCategory =
  | "auth"
  | "settings"
  | "profile"
  | "dashboard"
  | "list"
  | "detail"
  | "form"
  | "feed"
  | "onboarding"
  | "other";

export type AppCategory =
  | "fitness"
  | "fintech"
  | "social"
  | "ecommerce"
  | "health"
  | "education"
  | "travel"
  | "food"
  | "productivity"
  | "finance"
  | "entertainment"
  | "other";

export interface Screen {
  id: string;
  name: string;
  category: ScreenCategory;
  description: string;
  components: string[];
  code: string;
  tokens: DesignTokens;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  appCategory: AppCategory;
  screens: Map<string, Screen>;
  tokens: DesignTokens;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectScanResult {
  projectPath: string;
  filesScanned: number;
  colors: { value: string; count: number; files: string[] }[];
  components: { name: string; type: "default" | "named"; file: string }[];
  fontFamilies: { value: string; count: number; files: string[] }[];
  spacingPatterns: { value: number; count: number; property: string }[];
  navigation: { screenName: string; file: string }[];
}

export type RuleSeverity = "error" | "warning";

export interface RuleViolation {
  rule: string;
  severity: RuleSeverity;
  message: string;
  line?: number;
}
