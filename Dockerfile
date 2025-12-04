FROM gcr.io/distroless/nodejs24-debian12 AS release

ENV PORT=8080
ENV HOSTNAME=0.0.0.0
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

COPY package.json .
COPY .env.production .
COPY .next/standalone/ .
COPY .next/static/ .next/static
COPY migrations ./migrations

CMD ["server.js"]
