FROM node:26.15.1-alpine3.25@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS base

ENV PNPM_HOME="/pnpm"

ENV PATH="${PATH}:${PNPM_HOME}"
ENV TURBO_TELEMETRY_DISABLED="1"
ENV STORYBOOK_DISABLE_TELEMETRY="1"

WORKDIR "/usr/src/app"

COPY ./package.json ./pnpm-lock.yaml ./pnpm-workspace.yaml ./
RUN npm install --global corepack@0.37.0 && corepack enable pnpm
COPY ./packages/core/package.json ./packages/core/
COPY ./packages/react/package.json ./packages/react/
COPY ./apps/react-storybook/package.json ./apps/react-storybook/


FROM base AS build

RUN --mount=type=cache,id=pnpm,target=/pnpm/store pnpm install --frozen-lockfile

COPY ./turbo.json ./turbo.json
COPY ./packages/core ./packages/core
COPY ./packages/react ./packages/react
COPY ./apps/react-storybook ./apps/react-storybook
RUN pnpm build


FROM nginx:1.31.11-alpine3.24@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8 AS production

COPY --from=build /usr/src/app/apps/react-storybook/storybook-static/ /usr/share/nginx/html

EXPOSE 80
