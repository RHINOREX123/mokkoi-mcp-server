import { z } from "zod";

const screenCategoryEnum = z.enum([
  "auth",
  "settings",
  "profile",
  "dashboard",
  "list",
  "detail",
  "form",
  "feed",
  "onboarding",
  "other",
]);

const appCategoryEnum = z.enum([
  "fitness",
  "fintech",
  "social",
  "ecommerce",
  "health",
  "education",
  "travel",
  "food",
  "productivity",
  "finance",
  "entertainment",
  "other",
]);

const platformEnum = z.enum(["ios", "android", "both"]);

const hexColor = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex color (e.g. #3B82F6)");

export const CreateScreenSchema = {
  name: z
    .string()
    .min(1)
    .describe("Screen name (e.g. 'LoginScreen', 'SettingsScreen')"),
  category: screenCategoryEnum.describe("Screen category"),
  description: z
    .string()
    .optional()
    .default("")
    .describe("Brief description of the screen's purpose"),
  components: z
    .array(z.string())
    .optional()
    .default([])
    .describe(
      "UI components to include (e.g. ['header', 'text-input', 'button'])"
    ),
  appCategory: appCategoryEnum
    .optional()
    .default("other")
    .describe("App domain category (e.g. 'fitness', 'fintech', 'social')"),
  platform: platformEnum
    .optional()
    .default("both")
    .describe("Target platform: 'ios', 'android', or 'both'"),
};

export const GetScreenSchema = {
  screenId: z.string().describe("The unique ID of the screen"),
};

export const UpdateScreenSchema = {
  screenId: z.string().describe("The unique ID of the screen to update"),
  name: z.string().optional().describe("New screen name"),
  category: screenCategoryEnum.optional().describe("New screen category"),
  description: z.string().optional().describe("Updated description"),
  components: z
    .array(z.string())
    .optional()
    .describe("Updated list of UI components"),
  regenerate: z
    .boolean()
    .optional()
    .default(false)
    .describe("Regenerate the screen code with current tokens"),
};

export const DeleteScreenSchema = {
  screenId: z.string().describe("The unique ID of the screen to delete"),
};

export const ListScreensSchema = {
  category: screenCategoryEnum
    .optional()
    .describe("Filter by screen category"),
};

export const ExportScreenSchema = {
  screenId: z.string().describe("The unique ID of the screen to export"),
  format: z
    .enum(["component", "full-file"])
    .optional()
    .default("full-file")
    .describe("Export format"),
};

export const ScanProjectSchema = {
  projectPath: z
    .string()
    .min(1)
    .describe("Absolute path to the React Native / Expo project directory"),
  maxDepth: z
    .number()
    .int()
    .min(1)
    .max(20)
    .optional()
    .default(5)
    .describe("Maximum directory depth to scan (default 5)"),
};

export const ApplyScannedTokensSchema = {
  colors: z
    .array(
      z.object({
        value: z.string().describe("Hex color value"),
        count: z.number().describe("Frequency count"),
      })
    )
    .min(1)
    .describe("Scanned colors with frequency counts (from mokkoi_scan_project)"),
  fontFamilies: z
    .array(
      z.object({
        value: z.string().describe("Font family name"),
        count: z.number().describe("Frequency count"),
      })
    )
    .optional()
    .default([])
    .describe("Scanned font families with frequency counts"),
  spacingPatterns: z
    .array(
      z.object({
        value: z.number().describe("Spacing value in pixels"),
        count: z.number().describe("Frequency count"),
      })
    )
    .optional()
    .default([])
    .describe("Scanned spacing values with frequency counts"),
};

export const UpdateTokensSchema = {
  background: hexColor.optional().describe("Background color (hex)"),
  surface: hexColor.optional().describe("Surface/card color (hex)"),
  primary: hexColor.optional().describe("Primary/brand color (hex)"),
  accent: hexColor.optional().describe("Accent color (hex)"),
  text: hexColor.optional().describe("Primary text color (hex)"),
  textSecondary: hexColor.optional().describe("Secondary text color (hex)"),
  border: hexColor.optional().describe("Border color (hex)"),
  error: hexColor.optional().describe("Error state color (hex)"),
  success: hexColor.optional().describe("Success state color (hex)"),
};
