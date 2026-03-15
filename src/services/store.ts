import { randomUUID } from "node:crypto";
import type {
  Screen,
  DesignTokens,
  Project,
  ScreenCategory,
} from "../types.js";
import { DEFAULT_TOKENS, DEFAULT_PROJECT_NAME } from "../constants.js";

export class ProjectStore {
  private project: Project;

  constructor() {
    const now = new Date().toISOString();
    this.project = {
      id: randomUUID(),
      name: DEFAULT_PROJECT_NAME,
      appCategory: "other",
      screens: new Map(),
      tokens: { ...DEFAULT_TOKENS, spacing: { ...DEFAULT_TOKENS.spacing } },
      createdAt: now,
      updatedAt: now,
    };
  }

  getProject(): Project {
    return this.project;
  }

  getTokens(): DesignTokens {
    return {
      ...this.project.tokens,
      spacing: { ...this.project.tokens.spacing },
    };
  }

  updateTokens(updates: Partial<DesignTokens>): DesignTokens {
    const tokens = this.project.tokens;
    if (updates.background !== undefined) tokens.background = updates.background;
    if (updates.surface !== undefined) tokens.surface = updates.surface;
    if (updates.primary !== undefined) tokens.primary = updates.primary;
    if (updates.accent !== undefined) tokens.accent = updates.accent;
    if (updates.text !== undefined) tokens.text = updates.text;
    if (updates.textSecondary !== undefined) tokens.textSecondary = updates.textSecondary;
    if (updates.border !== undefined) tokens.border = updates.border;
    if (updates.error !== undefined) tokens.error = updates.error;
    if (updates.success !== undefined) tokens.success = updates.success;
    if (updates.fontFamily !== undefined) tokens.fontFamily = updates.fontFamily;
    if (updates.spacing !== undefined) tokens.spacing = { ...updates.spacing };
    this.project.updatedAt = new Date().toISOString();
    return this.getTokens();
  }

  createScreen(params: {
    name: string;
    category: ScreenCategory;
    description: string;
    components: string[];
    code: string;
  }): Screen {
    const now = new Date().toISOString();
    const screen: Screen = {
      id: randomUUID(),
      ...params,
      tokens: { ...this.project.tokens, spacing: { ...this.project.tokens.spacing } },
      createdAt: now,
      updatedAt: now,
    };
    this.project.screens.set(screen.id, screen);
    this.project.updatedAt = now;
    return screen;
  }

  getScreen(id: string): Screen | undefined {
    return this.project.screens.get(id);
  }

  updateScreen(
    id: string,
    updates: {
      name?: string;
      category?: ScreenCategory;
      description?: string;
      components?: string[];
      code?: string;
    }
  ): Screen | undefined {
    const screen = this.project.screens.get(id);
    if (!screen) return undefined;

    if (updates.name !== undefined) screen.name = updates.name;
    if (updates.category !== undefined) screen.category = updates.category;
    if (updates.description !== undefined)
      screen.description = updates.description;
    if (updates.components !== undefined)
      screen.components = updates.components;
    if (updates.code !== undefined) screen.code = updates.code;

    screen.updatedAt = new Date().toISOString();
    this.project.updatedAt = new Date().toISOString();
    return screen;
  }

  deleteScreen(id: string): boolean {
    const deleted = this.project.screens.delete(id);
    if (deleted) {
      this.project.updatedAt = new Date().toISOString();
    }
    return deleted;
  }

  listScreens(category?: ScreenCategory): Screen[] {
    const screens = Array.from(this.project.screens.values());
    if (category) {
      return screens.filter((s) => s.category === category);
    }
    return screens;
  }

  getProjectInfo() {
    return {
      id: this.project.id,
      name: this.project.name,
      appCategory: this.project.appCategory,
      screenCount: this.project.screens.size,
      screens: this.listScreens().map((s) => ({
        id: s.id,
        name: s.name,
        category: s.category,
      })),
      tokens: this.getTokens(),
      createdAt: this.project.createdAt,
      updatedAt: this.project.updatedAt,
    };
  }
}
