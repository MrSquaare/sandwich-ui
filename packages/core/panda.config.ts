import { defineConfig } from "@pandacss/dev";
import presetBase from "@pandacss/preset-base";
import presetPanda from "@pandacss/preset-panda";

import { sandwichUIPreset } from "./src/preset";

export default defineConfig({
  forceImportExtension: true,
  include: ["./src/**/*.ts"],
  outdir: "dist/styled-system",
  prefix: "sw",
  preflight: true,
  presets: [presetBase, presetPanda, sandwichUIPreset],
  staticCss: {
    recipes: "*",
  },
});
