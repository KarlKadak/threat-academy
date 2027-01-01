---
name: dev-container
description: The Threat Academy dev container environment. Covers which host port the dev server is published on (THREAT_ACADEMY_PORT_3000), the compose Postgres and DATABASE_URL, the environment variables set by devcontainer.json, the node_modules and .next Docker volumes, the pinned Node.js and PostgreSQL versions, and where Claude Code's config lives. Use when the user asks for the app URL or port, when a module is missing after a rebuild, when a database or environment variable question comes up, or before changing anything under .devcontainer.
---

# Dev container

Full usage notes are in `.devcontainer/USAGE.md`. The facts an agent needs most are here.

## Database

`devcontainer.json` sets `DATABASE_URL` to the compose Postgres at `db:5432`, database
`threat_academy` (PostgreSQL 17). `psql` and `pg_dump` in the container are version 17, matching
the `db` service. The `db` service has no volume: the data is gone when the `threat-academy-db`
container is removed or recreated. `pnpm pushDb` creates the tables again.

## Ports

Inside the container the server always listens on 3000. On the host, Docker publishes it on the
port named in `THREAT_ACADEMY_PORT_3000` (default 3000, see `.devcontainer/docker-compose.yml`).
Whoever runs the container picks the value, it changes over time and it is deliberately not written
down anywhere, so read it from the live environment instead of assuming the default:

```bash
env | grep THREAT_ACADEMY_PORT_
```

The `node` service mirrors the variable into the container for exactly this purpose. If it is
absent the container needs a rebuild. Read the mapping from the host machine with
`docker port threat-academy-node` instead. Never quote a container port as a host address.

The app has no public URL variable, so nothing in the repo depends on the host port. VS Code does
not auto-forward port 3000 (`onAutoForward: ignore`) and its Ports view only lists VS Code's own
tunnels, so the Docker mapping does not appear there.

## Dependencies and caches

- `node_modules` and `.next` are named Docker volumes (`threat-academy-node-modules`,
  `threat-academy-next`), kept off the virtiofs workspace mount for speed. They start empty: after
  the first start of a new container or after removing the volumes, `pnpm install` has to be run
  inside the container. A missing module right after a rebuild usually means that has not happened
  yet.
- `pnpm dev` uses Turbopack, `pnpm build` uses webpack. Keep `next.config.ts` free of config that
  only one of them understands (a `webpack` function is ignored by Turbopack).
- The dev server does not type check or lint. `pnpm checkAll` does.
- `.next` and `node_modules` are volume mount points. To clear them, empty them
  (`find .next -mindepth 1 -delete`). Removing the folder itself fails.
- Do not chain `pushDb` or code generation in front of the `dev` script. They stay separate
  scripts, run when needed.

## Tooling

- Claude Code's config directory is `/workspace/.devcontainer/.claude` (git-ignored), so sessions
  and settings survive container rebuilds. Project settings, skills, rules and hooks are in
  `/workspace/.claude` and are tracked.
- `CLAUDE.md`, `skills/`, `commands/` and `agents/` in that config directory are read-only bind
  mounts of the host machine's `~/.claude` (see `docker-compose.yml`). Personal configuration is
  changed on the host, not in the container and not in this repo. Never make these mounts writable.
  Plugins, settings and the login stay per container.
- The pnpm store is `/workspace/.devcontainer/.pnpm-store` (`NPM_CONFIG_STORE_DIR` in
  `devcontainer.json`, git-ignored), so a reinstall into an empty `node_modules` volume does not
  download everything again. It is on a different filesystem than `node_modules`, so pnpm copies
  instead of hard-linking. That is expected. pnpm 10 reads the `NPM_CONFIG_` name. Check the
  variable name when moving to a newer pnpm major.
- pnpm is installed globally at the newest 10.x when the container starts (`docker-compose.yml`).
  Packages allowed to run install scripts are listed under `onlyBuiltDependencies` in
  `pnpm-workspace.yaml`.
- Bash history is kept in `.devcontainer/.bash_history` (git-ignored).
- The images are pinned to the versions production runs (App Engine Node.js 22, PostgreSQL 17). Do
  not switch them to `latest`. Changes to `docker-compose.yml` or `devcontainer.json` need a
  container rebuild, which the user does from the host machine.
- The variables from `devcontainer.json` exist only in VS Code's terminals. A plain `docker exec`
  shell does not have `DATABASE_URL`, `CLAUDE_CONFIG_DIR` or `NPM_CONFIG_STORE_DIR`.
- `.devcontainer/` is excluded from ESLint (`.eslintrc.json`), TypeScript (`tsconfig.json`) and
  Prettier (`.prettierignore`). A new tool that scans the whole workspace needs the same exclusion.
