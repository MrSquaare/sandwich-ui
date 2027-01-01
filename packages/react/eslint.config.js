import config from "@sandwich-ui/eslint-config";
import configReact from "@sandwich-ui/eslint-config-react";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["dist", "styled-system"]),
  config,
  configReact,
  {
    rules: {
      "react-refresh/only-export-components": [
        "error",
        {
          allowCompoundComponents: true,
          allowConstantExport: true,
          extraHOCs: [
            "createConsumerComponent",
            "createProviderComponent",
            "createRecipeComponent",
          ],
        },
      ],
    },
  },
);
