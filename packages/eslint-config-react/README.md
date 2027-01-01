# @sandwich-ui/eslint-config-react

ESLint configuration for React shared by the Sandwich UI packages.

## Installation

```shell
pnpm add -D --workspace @sandwich-ui/eslint-config-react
```

## Usage

```js title="eslint.config.js"
import config from "@sandwich-ui/eslint-config";
import configReact from "@sandwich-ui/eslint-config-react";
import { defineConfig } from "eslint/config";

export default defineConfig(config, configReact);
```

## Documentation

See the [Contributing Guide](../../CONTRIBUTING.md).
