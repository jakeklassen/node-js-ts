import { Hono, type Context } from "hono";
import { defineHandler } from "hono/handler";
import type { BlankEnv } from "hono/types";

/** `date` must be valid. */
const toPayload = (date: Readonly<Date>) => ({
  unix: date.getTime(),
  utc: date.toUTCString(),
});

export const currentDate = defineHandler(() => toPayload(new Date()));

// A handler defined outside the app can't infer its path, so `c` carries it
// (otherwise the param is `string | undefined`). Not as a type argument: that
// switches off return-type inference and the client would see `unknown`.
export const parsedDate = defineHandler((c: Context<BlankEnv, "/:date">) => {
  const dateParam = c.req.param("date");

  let date = new Date(dateParam);

  // Not a date string: try it as a unix timestamp in milliseconds.
  if (Number.isNaN(date.getTime())) {
    date = new Date(Math.trunc(Number(dateParam)));
  }

  if (Number.isNaN(date.getTime())) {
    return { error: "Invalid date" };
  }

  return toPayload(date);
});

// Chained, not registered as separate statements: separate calls lose the route
// types that the typed test client relies on.
export const dateRoutes = new Hono()
  .get("/", currentDate)
  .get("/:date", parsedDate);
