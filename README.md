# starter-kit

A minimal TypeScript + Express starter kit with:

- TypeScript + tsx for running `.ts` files
- Express 5 with request logging, Zod validation, and centralized error handling
- pino logger
- Vitest + supertest for testing
- Prettier formatting and husky pre-commit hooks (format + typecheck + test)
- Environment variables via Node's native `.env` support

## Getting started

```sh
pnpm install
cp .env.example .env
pnpm dev
```

## Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Run the server with tsx          |
| `pnpm test`         | Run tests once (vitest)          |
| `pnpm typecheck`    | Type-check the project           |
| `pnpm format`       | Format all files with Prettier   |
| `pnpm format:check` | Check formatting without writing |

## Updating to a new version

To update dependencies to their latest versions:

1. **Check what's outdated**

   ```sh
   pnpm outdated
   ```

   This lists every dependency with its current and latest available version.

2. **Update everything to the latest**

   ```sh
   pnpm update
   ```

   This bumps all dependencies within their semver ranges (`^`). Major-version jumps are skipped unless you run the next command.

3. **Update everything to the absolute latest (including major versions)**

   ```sh
   pnpm update --latest
   ```

   This ignores semver ranges and installs the newest release of every package.

4. **Update a single package**

   ```sh
   pnpm update <package-name>      # within its semver range
   pnpm add <package-name>@latest  # force the absolute latest
   ```

5. **Verify nothing broke**
   ```sh
   pnpm typecheck && pnpm test && pnpm format:check
   ```

> **Note on major version bumps:** a major release (e.g. `v5` → `v6`) can change
> APIs and behavior. After `pnpm update --latest`, review the package's
> changelog/breaking changes and fix any code that no longer compiles before
> committing.
