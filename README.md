# Threat Academy

**This project is discontinued.** The repository now deploys only the static farewell page in `site/`. The application code is kept for reference.

Next.js 15 application with Tailwind CSS, Clerk and a PostgreSQL database (Drizzle ORM), formerly deployed to Google App Engine. Three security awareness games with progress, high scores, badges and leaderboards.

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

Every push to `main` that changes `site/` runs `.github/workflows/pages.yml`, which publishes that
folder to GitHub Pages. It can also be started by hand from the Actions tab. There is no build step
and it needs no secrets or variables. In the repository settings, the Pages source has to be
"GitHub Actions".

The application is no longer deployed anywhere. `app.yaml`, `.gcloudignore` and the `gcp-build`
script are left over from App Engine.

## Farewell page

`site/index.html` is edited by hand and holds both languages, English and Estonian, along with
browser-only versions of the three games. A text change has to be made in both languages. The
workflow creates `404.html` from it, so old addresses show the same page.

## Working with coding agents

`AGENTS.md` in the repository root holds the instructions for AI coding agents. Detailed guides live under `.claude/skills/` and are loaded on demand. `.claude/rules/` holds path-scoped rules, and is the place for rules that point an agent at a feature doc in `docs/` when it touches that area. `.claude/settings.json` is shared and wires the formatting hook in `.claude/hooks/`. Personal settings go in `.claude/settings.local.json`, which is ignored by Git.
