# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Build — contexte Docker = racine du repo
#
# Render (recommandé) :
#   Root Directory          → (vide)
#   Dockerfile Path         → auth-cart-service/Dockerfile
#   Docker Build Context    → .
#
# Si Root Directory = auth-cart-service :
#   Dockerfile Path         → Dockerfile
#   Docker Build Context    → .
# ---------------------------------------------------------------------------

FROM node:20-alpine AS build

WORKDIR /app

COPY auth-cart-service/package.json auth-cart-service/package-lock.json ./
RUN npm ci

COPY auth-cart-service/ ./
RUN npx prisma generate
RUN npm prune --omit=dev

# ---------------------------------------------------------------------------
# Runtime
# ---------------------------------------------------------------------------

FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production

RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

COPY --from=build --chown=nodejs:nodejs /app ./

USER nodejs

# Render injecte PORT ; server.js lit process.env.PORT
EXPOSE 8080

CMD ["node", "server.js"]
