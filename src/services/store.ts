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
      tokens: { ...DEFAULT_TOKENS },
      createdAt: now,
      updatedAt: now,
    };
  }

  getProject(): Project {
    return this.project;
  }

  getTokens(): DesignTokens {
    return { ...this.project.tokens };
  }

  updateTokens(updates: Partial<DesignTokens>): DesignTokens {
    const tokens = this.project.tokens;
    for (const [key, value] of Object.entries(updates)) {
      if (value !== undefined && key in tokens) {
        tokens[key as keyof DesignTokens] = value;
      }
    }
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
      tokens: { ...this.project.tokens },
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
