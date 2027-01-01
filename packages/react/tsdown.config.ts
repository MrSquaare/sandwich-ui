import { visualizer } from "rollup-plugin-visualizer";
import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  deps: {
    neverBundle: [
      "react",
      "react-dom",
      "@pandacss/dev",
      "@pandacss/types",
      "@ark-ui/react",
      /^@sandwich-ui\/styled-system(\/.*)?$/,
    ],
  },
  dts: true,
  entry: ["src/index.ts"],
  format: ["cjs", "esm"],
  plugins: [visualizer()],
});
