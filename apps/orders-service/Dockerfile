FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files (build context is repo root)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy workspace packages and this app
COPY packages ./packages
COPY apps/orders-service ./apps/orders-service

# Install all workspace dependencies
RUN pnpm install --frozen-lockfile

WORKDIR /app/apps/orders-service

EXPOSE 8001

CMD ["pnpm", "exec", "tsx", "src/index.ts"]
