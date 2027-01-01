# Using the dev container for local development

**NB!** If you're using VS Code, following the [official documentation](https://code.visualstudio.com/docs/devcontainers/containers) is recommended as the instructions are subject to change.

This guide explains how to use the provided dev container files to set up a consistent development environment locally.

**NB!** The container sets `DATABASE_URL` itself. Do not define it in any of your `.env` files, or define it as `postgres://postgres:postgres@db:5432/threat_academy`.

## Prerequisites

- **VS Code users**: install the following:
  - [Docker Desktop](https://www.docker.com/products/docker-desktop/)
  - [Dev Containers VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- **Non-VS Code users**: have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

`~/.claude/CLAUDE.md` has to exist on the host machine before the container starts (an empty file is enough), see "Claude Code" below.

## Steps for VS Code users

1. Open the project folder in VS Code.
2. If prompted, click **Reopen in Container**. If not:
   - Open the Command Palette (`Ctrl+Shift+P` or `Cmd+Shift+P`).
   - Search for and select **Dev Containers: Reopen in Container**.
3. Wait for the container to start, then run `pnpm install` in a terminal inside it.
4. Copy `.env.example` to `.env.local` and fill in the Clerk values.
5. On a fresh database run `pnpm pushDb` to create the tables.

## Steps for non-VS Code users

1. Start the container using the provided `docker-compose.yml` file:
   ```bash
   docker compose -f .devcontainer/docker-compose.yml up -d
   ```
2. Access the container's shell as the `node` user:
   ```bash
   docker exec -it -u node -w /workspace threat-academy-node bash
   ```
3. Use your preferred editor or tools inside the container.

The variables in `devcontainer.json` (`DATABASE_URL`, `CLAUDE_CONFIG_DIR`, `NPM_CONFIG_STORE_DIR` and the rest) are only set for VS Code's terminals. In a plain `docker exec` shell, export them yourself.

To stop the container, run:

```bash
docker compose -f .devcontainer/docker-compose.yml down
```

## Versions

The images are pinned to what production runs on Google Cloud: Node.js 22 (the App Engine runtime in `app.yaml`) and PostgreSQL 17. `psql` and `pg_dump` in the container are version 17, matching the `db` service. When production moves to a newer version, change the image tags and the client package in `docker-compose.yml`, `runtime` in `app.yaml` and `node-version` in `.github/workflows/deploy.yml` together.

The `db` service has no volume, so its data lives as long as the `threat-academy-db` container does. Removing or recreating that container gives an empty database, and `pnpm pushDb` creates the tables again.

## Dependencies and caches

`node_modules` and `.next` are Docker named volumes (`threat-academy-node-modules`, `threat-academy-next`), not part of the workspace bind mount, because file access on the bind mount is several times slower. They start empty, so run `pnpm install` inside the container after the first start of a new container and whenever the volumes are removed. A `node_modules` folder on the host is hidden inside the container and unused. The pnpm store is kept in `.devcontainer/.pnpm-store` (ignored by Git), so it survives container rebuilds and a reinstall does not download everything again.

`pnpm dev` uses Turbopack and starts without type checking or linting. Those are `pnpm checkAll`. `pnpm build` uses webpack, the bundler the production build on App Engine uses. Schema changes are applied with `pnpm pushDb`, which is never chained in front of `pnpm dev`.

## Ports

The dev server's port 3000 is published on the host machine as `127.0.0.1:3000`. To publish it somewhere else, set `THREAT_ACADEMY_PORT_3000` before the container starts, for example `THREAT_ACADEMY_PORT_3000=13000`. The port inside the container stays 3000. The variable is also set inside the container, so `env | grep THREAT_ACADEMY_PORT_` there shows which host port is in use.

The app has no public URL variable of its own, so nothing else has to follow the port. Give the Clerk URL variables in `.env.local` as paths (`/login`), not as full addresses, and they stay independent of it.

VS Code is told not to auto-forward port 3000 itself (`onAutoForward: ignore` in `devcontainer.json`), so it does not tunnel the same port to `localhost:3000` next to the Docker mapping. Its Ports view only lists VS Code's own tunnels, so the Docker mapping does not appear there.

## What persists

These live in folders under `.devcontainer/` that Git ignores (see `.devcontainer/.gitignore`), so they survive container rebuilds:

- `.devcontainer/.claude`: Claude Code's login, sessions and settings for this container
- `.devcontainer/.bash_history`: shell history, written after every command
- `.devcontainer/.pnpm-store`: the pnpm store

## Claude Code

The container installs Claude Code on its first start. This takes a while, and the container logs in Docker Desktop show the progress. Its config directory is `.devcontainer/.claude`.

Four things are mounted from the host machine's `~/.claude` into that folder, so you configure them once on the host and get them in every dev container: `CLAUDE.md` (personal instructions), `skills/`, `commands/` and `agents/`. `CLAUDE.md` has to exist on the host before the container starts. The three folders are created empty if they are missing.

All four mounts are read-only inside the container. Personal configuration is edited on the host. Claude Code cannot write its own synced skills to `skills/synced` from inside the container, that subfolder is only filled on the host. A skill on the host that is a symlink to a path outside `~/.claude/skills` does not resolve inside the container, so keep real folders there. The login, plugins, settings and session history are not shared and stay per container.

## After a change to the container

1. Rebuild the container from the host machine.
2. Run `pnpm install` inside the container.
3. Run `pnpm checkAll`, then `pnpm dev` and open the app on the published host port.

## Further info

For more details, refer to the [Dev Containers documentation](https://code.visualstudio.com/docs/remote/containers).
