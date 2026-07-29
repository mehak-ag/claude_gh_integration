# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A Node.js Express API written in TypeScript.

- **Runtime**: Node.js + Express
- **Validation**: Zod
- **Config**: dotenv (`.env`)
- **Testing**: Vitest

## Commands

| Command                          | Description                                    |
|-----------------------------------|-------------------------------------------------|
| `npm start`                       | Run the server (`src/server.ts`) via `tsx`       |
| `npm run build`                   | Compile TypeScript to `dist/` via `tsc`          |
| `npm test`                        | Run the full Vitest test suite                   |
| `npm test -- <path>`               | Run a single test file, e.g. `npm test -- tests/password.test.ts` |
| `npm test -- -t "<name>"`          | Run tests matching a name/describe block         |

There is no vitest config file, so Vitest uses its default discovery (`*.test.ts` anywhere in the project). Test files live in two places: colocated under `src/routes/__tests__/` and separately under top-level `tests/`.

## Architecture

- `src/server.ts` is the entry point: builds the Express `app`, mounts `express.json()`, mounts each router, then mounts `errorHandler` last (must stay last — Express identifies error middleware by its 4-arg signature and only invokes ones registered after the throwing handler). It also installs `uncaughtException`/`unhandledRejection` handlers that log and exit(1) after closing the server. `app` is exported (not started implicitly) so tests can import it without binding a port.
- Routes live in `src/routes/`, each exporting a `Router` instance (e.g. `registerRouter`, `healthRouter`) that `server.ts` mounts with `app.use(...)`.
- Request validation goes through `src/middleware/validate.ts`'s `validateBody(schema)`, a higher-order Express middleware that runs a Zod schema against `req.body`, replies `400` with `result.error.issues` on failure, and otherwise reassigns `req.body` to the parsed/typed data before calling `next()`. Route schemas (e.g. `registerSchema` in `src/routes/register.ts`) are defined alongside the route and exported so tests can exercise them directly without going through HTTP.
- `src/utils/password.ts`'s `validatePassword` is a standalone password-strength check (length > 8 and requires a digit) that is **not** wired into the `/register` route — the route's own password rule comes from `registerSchema` (`min(8)`, no digit requirement) in `src/routes/register.ts`. Don't assume the two are connected; if password rules need to change, check whether one or both need updating.
- Errors thrown/passed to `next(err)` anywhere in the chain are caught by `src/middleware/errorHandler.ts`, which logs and always returns a generic `500`. It does not distinguish error types.

## Code style

- Prefer `interface` over `type` for model/data-shape definitions (request/response shapes, DTOs).
- Keep route handlers in `src/routes/`, cross-cutting logic in `src/middleware/`.
