import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: [
    ".agents/**",
    "**/CHANGELOG.md",
    "apps/docs/.astro/**",
    "apps/react-storybook/storybook-static/**",
    "apps/react-storybook/styled-system/**",
    "packages/react/stats.html",
    "pnpm-lock.yaml",
  ],
  sortImports: {
    groups: [
      "type-import",
      ["value-builtin", "value-external"],
      ["type-parent", "type-sibling", "type-index"],
      ["value-parent", "value-sibling", "value-index"],
      "unknown",
    ],
    newlinesBetween: true,
    order: "asc",
  },
});
