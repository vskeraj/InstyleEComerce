FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files (build context is repo root)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy workspace packages and this app so pnpm install can resolve workspace deps
COPY packages ./packages
COPY apps/product-service ./apps/product-service

# Install all workspace dependencies
RUN pnpm install --frozen-lockfile

WORKDIR /app/apps/product-service

# Expose port (product-service runs on 8000 in code; adjust if needed)
EXPOSE 8000

# Run with tsx (no separate build step)
CMD ["pnpm", "exec", "tsx", "src/index.ts"]
