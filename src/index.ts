import { build } from "#app/app.ts";
import { serve } from "@hono/node-server";
import getPort from "get-port";

const app = build({ logger: true });

// An empty PORT counts as unset: pick a free port.
const portEnv = process.env.PORT;
const port =
  portEnv !== undefined && portEnv !== ""
    ? Math.trunc(Number(portEnv))
    : await getPort();

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server listening on http://localhost:${info.port} 🚀`);
});

// Hono CLI loads this file's default export (`hono diff` can't be pointed at
// another file). Under the CLI, `serve()` doesn't listen.
export { default } from "#app/app.ts";
