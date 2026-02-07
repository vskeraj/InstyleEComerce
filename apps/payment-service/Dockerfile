FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy root package files (build context is repo root)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy workspace packages and this app
COPY packages ./packages
COPY apps/payment-service ./apps/payment-service

# Install all workspace dependencies
RUN pnpm install --frozen-lockfile

WORKDIR /app/apps/payment-service

# Build (payment-service has tsc build)
RUN pnpm run build

EXPOSE 8004

CMD ["pnpm", "start"]
