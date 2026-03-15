import type { DesignTokens, RuleViolation } from "../types.js";

// ── Helpers ────────────────────────────────────────────────────────────

/** Parse a hex colour (#RRGGBB or #RGB) into linear-RGB [0-1] channels. */
function hexToLinearRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9A-Fa-f]{3,8})$/.exec(hex);
  if (!m) return null;

  let r: number, g: number, b: number;
  const h = m[1];

  if (h.length === 3) {
    r = parseInt(h[0] + h[0], 16) / 255;
    g = parseInt(h[1] + h[1], 16) / 255;
    b = parseInt(h[2] + h[2], 16) / 255;
  } else {
    // take first 6 chars (handles 6- and 8-char hex with alpha)
    r = parseInt(h.slice(0, 2), 16) / 255;
    g = parseInt(h.slice(2, 4), 16) / 255;
    b = parseInt(h.slice(4, 6), 16) / 255;
  }

  // sRGB → linear
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return [lin(r), lin(g), lin(b)];
}

/** WCAG relative luminance. */
function luminance(hex: string): number | null {
  const rgb = hexToLinearRgb(hex);
  if (!rgb) return null;
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

/** WCAG contrast ratio between two hex colours. */
function contrastRatio(hex1: string, hex2: string): number | null {
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  if (l1 === null || l2 === null) return null;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/** Find the 1-based line number where `needle` first appears in `code`. */
function findLine(code: string, needle: string): number | undefined {
  const idx = code.indexOf(needle);
  if (idx === -1) return undefined;
  return code.slice(0, idx).split("\n").length;
}

// ── Individual Rules ───────────────────────────────────────────────────

function checkTouchTargets(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  // Collect style names applied to touchable / pressable elements
  const touchableRe =
    /<(?:TouchableOpacity|Pressable)\b[^>]*style=\{(?:\[?styles\.(\w+)|([^}]+))/g;
  const appliedStyles = new Set<string>();
  let match: RegExpExecArray | null;

  while ((match = touchableRe.exec(code)) !== null) {
    if (match[1]) appliedStyles.add(match[1]);
  }

  if (appliedStyles.size === 0) return violations;

  // For each applied style, check the StyleSheet.create block
  const sheetMatch = /StyleSheet\.create\(\{([\s\S]*)\}\);?\s*$/m.exec(code);
  if (!sheetMatch) return violations;
  const sheetBlock = sheetMatch[1];

  for (const styleName of appliedStyles) {
    // Find the style object for this name
    const styleRe = new RegExp(
      `${styleName}\\s*:\\s*\\{([^}]*(?:\\{[^}]*\\}[^}]*)*)\\}`,
    );
    const sm = styleRe.exec(sheetBlock);
    if (!sm) continue;

    const body = sm[1];
    const hasMinHeight = /minHeight\s*:\s*(\d+)/.exec(body);
    const hasPaddingV = /paddingVertical\s*:\s*(\d+)/.exec(body);
    const hasHeight = /height\s*:\s*(\d+)/.exec(body);

    // A touchable is OK if minHeight >= 44, or height >= 44, or paddingVertical >= 12
    let ok = false;
    if (hasMinHeight && parseInt(hasMinHeight[1], 10) >= 44) ok = true;
    if (hasHeight && parseInt(hasHeight[1], 10) >= 44) ok = true;
    if (hasPaddingV && parseInt(hasPaddingV[1], 10) >= 12) ok = true;

    if (!ok) {
      violations.push({
        rule: "touch-target",
        severity: "warning",
        message: `Style "${styleName}" is applied to a touchable but has no explicit minHeight ≥ 44. Consider adding minHeight: 44 for accessibility.`,
        line: findLine(code, `${styleName}:`),
      });
    }
  }

  return violations;
}

function checkFontSizes(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const re = /fontSize\s*:\s*(\d+)/g;
  let m: RegExpExecArray | null;

  while ((m = re.exec(code)) !== null) {
    const size = parseInt(m[1], 10);

    if (size < 12) {
      violations.push({
        rule: "font-size-minimum",
        severity: "error",
        message: `fontSize ${size} is below the minimum of 12px.`,
        line: findLine(code, m[0]),
      });
    } else if (size < 16) {
      // Only flag as warning; captions/labels at 13-15 are acceptable
      // but body text should be ≥ 16
      const surrounding = code.slice(
        Math.max(0, m.index - 120),
        m.index + m[0].length + 20,
      );
      const isBodyStyle =
        /description|body|paragraph|content|messageText/i.test(surrounding);
      if (isBodyStyle) {
        violations.push({
          rule: "font-size-body",
          severity: "warning",
          message: `fontSize ${size} in what appears to be body text — body text should be ≥ 16px.`,
          line: findLine(code, m[0]),
        });
      }
    }
  }

  return violations;
}

function checkColorContrast(
  code: string,
  tokens: DesignTokens,
): RuleViolation[] {
  const violations: RuleViolation[] = [];

  // Pairs to check: text colour → background colour
  const pairs: Array<{
    label: string;
    fg: string;
    bg: string;
  }> = [
    { label: "text on background", fg: tokens.text, bg: tokens.background },
    {
      label: "textSecondary on background",
      fg: tokens.textSecondary,
      bg: tokens.background,
    },
    { label: "text on surface", fg: tokens.text, bg: tokens.surface },
    {
      label: "textSecondary on surface",
      fg: tokens.textSecondary,
      bg: tokens.surface,
    },
    { label: "error on background", fg: tokens.error, bg: tokens.background },
    {
      label: "error on surface",
      fg: tokens.error,
      bg: tokens.surface,
    },
  ];

  for (const { label, fg, bg } of pairs) {
    // Only check pairs that are actually used in the code
    if (!code.includes(fg) || !code.includes(bg)) continue;

    const ratio = contrastRatio(fg, bg);
    if (ratio === null) continue;

    if (ratio < 4.5) {
      violations.push({
        rule: "color-contrast",
        severity: "error",
        message: `${label}: contrast ratio ${ratio.toFixed(2)}:1 is below WCAG AA minimum of 4.5:1 (${fg} on ${bg}).`,
      });
    }
  }

  return violations;
}

function checkSafeArea(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  // The root JSX return should use SafeAreaView
  if (!/<SafeAreaView\b/.test(code)) {
    violations.push({
      rule: "safe-area",
      severity: "error",
      message:
        "Screen does not use SafeAreaView as its root container. Content may be obscured by device notches or status bars.",
      line: findLine(code, "return ("),
    });
  }

  return violations;
}

function checkScrollHandling(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const hasScroll =
    /ScrollView|FlatList|SectionList|KeyboardAwareScrollView/.test(code);

  if (!hasScroll) {
    // Count content-producing JSX elements to heuristically detect overflow risk
    const contentElements = (
      code.match(/<(?:View|Text|TouchableOpacity|TextInput|Image)\b/g) || []
    ).length;

    if (contentElements > 8) {
      violations.push({
        rule: "scroll-handling",
        severity: "warning",
        message: `Screen has ${contentElements} content elements but no ScrollView or FlatList. Content may overflow on smaller devices.`,
        line: findLine(code, "return ("),
      });
    }
  }

  return violations;
}

function checkSpacing(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  // Match padding* and margin* numeric values inside StyleSheet.create
  const sheetMatch = /StyleSheet\.create\(\{([\s\S]*)\}\);?\s*$/m.exec(code);
  if (!sheetMatch) return violations;

  const sheet = sheetMatch[1];
  const spacingRe =
    /(padding|paddingHorizontal|paddingVertical|paddingTop|paddingBottom|paddingLeft|paddingRight|margin|marginHorizontal|marginVertical|marginTop|marginBottom|marginLeft|marginRight|gap)\s*:\s*(\d+)/g;

  let m: RegExpExecArray | null;
  const offGridValues = new Set<number>();

  while ((m = spacingRe.exec(sheet)) !== null) {
    const value = parseInt(m[2], 10);
    // Accept multiples of 4 (covers the 8pt grid: 4, 8, 12, 16, 20, 24…)
    // Also accept 0
    if (value !== 0 && value % 4 !== 0) {
      offGridValues.add(value);
    }
  }

  if (offGridValues.size > 0) {
    const vals = [...offGridValues].sort((a, b) => a - b).join(", ");
    violations.push({
      rule: "spacing-grid",
      severity: "warning",
      message: `Spacing values [${vals}] are not on the 4/8pt grid. Use multiples of 4 for consistent spacing.`,
    });
  }

  return violations;
}

function checkPlatformAwareness(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const usesPlatform =
    /Platform\.OS\b|Platform\.select\b/.test(code);

  if (!usesPlatform) {
    violations.push({
      rule: "platform-awareness",
      severity: "warning",
      message:
        "Screen has no Platform-specific logic. Consider Platform.OS checks for iOS large-title nav vs. Android Material-style top bar.",
    });
  }

  return violations;
}

// ── New High-Priority Rules ───────────────────────────────────────────

function checkKeyboardHandling(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const hasTextInput = /<TextInput\b/.test(code);
  const hasKeyboardAvoiding = /KeyboardAvoidingView/.test(code);

  if (hasTextInput && !hasKeyboardAvoiding) {
    violations.push({
      rule: "keyboard-handling",
      severity: "error",
      message:
        "Screen has TextInput but no KeyboardAvoidingView. The keyboard may obscure input fields on iOS/Android.",
      line: findLine(code, "<TextInput"),
    });
  }

  return violations;
}

function checkAccessibilityLabels(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const touchableRe = /<(TouchableOpacity|Pressable)\b([^>]*?)(?:\/>|>)/g;
  let match: RegExpExecArray | null;

  while ((match = touchableRe.exec(code)) !== null) {
    const props = match[2];
    if (!/accessibilityLabel\s*=/.test(props)) {
      violations.push({
        rule: "accessibility-label",
        severity: "warning",
        message: `<${match[1]}> is missing accessibilityLabel prop. Screen readers won't be able to describe this element.`,
        line: findLine(code, match[0]),
      });
    }
  }

  return violations;
}

function checkEmptyState(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const hasFlatList = /<FlatList\b/.test(code);
  const hasScrollWithItems =
    /<ScrollView\b/.test(code) &&
    (code.match(/<(View|TouchableOpacity|Pressable)\b/g) || []).length > 4;

  if (hasFlatList || hasScrollWithItems) {
    const hasEmptyState =
      /ListEmptyComponent|\.length\s*===?\s*0|empty|noData|no\s*data/i.test(code);

    if (!hasEmptyState) {
      violations.push({
        rule: "empty-state",
        severity: "warning",
        message:
          "Screen has a list but no empty state handling. Use FlatList's ListEmptyComponent or a conditional check for empty data.",
        line: findLine(code, hasFlatList ? "<FlatList" : "<ScrollView"),
      });
    }
  }

  return violations;
}

function checkLoadingState(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const hasLoadingVar =
    /loading|isLoading|isFetching/i.test(code);
  const hasActivityIndicator = /ActivityIndicator/.test(code);

  if (!hasLoadingVar || !hasActivityIndicator) {
    violations.push({
      rule: "loading-state",
      severity: "warning",
      message:
        "Screen has no loading state with ActivityIndicator. Users may see a blank screen while data loads.",
      line: findLine(code, "return ("),
    });
  }

  return violations;
}

function checkImageSizing(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const imageRe = /<Image\b([^>]*?)(?:\/>|>)/g;
  let match: RegExpExecArray | null;

  while ((match = imageRe.exec(code)) !== null) {
    const props = match[1];
    // Check if there's a style reference we can look up in the stylesheet
    const styleRef = /style=\{(?:\[?styles\.(\w+))/.exec(props);

    if (styleRef && styleRef[1]) {
      // Look up the style in StyleSheet.create
      const sheetMatch = /StyleSheet\.create\(\{([\s\S]*)\}\);?\s*$/m.exec(code);
      if (sheetMatch) {
        const styleRe = new RegExp(
          `${styleRef[1]}\\s*:\\s*\\{([^}]*(?:\\{[^}]*\\}[^}]*)*)\\}`,
        );
        const sm = styleRe.exec(sheetMatch[1]);
        if (sm) {
          const body = sm[1];
          const hasSize =
            /width\s*:/.test(body) && /height\s*:/.test(body);
          const hasFlex = /flex\s*:/.test(body);

          if (!hasSize && !hasFlex) {
            violations.push({
              rule: "image-sizing",
              severity: "error",
              message: `Image with style "${styleRef[1]}" has no explicit width/height or flex sizing. Images without dimensions cause layout shifts.`,
              line: findLine(code, match[0]),
            });
          }
        }
      }
    } else {
      // Inline style or no style — check for width/height in props
      const hasInlineSize =
        /width\s*:/.test(props) && /height\s*:/.test(props);
      if (!hasInlineSize) {
        violations.push({
          rule: "image-sizing",
          severity: "error",
          message:
            "Image component has no explicit width/height or style with dimensions. Images without dimensions cause layout shifts.",
          line: findLine(code, match[0]),
        });
      }
    }
  }

  return violations;
}

function checkFlatListKeyExtractor(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  const flatListRe = /<FlatList\b([^>]*(?:\n[^>]*)*?)(?:\/>|>)/g;
  let match: RegExpExecArray | null;

  while ((match = flatListRe.exec(code)) !== null) {
    const props = match[1];
    if (!/keyExtractor\s*=/.test(props)) {
      violations.push({
        rule: "flatlist-key-extractor",
        severity: "error",
        message:
          "FlatList is missing keyExtractor prop. This causes poor performance and incorrect rendering during list updates.",
        line: findLine(code, match[0]),
      });
    }
  }

  return violations;
}

function checkNestedScrollViews(code: string): RuleViolation[] {
  const violations: RuleViolation[] = [];

  // Count ScrollView occurrences — if more than one, likely nested
  const scrollViews = code.match(/<ScrollView\b/g);

  if (scrollViews && scrollViews.length > 1) {
    // Find the second occurrence to report its line
    const firstIdx = code.indexOf("<ScrollView");
    const secondIdx = code.indexOf("<ScrollView", firstIdx + 1);

    violations.push({
      rule: "no-nested-scrollview",
      severity: "error",
      message:
        "Detected multiple ScrollViews which likely indicates nesting. Nested ScrollViews cause gesture conflicts and broken scrolling on both platforms.",
      line: secondIdx !== -1
        ? code.slice(0, secondIdx).split("\n").length
        : undefined,
    });
  }

  return violations;
}

// ── Public API ─────────────────────────────────────────────────────────

export class RulesEngine {
  /**
   * Validate generated screen code against design quality rules.
   * Returns an empty array when all rules pass.
   */
  validate(code: string, tokens: DesignTokens): RuleViolation[] {
    return [
      ...checkTouchTargets(code),
      ...checkFontSizes(code),
      ...checkColorContrast(code, tokens),
      ...checkSafeArea(code),
      ...checkScrollHandling(code),
      ...checkSpacing(code),
      ...checkPlatformAwareness(code),
      ...checkKeyboardHandling(code),
      ...checkAccessibilityLabels(code),
      ...checkEmptyState(code),
      ...checkLoadingState(code),
      ...checkImageSizing(code),
      ...checkFlatListKeyExtractor(code),
      ...checkNestedScrollViews(code),
    ];
  }
}
