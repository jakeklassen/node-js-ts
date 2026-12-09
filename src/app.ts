import { dateRoutes } from "#app/modules/api/date/date.route.ts";
import { Hono } from "hono";
import { logger } from "hono/logger";

export const build = ({
  logger: enableLogger = false,
}: Readonly<{ logger?: boolean }> = {}) => {
  const app = new Hono();

  // Middleware only applies to routes registered after it.
  if (enableLogger) {
    app.use(logger());
  }

  // Return `.route()`'s result directly: it carries the route types that the
  // typed test client needs.
  return app.route("/api", dateRoutes);
};

// For Hono CLI, which loads a default export. No logger, so logs don't mix into
// its JSON output.
export default build();
