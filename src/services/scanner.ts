import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, extname } from "node:path";
import type { ProjectScanResult, DesignTokens, SpacingScale } from "../types.js";
import { DEFAULT_TOKENS } from "../constants.js";

const SCANNABLE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".expo", "__tests__", "coverage"]);

export class ProjectScanner {
  async scan(projectPath: string, maxDepth: number = 5): Promise<ProjectScanResult> {
    const files = await this.collectFiles(projectPath, maxDepth);

    const colorMap = new Map<string, { count: number; files: Set<string> }>();
    const components: ProjectScanResult["components"] = [];
    const fontMap = new Map<string, { count: number; files: Set<string> }>();
    const spacingMap = new Map<string, { count: number; property: string }>();
    const navigation: ProjectScanResult["navigation"] = [];

    for (const filePath of files) {
      let content: string;
      try {
        content = await readFile(filePath, "utf-8");
      } catch {
        continue;
      }

      const relPath = relative(projectPath, filePath);

      this.extractColors(content, relPath, colorMap);
      this.extractComponents(content, relPath, components);
      this.extractFontFamilies(content, relPath, fontMap);
      this.extractSpacing(content, spacingMap);
      this.extractNavigation(content, relPath, navigation);
    }

    return {
      projectPath,
      filesScanned: files.length,
      colors: Array.from(colorMap.entries())
        .map(([value, data]) => ({
          value,
          count: data.count,
          files: Array.from(data.files),
        }))
        .sort((a, b) => b.count - a.count),
      components,
      fontFamilies: Array.from(fontMap.entries())
        .map(([value, data]) => ({
          value,
          count: data.count,
          files: Array.from(data.files),
        }))
        .sort((a, b) => b.count - a.count),
      spacingPatterns: Array.from(spacingMap.entries())
        .map(([key, data]) => ({
          value: parseInt(key),
          count: data.count,
          property: data.property,
        }))
        .sort((a, b) => b.count - a.count),
      navigation,
    };
  }

  private async collectFiles(dir: string, maxDepth: number, depth: number = 0): Promise<string[]> {
    if (depth > maxDepth) return [];

    let entries;
    try {
      entries = await readdir(dir);
    } catch {
      return [];
    }

    const files: string[] = [];

    for (const entry of entries) {
      if (SKIP_DIRS.has(entry)) continue;

      const fullPath = join(dir, entry);
      let info;
      try {
        info = await stat(fullPath);
      } catch {
        continue;
      }

      if (info.isDirectory()) {
        const subFiles = await this.collectFiles(fullPath, maxDepth, depth + 1);
        files.push(...subFiles);
      } else if (SCANNABLE_EXTENSIONS.has(extname(entry))) {
        files.push(fullPath);
      }
    }

    return files;
  }

