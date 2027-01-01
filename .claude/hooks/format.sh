#!/usr/bin/env bash
# Runs Prettier on a file right after the agent edits or writes it, so formatting never
# has to be fixed in a separate step. Reads the hook payload from stdin; respects
# .prettierignore and skips file types Prettier does not know. Never blocks the edit.

set -u

file=$(node -e '
let input = "";
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
    try {
        const payload = JSON.parse(input);
        process.stdout.write(payload.tool_input?.file_path ?? "");
    } catch {
        process.stdout.write("");
    }
});
')

if [ -z "$file" ] || [ ! -f "$file" ]; then
    exit 0
fi

case "$file" in
    *.ts|*.tsx|*.js|*.jsx|*.mjs|*.json|*.css|*.md) ;;
    *) exit 0 ;;
esac

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

if [ -x node_modules/.bin/prettier ]; then
    node_modules/.bin/prettier --write --log-level warn "$file" >/dev/null 2>&1 || true
fi

exit 0
