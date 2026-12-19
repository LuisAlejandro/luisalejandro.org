// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (typeof window === "undefined") return; // Only run on client

  // Skip Sentry initialization in development
  if (process.env.NODE_ENV !== "production") {
    console.log("[Sentry] Skipping initialization in development mode");
    return;
  }

  console.log("[Sentry] Initializing Sentry on client");
  console.log(
    `[Sentry] DSN configured: ${!!process.env.NEXT_PUBLIC_SENTRY_DSN}`
  );

  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

    // Error reporting only: no performance traces, console logging or replay.
    tracesSampleRate: 0,
  });

  console.log("[Sentry] Successfully initialized on client");
}

// Export the router transition hook to instrument client-side navigation
export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
