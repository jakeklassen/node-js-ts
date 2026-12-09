# AGENTS.md

A [Hono](https://hono.dev) app on Node.js. The app is built in `src/app.ts`;
`src/index.ts` serves it with `@hono/node-server` and re-exports it as the
default export, which is what Hono CLI loads. `pnpm start` runs a dev server for
humans: do not start it to check your work.

Checks: `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm test`.

Check `/api/:date` with explicit paths, e.g.
`pnpm exec hono request /api/2015-12-25`. `pnpm exec hono diff` is of little use
here: it only runs `/api`, which returns the current time and so always shows as
changed, and it does not exercise `/api/:date`.

<!-- hono-cli:start -->

## Hono CLI

- Verify changes with Hono CLI instead of a browser or curl: `pnpm exec hono request <path>`, `pnpm exec hono batch -` for flows. Run `pnpm exec hono --help` first.

<!-- hono-cli:end -->