  private extractColors(
    content: string,
    relPath: string,
    colorMap: Map<string, { count: number; files: Set<string> }>
  ): void {
    // Find StyleSheet.create() blocks and extract hex colors from them
    const styleSheetRegex = /StyleSheet\.create\s*\(\s*\{([\s\S]*?)\}\s*\)/g;
    let match;
    while ((match = styleSheetRegex.exec(content)) !== null) {
      const block = match[1];
      const hexRegex = /(["'])(#[0-9A-Fa-f]{3,8})\1/g;
      let colorMatch;
      while ((colorMatch = hexRegex.exec(block)) !== null) {
        const color = colorMatch[2].toUpperCase();
        const existing = colorMap.get(color);
        if (existing) {
          existing.count++;
          existing.files.add(relPath);
        } else {
          colorMap.set(color, { count: 1, files: new Set([relPath]) });
        }
      }
    }
  }

  private extractComponents(
    content: string,
    relPath: string,
    components: ProjectScanResult["components"]
  ): void {
    // Default exports: export default function Name / export default class Name
    const defaultFuncRegex = /export\s+default\s+function\s+([A-Z][A-Za-z0-9]*)/g;
    let match;
    while ((match = defaultFuncRegex.exec(content)) !== null) {
      components.push({ name: match[1], type: "default", file: relPath });
    }

    const defaultClassRegex = /export\s+default\s+class\s+([A-Z][A-Za-z0-9]*)/g;
    while ((match = defaultClassRegex.exec(content)) !== null) {
      components.push({ name: match[1], type: "default", file: relPath });
    }

    // const Name = ... ; export default Name
    const constDefaultRegex = /export\s+default\s+([A-Z][A-Za-z0-9]*)\s*;/g;
    while ((match = constDefaultRegex.exec(content)) !== null) {
      components.push({ name: match[1], type: "default", file: relPath });
    }

    // Named exports: export function Name / export const Name = (arrow components)
    const namedFuncRegex = /export\s+(?:function|const)\s+([A-Z][A-Za-z0-9]*)/g;
    while ((match = namedFuncRegex.exec(content)) !== null) {
      // Skip if it's actually "export default function"
      const prefix = content.substring(Math.max(0, match.index - 8), match.index);
      if (prefix.includes("default")) continue;
      components.push({ name: match[1], type: "named", file: relPath });
    }
  }

  private extractFontFamilies(
    content: string,
    relPath: string,
    fontMap: Map<string, { count: number; files: Set<string> }>
  ): void {
    const fontRegex = /fontFamily\s*:\s*["']([^"']+)["']/g;
    let match;
    while ((match = fontRegex.exec(content)) !== null) {
      const font = match[1];
      const existing = fontMap.get(font);
      if (existing) {
        existing.count++;
        existing.files.add(relPath);
      } else {
        fontMap.set(font, { count: 1, files: new Set([relPath]) });
      }
    }
  }

  private extractSpacing(
    content: string,
    spacingMap: Map<string, { count: number; property: string }>
  ): void {
    const spacingRegex = /(padding|paddingHorizontal|paddingVertical|paddingTop|paddingBottom|paddingLeft|paddingRight|margin|marginHorizontal|marginVertical|marginTop|marginBottom|marginLeft|marginRight|gap)\s*:\s*(\d+)/g;
    let match;
    while ((match = spacingRegex.exec(content)) !== null) {
      const value = match[2];
      const property = match[1];
      const existing = spacingMap.get(value);
      if (existing) {
        existing.count++;
        // Keep the most common property type as the label
      } else {
        spacingMap.set(value, { count: 1, property });
      }
    }
  }

  private extractNavigation(
    content: string,
    relPath: string,
    navigation: ProjectScanResult["navigation"]
  ): void {
    // <Stack.Screen name="ScreenName" / <Tab.Screen name="ScreenName" / <Drawer.Screen name="ScreenName"
    const screenRegex = /<(?:Stack|Tab|Drawer|NativeStack|BottomTab|MaterialTopTab)\.Screen\s+[^>]*name\s*=\s*["']([^"']+)["']/g;
    let match;
    while ((match = screenRegex.exec(content)) !== null) {
      navigation.push({ screenName: match[1], file: relPath });
    }

    // createStackNavigator / createNativeStackNavigator etc. with screen definitions
    const navigatorScreenRegex = /name\s*:\s*["']([A-Z][A-Za-z0-9]+(?:Screen)?)["']/g;
    while ((match = navigatorScreenRegex.exec(content)) !== null) {
      // Only include if file looks like it contains navigation setup
      if (
        content.includes("Navigator") ||
        content.includes("createStackNavigator") ||
        content.includes("createNativeStackNavigator") ||
        content.includes("createBottomTabNavigator") ||
        content.includes("createDrawerNavigator")
      ) {
        // Avoid duplicates
        const name = match[1];
        if (!navigation.some((n) => n.screenName === name && n.file === relPath)) {
          navigation.push({ screenName: name, file: relPath });
        }
      }
    }
  }
}

// ── Token Mapper ──────────────────────────────────────────────────────

interface ColorInfo {
  hex: string;
  count: number;
  luminance: number;
  saturation: number;
  hue: number;
}

export interface TokenMappingResult {
  tokens: DesignTokens;
  mappings: {
    role: string;
    value: string;
    reason: string;
  }[];
}

export class TokenMapper {
  mapToTokens(
    colors: { value: string; count: number }[],
    fontFamilies: { value: string; count: number }[],
    spacingPatterns: { value: number; count: number }[]
  ): TokenMappingResult {
    const mappings: TokenMappingResult["mappings"] = [];

    // Normalize all colors to 6-digit hex
    const normalized = colors
      .map((c) => ({ hex: this.normalize(c.value), count: c.count }))
      .filter((c) => c.hex !== null) as { hex: string; count: number }[];

    // Analyze each color
    const analyzed: ColorInfo[] = normalized.map((c) => ({
      ...c,
      ...this.analyzeColor(c.hex),
    }));

    // Map colors to token roles
    const colorTokens = this.mapColors(analyzed, mappings);

    // Map font family
    const fontFamily =
      fontFamilies.length > 0 ? fontFamilies[0].value : DEFAULT_TOKENS.fontFamily;
    if (fontFamilies.length > 0) {
      mappings.push({
        role: "fontFamily",
        value: fontFamily,
        reason: `Most frequent font (used ${fontFamilies[0].count} times)`,
      });
    }

    // Map spacing
    const spacing = this.mapSpacing(spacingPatterns, mappings);

    return {
      tokens: { ...colorTokens, fontFamily, spacing },
      mappings,
    };
  }

  private mapColors(
    colors: ColorInfo[],
    mappings: TokenMappingResult["mappings"]
  ): Omit<DesignTokens, "fontFamily" | "spacing"> {
    const used = new Set<string>();
    const pick = (
      role: string,
      scorer: (c: ColorInfo) => number,
      fallback: string,
      reason: string
    ): string => {
      const candidates = colors.filter((c) => !used.has(c.hex));
      if (candidates.length === 0) return fallback;

      candidates.sort((a, b) => scorer(b) - scorer(a));
      const best = candidates[0];
      used.add(best.hex);
      mappings.push({ role, value: best.hex, reason: `${reason} (used ${best.count} times)` });
      return best.hex;
    };

    // Background: darkest color, weighted by frequency
    const background = pick(
      "background",
      (c) => (1 - c.luminance) * 3 + Math.log1p(c.count),
      DEFAULT_TOKENS.background,
      "Darkest color"
    );

    // Surface: second darkest, slightly lighter than background
    const surface = pick(
      "surface",
      (c) => (1 - c.luminance) * 2 + (1 - c.saturation) + Math.log1p(c.count),
      DEFAULT_TOKENS.surface,
      "Second darkest color"
    );

    // Primary: most saturated with decent luminance, weighted by frequency
    const primary = pick(
      "primary",
      (c) => c.saturation * 4 + (c.luminance > 0.05 ? 1 : 0) + Math.log1p(c.count),
      DEFAULT_TOKENS.primary,
      "Most saturated color"
    );

    // Accent: second most saturated, prefer different hue from primary
    const primaryHue = this.analyzeColor(primary).hue;
    const accent = pick(
      "accent",
      (c) => {
        const hueDiff = Math.min(Math.abs(c.hue - primaryHue), 360 - Math.abs(c.hue - primaryHue));
        return c.saturation * 3 + (hueDiff > 60 ? 2 : 0) + Math.log1p(c.count);
      },
      DEFAULT_TOKENS.accent,
      "Second most saturated color"
    );

    // Text: lightest color
    const text = pick(
      "text",
      (c) => c.luminance * 3 + Math.log1p(c.count),
      DEFAULT_TOKENS.text,
      "Lightest color"
    );

    // Text secondary: moderately light, low saturation
    const textSecondary = pick(
      "textSecondary",
      (c) => c.luminance * 1.5 + (1 - c.saturation) * 2 + Math.log1p(c.count),
      DEFAULT_TOKENS.textSecondary,
      "Moderately light, desaturated"
    );

    // Border: mid-tone, low saturation
    const border = pick(
      "border",
      (c) => {
        const midBonus = 1 - Math.abs(c.luminance - 0.3) * 2;
        return midBonus * 2 + (1 - c.saturation) * 2 + Math.log1p(c.count);
      },
      DEFAULT_TOKENS.border,
      "Mid-tone, low saturation"
    );

    // Error: prefer red-ish hue (345-15°)
    const error = pick(
      "error",
      (c) => {
        const isRed = c.hue <= 15 || c.hue >= 345;
        return (isRed ? 5 : 0) + c.saturation * 2 + Math.log1p(c.count);
      },
      DEFAULT_TOKENS.error,
      "Red-hued color"
    );

    // Success: prefer green-ish hue (90-150°)
    const success = pick(
      "success",
      (c) => {
        const isGreen = c.hue >= 90 && c.hue <= 150;
        return (isGreen ? 5 : 0) + c.saturation * 2 + Math.log1p(c.count);
      },
      DEFAULT_TOKENS.success,
      "Green-hued color"
    );

    return { background, surface, primary, accent, text, textSecondary, border, error, success };
  }

  private mapSpacing(
    patterns: { value: number; count: number }[],
    mappings: TokenMappingResult["mappings"]
  ): SpacingScale {
    if (patterns.length === 0) {
      return { ...DEFAULT_TOKENS.spacing };
    }

    // Sort by value to find the scale
    const sorted = [...patterns]
      .filter((p) => p.value > 0)
      .sort((a, b) => a.value - b.value);

    if (sorted.length === 0) {
      return { ...DEFAULT_TOKENS.spacing };
    }

    // Pick 5 values spread across the range for xs/sm/md/lg/xl
    const roles: (keyof SpacingScale)[] = ["xs", "sm", "md", "lg", "xl"];
    const spacing: SpacingScale = { ...DEFAULT_TOKENS.spacing };

    if (sorted.length >= 5) {
      // Spread evenly: pick from quintile boundaries
      for (let i = 0; i < 5; i++) {
        const idx = Math.round((i / 4) * (sorted.length - 1));
        spacing[roles[i]] = sorted[idx].value;
      }
    } else {
      // Use what we have, sorted ascending
      for (let i = 0; i < sorted.length && i < 5; i++) {
        spacing[roles[i]] = sorted[i].value;
      }
      // Fill remaining from defaults or extrapolate
      for (let i = sorted.length; i < 5; i++) {
        spacing[roles[i]] = spacing[roles[i - 1]] * 2;
      }
    }

    mappings.push({
      role: "spacing",
      value: `xs=${spacing.xs} sm=${spacing.sm} md=${spacing.md} lg=${spacing.lg} xl=${spacing.xl}`,
      reason: `Derived from ${sorted.length} unique spacing values`,
    });

    return spacing;
  }

  private normalize(hex: string): string | null {
    // Remove whitespace
    hex = hex.trim();
    if (!hex.startsWith("#")) return null;

    const digits = hex.slice(1);
    // 3-digit → 6-digit
    if (digits.length === 3) {
      return `#${digits[0]}${digits[0]}${digits[1]}${digits[1]}${digits[2]}${digits[2]}`.toUpperCase();
    }
    // 6-digit
    if (digits.length === 6) {
      return hex.toUpperCase();
    }
    // 8-digit (with alpha) → take first 6
    if (digits.length === 8) {
      return `#${digits.slice(0, 6)}`.toUpperCase();
    }
    return null;
  }

  private analyzeColor(hex: string): { luminance: number; saturation: number; hue: number } {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    // Relative luminance (WCAG)
    const toLinear = (c: number) =>
      c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    const luminance = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);

    // HSV saturation and hue
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const saturation = max === 0 ? 0 : (max - min) / max;

    let hue = 0;
    if (max !== min) {
      const d = max - min;
      if (max === r) hue = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) hue = ((b - r) / d + 2) / 6;
      else hue = ((r - g) / d + 4) / 6;
      hue *= 360;
    }

    return { luminance, saturation, hue };
  }
}
