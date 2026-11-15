import { createFetch } from "@better-fetch/fetch";

export const betterFetch = createFetch({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  retry: {
    type: "exponential",
    attempts: 2,
    baseDelay: 500,
    maxDelay: 3000,
  },
});
