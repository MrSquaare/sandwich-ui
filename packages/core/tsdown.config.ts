import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  deps: {
    neverBundle: ["@pandacss/dev", "@pandacss/types"],
  },
  dts: true,
  entry: ["src/preset/index.ts", "src/plugin/index.ts"],
  format: ["cjs", "esm"],
  plugins: [visualizer()],
});
