FROM node:22-alpine AS constructor

WORKDIR /aplicacion

RUN corepack enable && corepack prepare pnpm@latest --activate

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM node:22-alpine AS servidor

WORKDIR /aplicacion

RUN addgroup -S aplicacion && adduser -S aplicacion -G aplicacion
USER aplicacion

COPY --from=constructor /aplicacion/.next/standalone ./
COPY --from=constructor /aplicacion/.next/static ./.next/static
COPY --from=constructor /aplicacion/public ./public

EXPOSE 3000

ENV NODE_ENV=production

CMD ["node", "server.js"]
