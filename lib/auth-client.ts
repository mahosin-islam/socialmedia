import { createAuthClient } from "better-auth/react";
import { convexClient } from "@convex-dev/better-auth/client/plugins";

export const authClient = createAuthClient({
  // In the browser, use a relative URL so auth requests stay on the current host.
  // On the server, fall back to the configured site URL or local dev URL.
  baseURL:
    typeof window === "undefined"
      ? process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001"
      : undefined,
  basePath: "/api/auth",
  plugins: [convexClient()],
});