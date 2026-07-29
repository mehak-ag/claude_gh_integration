# claude_gh_integration

A Node.js + Express API written in TypeScript.

## Stack

- **Runtime**: Node.js + Express
- **Validation**: Zod
- **Config**: dotenv (`.env`)
- **Testing**: Vitest

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```
   PORT=3000
   ```

3. Start the server:

   ```bash
   npm start
   ```

   The server listens on the port from `.env` (defaults to `3000` if unset). Verify it's up:

   ```bash
   curl http://localhost:3000/health
   ```

## Scripts

| Command                          | Description                                    |
|-----------------------------------|-------------------------------------------------|
| `npm start`                       | Run the server (`src/server.ts`) via `tsx`       |
| `npm run build`                   | Compile TypeScript to `dist/` via `tsc`          |
| `npm test`                        | Run the full Vitest test suite                   |
| `npm test -- <path>`               | Run a single test file, e.g. `npm test -- tests/password.test.ts` |
| `npm test -- -t "<name>"`          | Run tests matching a name/describe block         |

## Project structure

```
src/
  server.ts          # Express app entry point
  routes/            # Route handlers (health, register)
  middleware/         # Express middleware (validation, error handling)
  utils/             # Standalone helpers
tests/               # Additional Vitest test files
```

See `CLAUDE.md` for a deeper architecture overview.
