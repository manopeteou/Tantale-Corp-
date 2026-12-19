// Cette configuration réserve Vitest aux tests unitaires source.
// Les parcours navigateur sont exécutés séparément par Playwright.
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});
