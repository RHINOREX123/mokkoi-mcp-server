import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative, extname } from "node:path";
import type { ProjectScanResult } from "../types.js";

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
