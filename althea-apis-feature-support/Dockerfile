# syntax=docker/dockerfile:1
# Build depuis la racine du monorepo (Render : Dockerfile Path = support-service/Dockerfile)

FROM node:20-alpine AS build

WORKDIR /app

COPY support-service/package.json support-service/package-lock.json ./
RUN npm ci

COPY support-service/ ./
RUN npx prisma generate
RUN npm prune --omit=dev

FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

COPY --from=build --chown=nodejs:nodejs /app ./

USER nodejs

EXPOSE 8081

CMD ["node", "server.js"]
