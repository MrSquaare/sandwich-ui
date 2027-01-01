import { base, react, storybook } from "@mrsquaare/config/oxlint";
import { defineConfig } from "oxlint";

export default defineConfig({
  extends: [base, react, storybook],
  ignorePatterns: [
    ".agents/**",
    "**/dist/**",
    "apps/docs/.astro/**",
    "apps/react-storybook/storybook-static/**",
    "apps/react-storybook/styled-system/**",
  ],
  overrides: [
    {
      files: ["apps/react-storybook/.storybook/main.ts"],
      rules: {
        "storybook/no-uninstalled-addons": [
          "error",
          { packageJsonLocation: "apps/react-storybook/package.json" },
        ],
      },
    },
  ],
  plugins: [],
  rules: {
    "react/only-export-components": [
      "error",
      {
        allowCompoundComponents: true,
        allowConstantExport: true,
        customHOCs: ["createConsumerComponent", "createProviderComponent", "createRecipeComponent"],
      },
    ],
  },
});
