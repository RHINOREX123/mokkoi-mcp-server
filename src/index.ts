#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { ProjectStore } from "./services/store.js";
import { ScreenGenerator } from "./services/generator.js";
import { RulesEngine } from "./services/rules.js";
import { ProjectScanner, TokenMapper } from "./services/scanner.js";
import {
  CreateScreenSchema,
  GetScreenSchema,
  UpdateScreenSchema,
  DeleteScreenSchema,
  ListScreensSchema,
  ExportScreenSchema,
  UpdateTokensSchema,
  ScanProjectSchema,
  ApplyScannedTokensSchema,
} from "./schemas/index.js";

const store = new ProjectStore();
const generator = new ScreenGenerator();
const rules = new RulesEngine();
const scanner = new ProjectScanner();
const tokenMapper = new TokenMapper();

const server = new McpServer({
  name: "mokkoi",
  version: "0.1.0",
});

// ── Tool 1: Create Screen ──────────────────────────────────────────────

server.tool(
  "mokkoi_create_screen",
  "Create a new React Native screen with auto-generated production-ready code",
  CreateScreenSchema,
  async (args) => {
    const tokens = store.getTokens();

    const code = generator.generate({
      name: args.name,
      category: args.category,
      description: args.description,
      components: args.components,
      tokens,
      appCategory: args.appCategory ?? store.getProject().appCategory,
      platform: args.platform,
    });

    const violations = rules.validate(code, tokens);

    const screen = store.createScreen({
      name: args.name,
      category: args.category,
      description: args.description,
      components: args.components,
      code,
    });

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              success: true,
              screen: {
                id: screen.id,
                name: screen.name,
                category: screen.category,
                description: screen.description,
                components: screen.components,
                createdAt: screen.createdAt,
              },
              code: screen.code,
              violations:
                violations.length > 0 ? violations : undefined,
              violationSummary:
                violations.length > 0
                  ? `${violations.filter((v) => v.severity === "error").length} errors, ${violations.filter((v) => v.severity === "warning").length} warnings`
                  : "All rules passed",
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// ── Tool 2: Get Screen ─────────────────────────────────────────────────

server.tool(
  "mokkoi_get_screen",
  "Retrieve a screen by its ID, including its generated React Native code",
  GetScreenSchema,
  async (args) => {
    const screen = store.getScreen(args.screenId);
    if (!screen) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({
              error: `Screen not found: ${args.screenId}`,
            }),
          },
        ],
        isError: true,
      };
    }

    return {
      content: [
        { type: "text" as const, text: JSON.stringify({ screen }, null, 2) },
      ],
    };
  }
);

// ── Tool 3: Update Screen ──────────────────────────────────────────────

server.tool(
  "mokkoi_update_screen",
  "Update an existing screen's properties and optionally regenerate its code",
  UpdateScreenSchema,
  async (args) => {
    const existing = store.getScreen(args.screenId);
    if (!existing) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({
              error: `Screen not found: ${args.screenId}`,
            }),
          },
        ],
        isError: true,
      };
    }

    let code: string | undefined;
    if (args.regenerate) {
      code = generator.generate({
        name: args.name ?? existing.name,
        category: args.category ?? existing.category,
        description: args.description ?? existing.description,
        components: args.components ?? existing.components,
        tokens: store.getTokens(),
        appCategory: store.getProject().appCategory,
      });
    }

    const updated = store.updateScreen(args.screenId, {
      ...(args.name !== undefined ? { name: args.name } : {}),
      ...(args.category !== undefined ? { category: args.category } : {}),
      ...(args.description !== undefined
        ? { description: args.description }
        : {}),
      ...(args.components !== undefined
        ? { components: args.components }
        : {}),
      ...(code !== undefined ? { code } : {}),
    });

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ success: true, screen: updated }, null, 2),
        },
      ],
    };
  }
);

// ── Tool 4: Delete Screen ──────────────────────────────────────────────

