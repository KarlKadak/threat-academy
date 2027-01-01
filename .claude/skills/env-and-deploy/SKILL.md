---
name: env-and-deploy
description: Environment variables Threat Academy reads (DATABASE_URL, CLERK_SECRET_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and the other NEXT_PUBLIC_CLERK_ variables, .env.local, .env.example), the runtime versions pinned for Google App Engine, app.yaml, the gcp-build script, the GitHub Actions deploy workflow and what .gcloudignore leaves out of the upload. Use when a variable is added, missing or misconfigured, before running pnpm build, when changing the Node.js, pnpm or PostgreSQL version, or when touching deployment.
---

# Environment and deployment

## Variables

- `DATABASE_URL` - PostgreSQL connection string. Set by the dev container, do not define it in an
  `.env` file there (see the `dev-container` skill). `src/db/db.ts` and `drizzle.config.ts` load
  `.env*` files through `src/envConfig.ts`, and a value already in the environment wins over them.
- `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk keys. Locally in `.env.local`.
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`,
  `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL` - read by Clerk itself, not by code in `src/`.
- `NODE_ENV` - `src/db/db.ts` turns SSL on for the database connection only when it is
  `production`.

`.env.example` lists the variables that go in `.env.local`. `.gitignore` ignores every `.env*` file
except `.env.example`. A new variable goes in this list, in `.env.example` if it is set locally,
and in the "Create .env" step of the deploy workflow. Never print the values of secrets.

## Versions

Production is Google App Engine. The project uses Node.js 22 (`nodejs22`) and PostgreSQL 17. These
places change together:

- the `node` and `db` image tags and the `postgresql-client-<major>` package in
  `.devcontainer/docker-compose.yml`
- `runtime` in `app.yaml`
- `node-version` in `.github/workflows/deploy.yml`

pnpm is not pinned in `package.json`. The dev container installs the newest 10.x, the workflow and
the `gcp-build` script install whatever `npm install -g pnpm` gives.

## Building

- Do not build without the user's confirmation.
- `pnpm build` sets `NODE_ENV=production` itself and uses webpack.
- `.next` is a Docker volume in the dev container and is shared by the dev server and the build.
  Stop the dev server before building.

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main` and on manual dispatch. It writes
`.env` from repository secrets (`DATABASE_URL`, `CLERK_SECRET_KEY`) and variables (the
`NEXT_PUBLIC_CLERK_` ones), installs, runs `pnpm lint --quiet` and then `gcloud app deploy` with
`GCP_SA_KEY` and `GCP_PROJECT_ID`. It does not change the database schema: `pnpm pushDb` is run by
hand.

App Engine installs and builds on its side with the `gcp-build` script, and `pnpm start` is the
`app.yaml` entrypoint. The uploaded `.env` is how the app gets its configuration there, both during
`next build` and at runtime. `.gcloudignore` therefore lists what to leave out explicitly and must
never exclude `.env`. Without the file gcloud would fall back to `.gitignore`, which does. It
leaves out version control and CI files, the dev container, agent configuration, docs,
`node_modules`, build output and local env files. Add a new top-level folder that production does
not need there.
