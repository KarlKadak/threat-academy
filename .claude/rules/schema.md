---
paths:
  - "src/db/schema.ts"
  - "drizzle.config.ts"
---

The schema is applied with `pnpm pushDb` (`drizzle-kit push`), which changes the database in
`DATABASE_URL` directly. There are no migration files, and the deploy workflow does not touch the
production database. After changing `src/db/schema.ts`, run `pnpm pushDb` against the dev container
database. Never point it at production without the user asking for exactly that.
