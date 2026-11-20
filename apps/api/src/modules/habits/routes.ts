import { Hono } from "hono";

export const habits = new Hono().get("/", (c) => c.json({ habits: [] }));
