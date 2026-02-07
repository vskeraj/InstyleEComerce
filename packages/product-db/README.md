# @repo/product-db

Shared Prisma client and PostgreSQL schema for products, categories, and orders.

## Prisma status

- **Schema**: `prisma/schema.prisma` — models: `Product`, `Category`, `Order` (with `OrderStatus` enum).
- **Client**: Generated to `generated/prisma` (used by product-service and any app that depends on this package).
- **Migrations**: Stored in `prisma/migrations`; applied with the commands below.

## Environment

Create a `.env` file in this package (or in the repo root) with:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

Example for local Postgres:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/instyle?schema=public"
```

The Prisma CLI and `prisma.config.ts` load this via `dotenv` when you run commands from this package.

## How to migrate

From the **repo root** (recommended):

```bash
pnpm --filter @repo/product-db db:migrate
```

Or from this package:

```bash
cd packages/product-db
pnpm db:migrate
```

- **`db:migrate`** = `prisma migrate dev --skip-generate` — applies pending migrations and creates new ones if you changed the schema. Use this during development.
- **`db:deploy`** = `prisma migrate deploy` — applies pending migrations only (no schema changes). Use this in CI/production.
- **`db:generate`** = `prisma generate` — regenerates the Prisma client (also runs on `pnpm install` in this package).
- **`db:studio`** = `prisma studio` — opens Prisma Studio to inspect/edit data.

### Create a new migration after changing the schema

1. Edit `prisma/schema.prisma`.
2. Run: `pnpm --filter @repo/product-db db:migrate` and enter a migration name when prompted.
3. Commit the new migration folder under `prisma/migrations/`.

### Apply existing migrations (e.g. on another machine or in production)

```bash
pnpm --filter @repo/product-db db:deploy
```

Ensure `DATABASE_URL` points to the correct database.

## Summary

| Task                    | Command                                              |
|-------------------------|------------------------------------------------------|
| Apply dev migrations   | `pnpm --filter @repo/product-db db:migrate`          |
| Apply prod migrations  | `pnpm --filter @repo/product-db db:deploy`           |
| Regenerate client      | `pnpm --filter @repo/product-db db:generate`        |
| Open Prisma Studio     | `pnpm --filter @repo/product-db db:studio`           |
