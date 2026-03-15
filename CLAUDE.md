# Mokkoi MCP Server

Mokkoi is an AI-native mobile design tool that runs as a Model Context Protocol (MCP) server. It generates, validates, and exports production-ready React Native screens with a built-in design token system and rules engine.

## Architecture

```
src/
├── index.ts                 # MCP server entry point — registers all 9 tools
├── types.ts                 # TypeScript interfaces: DesignTokens, Screen, Project, RuleViolation
├── constants.ts             # Default design tokens (dark theme), category arrays
├── schemas/
│   └── index.ts             # Zod validation schemas for all tool inputs
└── services/
    ├── generator.ts         # ScreenGenerator — 14 template methods producing React Native code
    ├── store.ts             # ProjectStore — in-memory state (screens, tokens, project metadata)
    └── rules.ts             # RulesEngine — 7 design quality validators run post-generation
```

## Tech Stack

- **Runtime**: Node.js with TypeScript (strict mode)
- **MCP SDK**: `@modelcontextprotocol/sdk` — server tools via `StdioServerTransport`
- **Validation**: `zod` — runtime schema validation for all tool inputs
- **Build**: `tsc` (no bundler)

## Tools (9 total)

All tool names use `mokkoi_` prefix and `snake_case`.

| Tool | Description |
|------|-------------|
| `mokkoi_create_screen` | Generate a new React Native screen. Runs rules engine and returns violations. |
| `mokkoi_get_screen` | Retrieve a screen by ID with full code |
| `mokkoi_update_screen` | Update screen properties; set `regenerate: true` to rebuild code |
| `mokkoi_delete_screen` | Delete a screen by ID |
| `mokkoi_list_screens` | List all screens, optionally filtered by category |
| `mokkoi_export_screen` | Export screen code as `"component"` (no imports) or `"full-file"` |
| `mokkoi_get_tokens` | Return the current 9-color design token palette |
| `mokkoi_update_tokens` | Update design tokens (hex validated via Zod regex). Affects new screens only. |
| `mokkoi_project_info` | Return project overview: name, screen count, tokens, timestamps |

## Design Token System

9-color palette injected into generated StyleSheet code at creation time:

- **Structural**: `background`, `surface`
- **Interactive**: `primary`, `accent`
- **Text**: `text`, `textSecondary`
- **Border**: `border`
- **States**: `error`, `success`

Defaults are a dark theme (deep blue `#0F172A` background, blue `#3B82F6` primary). Tokens are cloned into each screen at creation so global token changes don't retroactively alter existing screens.

## Screen Generator

`ScreenGenerator.generate()` routes by category + name/description keywords:

- **auth** → login (default) or signup (if name/desc contains "signup"/"register")
- **dashboard** → dashboard (default) or home (if "home"/"feed")
- **list** → list (default) or notifications (if "notif")
- **detail** → detail screen
- **onboarding** → onboarding walkthrough
- **settings** → settings
- **profile** → profile
- **other** → chat (if "chat"/"message"), search (if "search"/"discover"), empty state (if "empty"/"no-data"), or generic fallback

All templates produce complete React Native functional components with `SafeAreaView`, `StatusBar`, `StyleSheet.create()`, design token colours, and accessibility props.

## Rules Engine

`RulesEngine.validate(code, tokens)` returns `RuleViolation[]`. Integrated into `mokkoi_create_screen`.

| Rule | Severity | Check |
|------|----------|-------|
| `touch-target` | warning | TouchableOpacity/Pressable styles must have minHeight ≥ 44 |
| `font-size-minimum` | error | No fontSize below 12px |
| `font-size-body` | warning | Body text styles should use fontSize ≥ 16px |
| `color-contrast` | error | WCAG AA ≥ 4.5:1 contrast ratio for text on background/surface |
| `safe-area` | error | Screen must use SafeAreaView as root container |
| `scroll-handling` | warning | Screens with >8 content elements need ScrollView/FlatList |
| `spacing-grid` | warning | All padding/margin/gap values should be multiples of 4 |
| `platform-awareness` | warning | Should include Platform.OS checks for iOS/Android differences |

## Screen Categories

`auth`, `settings`, `profile`, `dashboard`, `list`, `detail`, `form`, `onboarding`, `other`

## Coding Conventions

- Register tools with `server.tool()` — always `mokkoi_` prefix, `snake_case` names
- Define Zod schemas in `src/schemas/index.ts` for all tool inputs
- Hex colour inputs validated with `/^#[0-9A-Fa-f]{6}$/`
- Default theme is dark; tokens use hex strings
- Generated code uses template literals with `${t.tokenName}` injection
- Each template is a private method on `ScreenGenerator` named `generate<Type>Screen`
- Imports use `.js` extensions (ESM resolution)
- Always run `npm run build` after changes to verify TypeScript compilation
- Commit after every meaningful change

## Commands

```bash
npm run build    # Compile TypeScript → dist/
npm run start    # Run compiled server
npm run dev      # Run with tsx (no build needed)
```