server.tool(
  "mokkoi_delete_screen",
  "Permanently delete a screen from the project",
  DeleteScreenSchema,
  async (args) => {
    const deleted = store.deleteScreen(args.screenId);
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            deleted
              ? { success: true, message: `Screen ${args.screenId} deleted` }
              : { error: `Screen not found: ${args.screenId}` }
          ),
        },
      ],
      isError: !deleted,
    };
  }
);

// ── Tool 5: List Screens ──────────────────────────────────────────────

server.tool(
  "mokkoi_list_screens",
  "List all screens in the project, optionally filtered by category",
  ListScreensSchema,
  async (args) => {
    const screens = store.listScreens(args.category);
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              count: screens.length,
              screens: screens.map((s) => ({
                id: s.id,
                name: s.name,
                category: s.category,
                description: s.description,
                updatedAt: s.updatedAt,
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// ── Tool 6: Export Screen ──────────────────────────────────────────────

server.tool(
  "mokkoi_export_screen",
  "Export a screen's React Native code, ready to save to a file",
  ExportScreenSchema,
  async (args) => {
    const screen = store.getScreen(args.screenId);
    if (!screen) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({
              error: `Screen not found: ${args.screenId}`,
            }),
          },
        ],
        isError: true,
      };
    }

    let code = screen.code;
    if (args.format === "component") {
      const componentStart = code.indexOf("const ");
      if (componentStart !== -1) {
        code = code.substring(componentStart);
      }
    }

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              fileName: `${screen.name}.tsx`,
              format: args.format,
              code,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// ── Tool 7: Get Design Tokens ──────────────────────────────────────────

server.tool(
  "mokkoi_get_tokens",
  "Retrieve the current design token palette (colors, theme values)",
  async () => {
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ tokens: store.getTokens() }, null, 2),
        },
      ],
    };
  }
);

// ── Tool 8: Update Design Tokens ───────────────────────────────────────

server.tool(
  "mokkoi_update_tokens",
  "Update design tokens (colors). Changes apply to newly created screens.",
  UpdateTokensSchema,
  async (args) => {
    const tokens = store.updateTokens(args);
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify({ success: true, tokens }, null, 2),
        },
      ],
    };
  }
);

// ── Tool 9: Project Info ───────────────────────────────────────────────

server.tool(
  "mokkoi_project_info",
  "Get an overview of the current project: screens, tokens, and metadata",
  async () => {
    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(store.getProjectInfo(), null, 2),
        },
      ],
    };
  }
);

// ── Tool 10: Scan Project ─────────────────────────────────────────────

server.tool(
  "mokkoi_scan_project",
  "Scan a React Native / Expo project directory to extract its design system: colors, components, fonts, spacing, and navigation structure",
  ScanProjectSchema,
  async (args) => {
    try {
      const result = await scanner.scan(args.projectPath, args.maxDepth);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                success: true,
                summary: {
                  filesScanned: result.filesScanned,
                  uniqueColors: result.colors.length,
                  components: result.components.length,
                  fontFamilies: result.fontFamilies.length,
                  spacingValues: result.spacingPatterns.length,
                  navigationScreens: result.navigation.length,
                },
                ...result,
              },
              null,
              2
            ),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify({
              error: `Failed to scan project: ${error instanceof Error ? error.message : String(error)}`,
            }),
          },
        ],
        isError: true,
      };
    }
  }
);

// ── Tool 11: Apply Scanned Tokens ─────────────────────────────────────

server.tool(
  "mokkoi_apply_scanned_tokens",
  "Map scanned project colors, fonts, and spacing to Mokkoi design tokens. Use after mokkoi_scan_project to make generated screens match the user's existing design system.",
  ApplyScannedTokensSchema,
  async (args) => {
    const result = tokenMapper.mapToTokens(
      args.colors,
      args.fontFamilies,
      args.spacingPatterns
    );

    const updatedTokens = store.updateTokens(result.tokens);

    return {
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            {
              success: true,
              message:
                "Design tokens updated to match your project. New screens will use these tokens.",
              tokens: updatedTokens,
              mappings: result.mappings,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

// ── Start Server ───────────────────────────────────────────────────────

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Mokkoi MCP server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
