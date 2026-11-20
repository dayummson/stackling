// src/index.ts
import { Hono } from "hono";
import { habits } from "./modules/habits/routes";

const app = new Hono()
  .basePath("/api")
  .get("/health", (c) => c.json({ ok: true }))
  .route("/habits", habits);

export type AppType = typeof app;
export default { port: 3000, fetch: app.fetch }; // Bun serves this automatically
