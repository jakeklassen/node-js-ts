import { Hono, type Context } from "hono";
import { defineHandler } from "hono/handler";
import type { BlankEnv } from "hono/types";

/**
 * Formats a valid date as the payload both routes answer with.
 */
const toPayload = (date: Readonly<Date>) => ({
  unix: date.getTime(),
  utc: date.toUTCString(),
});

/**
 * Handler for `/api`: the current date.
 *
 * `defineHandler()` serializes the returned object as JSON and carries its type
 * into the route, so the typed `testClient` sees the response shape.
 */
export const currentDate = defineHandler(() => toPayload(new Date()));

/**
 * Handler for `/api/:date`: a date string, or failing that a unix timestamp in
 * milliseconds.
 *
 * A handler defined outside the app can't infer its path from the route it is
 * later registered on, so `c` is annotated with it; otherwise
 * `c.req.param("date")` is `string | undefined`. The path goes on `c` rather
 * than as a type argument, because explicit type arguments switch off
 * inference of the return type and the client would see `unknown`.
 */
export const parsedDate = defineHandler((c: Context<BlankEnv, "/:date">) => {
  const dateParam = c.req.param("date");

  let date = new Date(dateParam);

  // If the date is invalid, try as a timestamp
  if (Number.isNaN(date.getTime())) {
    date = new Date(Math.trunc(Number(dateParam)));
  }

  if (Number.isNaN(date.getTime())) {
    return { error: "Invalid date" };
  }

  return toPayload(date);
});

// Routes are chained rather than registered as separate statements so Hono can
// infer the response types. That inference is what gives `testClient` a fully
// typed client in the tests — registering them separately erases it.
//
// Hono's router has no optional params, so the bare `/` route covers the
// no-param case.
export const dateRoutes = new Hono()
  .get("/", currentDate)
  .get("/:date", parsedDate);
