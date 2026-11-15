import type { Context } from "hono";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { ErrorCode } from "@/shared/types/error";

export function apiError(
  c: Context,
  status: ContentfulStatusCode,
  code: ErrorCode,
  message: string,
  details?: Record<string, unknown>
) {
  return c.json(
    {
      code,
      message,
      ...(details ? { details } : {}),
    },
    status
  );
}
