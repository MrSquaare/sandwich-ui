# Contributing Guide

## Table of contents

- [Guidelines](#guidelines)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Development](#development)
- [Documentation](#documentation)

## Guidelines

Read the [Guidelines](GUIDELINES.md) before opening an issue or a pull request.

## Getting started

### Prerequisites

1. Install [Node.js](https://nodejs.org/) (version in [.nvmrc](.nvmrc))
2. Install [pnpm](https://pnpm.io/installation) (version in [package.json](package.json))

### Installation

1. Clone the repository:

```shell
git clone https://github.com/MrSquaare/sandwich-ui.git
```

2. Enter the repository:

```shell
cd sandwich-ui
```

3. Install the dependencies:

```shell
pnpm install
```

## Development

Start the development servers:

```shell
pnpm dev
```

Build the packages:

```shell
pnpm build
```

Lint and check the format of the code, after a build:

```shell
pnpm root:check
pnpm check
```

Fix the lint and format issues:

```shell
pnpm root:check:fix
pnpm check:fix
```

## Documentation

The documentation is a [Starlight](https://starlight.astro.build/) site in [apps/docs](apps/docs). Start it locally:

```shell
pnpm --filter @sandwich-ui/docs dev
```

Update the documentation in the same pull request as the change it describes.
