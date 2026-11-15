import { OpenAPIHono } from "@hono/zod-openapi";
import { handle } from "hono/vercel";
import { auth } from "@/lib/auth";

const app = new OpenAPIHono().basePath("/api");

// Health check endpoint
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    service: "axsora-api",
    timestamp: new Date().toISOString(),
  });
});

// Better Auth endpoint
app.on(["POST", "GET"], "/auth/**", (c) => {
  return auth.handler(c.req.raw);
});

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const PATCH = handle(app);
export const DELETE = handle(app);

export type AppType = typeof app;
