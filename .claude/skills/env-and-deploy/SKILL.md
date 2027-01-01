---
name: env-and-deploy
description: Environment variables Threat Academy reads (DATABASE_URL, CLERK_SECRET_KEY, NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and the other NEXT_PUBLIC_CLERK_ variables, .env.local, .env.example), the pinned runtime versions, and the deployment of the static farewell page in site/ to GitHub Pages (.github/workflows/pages.yml, 404.html). Use when a variable is added, missing or misconfigured, before running pnpm build, when changing the Node.js, pnpm or PostgreSQL version, when editing site/, or when touching deployment.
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
except `.env.example`. A new variable goes in this list, in `.env.example` if it is set locally. Never print the values of secrets.

## Versions

The application ran on Google App Engine. The project uses Node.js 22 (`nodejs22`) and PostgreSQL 17. These
places change together:

- the `node` and `db` image tags and the `postgresql-client-<major>` package in
  `.devcontainer/docker-compose.yml`
- `runtime` in `app.yaml`

pnpm is not pinned in `package.json`. The dev container installs the newest 10.x, and
the `gcp-build` script installs whatever `npm install -g pnpm` gives.

## Building

- Do not build without the user's confirmation.
- `pnpm build` sets `NODE_ENV=production` itself and uses webpack.
- `.next` is a Docker volume in the dev container and is shared by the dev server and the build.
  Stop the dev server before building.

## Deployment

The application is discontinued and not deployed. `app.yaml`, `.gcloudignore` and the `gcp-build`
script are leftovers from App Engine.

`.github/workflows/pages.yml` publishes `site/` to GitHub Pages on pushes to `main` that change it,
and on manual dispatch. There is no build step and there are no secrets.

- `site/index.html` is edited by hand. It holds English and Estonian side by side (`.en` and `.et`),
  so every text change is made twice. Keep all its links relative.
- The workflow creates `404.html` from `index.html` with a `<base>` tag for the current base path, so
  old addresses such as `/et/scenarios` show the page. After changing the custom domain, run the
  workflow again, because the base path may have changed.
- The language comes from `#en` or `#et`, then `/et` in the path, then the browser.
- The game texts were copied from `locales/`. Three things differ on purpose: the answers to quiz
  questions 5 and 6 are corrected to match their explanations, and the sender of the Estonian CEO
  email and a phone number are made up.
