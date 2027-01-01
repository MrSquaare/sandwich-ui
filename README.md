# sandwich-ui

A tasty UI kit

## Table of contents

- [About](#about)
  - [Built with](#built-with)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## About

Sandwich UI is the UI kit of MrSquaare's personal projects.

This repository is a monorepo:

- [Core library](packages/core)
- [React library](packages/react)
- [Documentation](apps/docs)
- [React Storybook](apps/react-storybook)
- [ESLint configuration](packages/eslint-config)
- [ESLint configuration for React](packages/eslint-config-react)

### Built with

- [Panda CSS](https://panda-css.com/)
- [Ark UI](https://ark-ui.com/)
- [React](https://react.dev/)
- [Starlight](https://starlight.astro.build/)
- [Storybook](https://storybook.js.org/)
- [Turborepo](https://turborepo.com/)

## Getting started

### Prerequisites

1. Install [React](https://react.dev/) 18 or later
2. Install [Panda CSS](https://panda-css.com/docs/overview/getting-started#installation)

### Installation

1. Install the packages:

```shell
npm install @sandwich-ui/core @sandwich-ui/react
```

2. Configure Panda CSS: see [Getting started with Sandwich UI React](https://sandwich-ui.mrsquaare.fr/react/getting-started/).

## Usage

Use a component:

```jsx
import { Button } from "@sandwich-ui/react";

function Example() {
  return <Button>Click me</Button>;
}
```

See the [Sandwich UI documentation](https://sandwich-ui.mrsquaare.fr/) and the [React Storybook](https://sb-sandwich-ui.mrsquaare.fr/).

## Contributing

Bug reports, feature requests, and pull requests are welcome.
See the [Contributing Guide](CONTRIBUTING.md).

## Security

See the [Security Policy](SECURITY.md).

## License

Distributed under the [MIT](https://choosealicense.com/licenses/mit/) License.
See [LICENSE](LICENSE) for more information.
