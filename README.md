# Threat Academy

Next.js 15 application with Tailwind CSS, Clerk and a PostgreSQL database (Drizzle ORM), deployed to Google App Engine. Three security awareness games with progress, high scores, badges and leaderboards.

## Local development

Development happens in the dev container. It brings Node.js 22 and PostgreSQL 17, the versions
production runs, so nothing has to be installed on the host machine besides Docker.

1. Open the folder in VS Code and choose **Reopen in Container** (other options are in
   [.devcontainer/USAGE.md](.devcontainer/USAGE.md)).
2. In a terminal inside the container run `pnpm install`. This is needed after the first start and
   whenever the Docker volumes are removed.
3. Copy `.env.example` to `.env.local` and fill in the Clerk values.
4. Run `pnpm pushDb` once on a fresh database to create the tables.
5. Run `pnpm dev` and open http://localhost:3000, or the port set in `THREAT_ACADEMY_PORT_3000` if
   you chose another one.

`DATABASE_URL` is set by the dev container. Put other local variables in `.env.local`.

## Commands

| Command         | Purpose                                  |
| --------------- | ---------------------------------------- |
| `pnpm dev`      | dev server                               |
| `pnpm checkAll` | type check and ESLint                    |
| `pnpm pushDb`   | apply the Drizzle schema to the database |
| `pnpm build`    | production build                         |
| `pnpm start`    | serve the production build               |

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: it installs, lints and deploys to App
Engine with `gcloud app deploy` (`app.yaml`). The workflow needs these repository settings:

- variables: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL`,
  `NEXT_PUBLIC_CLERK_SIGN_UP_URL`, `NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL`
- secrets: `DATABASE_URL`, `CLERK_SECRET_KEY`, `GCP_SA_KEY`, `GCP_PROJECT_ID`

## Working with coding agents

`AGENTS.md` in the repository root holds the instructions for AI coding agents. Detailed guides live under `.claude/skills/` and are loaded on demand. `.claude/rules/` holds path-scoped rules, and is the place for rules that point an agent at a feature doc in `docs/` when it touches that area. `.claude/settings.json` is shared and wires the formatting hook in `.claude/hooks/`. Personal settings go in `.claude/settings.local.json`, which is ignored by Git.
