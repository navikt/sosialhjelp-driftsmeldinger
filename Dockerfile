FROM node:22 AS dependencies
RUN corepack enable

WORKDIR /app
COPY package.json .
COPY pnpm-lock.yaml .
COPY .npmrc.dockerbuild .npmrc
COPY pnpm-workspace.yaml .

RUN --mount=type=secret,id=NODE_AUTH_TOKEN NODE_AUTH_TOKEN=$(cat /run/secrets/NODE_AUTH_TOKEN) \
    pnpm i --prefer-offline --frozen-lockfile

FROM node:22-alpine AS builder
RUN corepack enable

ARG DIGISOS_ENV
ENV NEXT_PUBLIC_DIGISOS_ENV=${DIGISOS_ENV}
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
COPY --from=dependencies /app/node_modules/ node_modules/
COPY . .

RUN pnpm run build && pnpm prune --prod --ignore-scripts

FROM gcr.io/distroless/nodejs22-debian12 AS release

ARG DIGISOS_ENV
ENV NEXT_PUBLIC_DIGISOS_ENV=${DIGISOS_ENV}
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/package.json .
COPY --from=builder /app/.env.production .
COPY --from=builder /app/migrations migrations/
COPY --from=builder /app/.next/static .next/static/

CMD ["server.js"]
