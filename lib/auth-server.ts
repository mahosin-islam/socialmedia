
import { convexBetterAuthNextJs } from "@convex-dev/better-auth/nextjs";

const auth = convexBetterAuthNextJs({
  convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL!,
  convexSiteUrl: process.env.NEXT_PUBLIC_CONVEX_SITE_URL!,
  // Optional, defaults to "/api/auth"
  basePath: "/api/auth",
});

export const handler = auth.handler;
export const preloadAuthQuery = auth.preloadAuthQuery;
export const isAuthenticated = auth.isAuthenticated;
export const getToken = auth.getToken;
export const fetchAuthQuery = auth.fetchAuthQuery;
export const fetchAuthMutation = auth.fetchAuthMutation;
export const fetchAuthAction = auth.fetchAuthAction;