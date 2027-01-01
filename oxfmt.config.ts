import { base } from "@mrsquaare/config/oxfmt/base";
import { defineConfig } from "oxfmt";

export default defineConfig({
  ...base,
  ignorePatterns: [
    ".agents/**",
    "**/CHANGELOG.md",
    "apps/docs/.astro/**",
    "apps/react-storybook/storybook-static/**",
    "apps/react-storybook/styled-system/**",
    "packages/react/stats.html",
    "pnpm-lock.yaml",
  ],
});
