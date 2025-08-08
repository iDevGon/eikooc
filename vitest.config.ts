import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    environmentOptions: {
      jsdom: {
        url: "https://localhost/",
      },
    },
    include: [
      "packages/**/__tests__/**/*.test.ts",
      "packages/**/__tests__/**/*.spec.ts",
    ],
    passWithNoTests: false,
    coverage: {
      reporter: ["text", "html"],
      all: true,
      include: ["packages/**/src/**/*.{ts,tsx}"],
      exclude: ["packages/**/dist/**", "**/__tests__/**"],
    },
  },
});
