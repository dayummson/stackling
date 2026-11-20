// src/shared/api/client.ts — the FSD shared layer
import { hc } from "hono/client";
import type { AppType } from "@stackling/api";
export const api = hc<AppType>("/");
